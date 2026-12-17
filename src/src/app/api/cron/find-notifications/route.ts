import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import * as cheerio from "cheerio";
import { getApps, initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

export const runtime = "nodejs";
export const preferredRegion = "bom1"; // Mumbai
export const maxDuration = 30;
export const dynamic = "force-dynamic";

/* ----------------------------- CONFIG ----------------------------- */

type Source = { id: string; name: string; url: string };
type Item = { source: string; title: string; link: string };

const OFFICIAL: Source[] = [
  { id: "ssc", name: "SSC", url: "https://ssc.gov.in/" },
  { id: "rrb-chd", name: "RRB Chandigarh", url: "https://www.rrbcdg.gov.in/" },
  { id: "rrb-patna", name: "RRB Patna", url: "https://www.rrbpatna.gov.in/" },
  { id: "bpsc", name: "BPSC", url: "https://www.bpsc.bih.nic.in/" },
  { id: "bssc", name: "BSSC", url: "https://bssc.bihar.gov.in/" },
  { id: "ibps", name: "IBPS", url: "https://www.ibps.in/" },
  { id: "upsc", name: "UPSC", url: "https://upsc.gov.in/" },
  { id: "uppbpb", name: "UP Police (UPPRPB)", url: "https://uppbpb.gov.in/" },
  { id: "navy", name: "Indian Navy", url: "https://www.joinindiannavy.gov.in/" },
];

const NEWS: { id: string; name: string; q: string }[] = [
  { id: "gn-central", name: "Google News (SSC/RRB/UPSC/IBPS)", q: "(SSC OR RRB OR UPSC OR IBPS) recruitment notification" },
  { id: "gn-bihar", name: "Google News (Bihar)", q: "(BPSC OR BSSC OR \"Bihar Police\") recruitment notification" },
  { id: "gn-up-defence", name: "Google News (UP Police/Navy)", q: "(\"UP Police\" OR UPPRPB OR \"Indian Navy\") recruitment notification" },
];

const KEYWORDS =
  /(recruit|vacanc|notification|advertisement|online form|apply|exam|result|admit|answer key|syllabus|cen\b|notice|भर्ती|विज्ञापन|परीक्षा|परिणाम|अधिसूचना)/i;

const FETCH_TIMEOUT_MS = 8000;
const FAILS_BEFORE_ALERT = 3;

/* ----------------------------- HELPERS ----------------------------- */

function getDb(): Firestore {
  if (!getApps().length) {
    const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON || "{}");
    if (sa.private_key) sa.private_key = sa.private_key.replace(/\\n/g, "\n");
    initializeApp({ credential: cert(sa) });
  }
  return getFirestore();
}

const sha = (s: string) => createHash("sha1").update(s).digest("hex");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function fetchText(url: string): Promise<string> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      cache: "no-store",
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TrueJobsIndiaBot/1.0; +https://truejobsindia.com)",
        "Accept-Language": "en-IN,hi;q=0.9,en;q=0.8",
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

async function sendTelegram(text: string) {
  const res = await fetch(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    }
  );
  if (!res.ok) console.error("Telegram error", res.status, await res.text());
}

/* ----------------------------- LOADERS ----------------------------- */

async function loadOfficial(s: Source): Promise<Item[]> {
  const html = await fetchText(s.url);
  const $ = cheerio.load(html);
  const found = new Map<string, Item>();

  $("a[href]").each((_, el) => {
    const text = $(el).text().replace(/\s+/g, " ").trim();
    const href = ($(el).attr("href") || "").trim();
    if (text.length < 12 || text.length > 300) return;
    if (!KEYWORDS.test(text)) return;
    if (/^(javascript:|mailto:|tel:|#)/i.test(href)) return;
    let link: string;
    try {
      link = new URL(href, s.url).toString();
    } catch {
      return;
    }
    if (!found.has(link)) found.set(link, { source: s.name, title: text, link });
  });

  return [...found.values()].slice(0, 25);
}

async function loadNews(q: string, name: string): Promise<Item[]> {
  const url =
    `https://news.google.com/rss/search?q=${encodeURIComponent(q + " when:2d")}` +
    `&hl=en-IN&gl=IN&ceid=IN:en`;
  const xml = await fetchText(url);
  const $ = cheerio.load(xml, { xmlMode: true });
  const items: Item[] = [];
  $("item").each((_, el) => {
    const title = $(el).find("title").first().text().trim();
    const link = $(el).find("link").first().text().trim();
    if (title && link) items.push({ source: name, title, link });
  });
  return items.slice(0, 15);
}

/* ----------------------------- CORE ----------------------------- */

type Result = { id: string; name: string; fresh: Item[]; error?: string; alert?: string };

async function processSource(
  db: Firestore,
  id: string,
  name: string,
  loader: () => Promise<Item[]>
): Promise<Result> {
  const stateRef = db.collection("cron_state").doc(id);
  const state = (await stateRef.get()).data() || {};

  try {
    const items = await loader();
    if (items.length === 0) throw new Error("koi link nahi mila (HTML badal gaya ho sakta hai)");

    const refs = items.map((i) => db.collection("seen_notifications").doc(sha(i.link)));
    const snaps = await db.getAll(...refs);
    const fresh: Item[] = [];
    const batch = db.batch();

    items.forEach((item, idx) => {
      if (!snaps[idx].exists) {
        fresh.push(item);
        batch.set(refs[idx], {
          source: item.source,
          title: item.title,
          link: item.link,
          firstSeen: new Date(),
        });
      }
    });

    batch.set(stateRef, { failCount: 0, seeded: true, lastOk: new Date() }, { merge: true });
    await batch.commit();

    if (!state.seeded) return { id, name, fresh: [] };
    return { id, name, fresh };
  } catch (e: any) {
    const failCount = (state.failCount || 0) + 1;
    await stateRef.set(
      { failCount, lastError: String(e?.message || e), lastFail: new Date() },
      { merge: true }
    );
    const result: Result = { id, name, fresh: [], error: String(e?.message || e) };
    if (failCount === FAILS_BEFORE_ALERT) {
      result.alert = `⚠️ <b>${esc(name)}</b> lagatar ${failCount} baar check nahi ho paayi.\nKaaran: ${esc(
        result.error!
      )}\nURL ya parser check karein.`;
    }
    return result;
  }
}

/* ----------------------------- HANDLER ----------------------------- */

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  if (req.nextUrl.searchParams.get("ping")) {
    await sendTelegram("✅ True Jobs India Notification Finder connected.");
    return NextResponse.json({ ok: true, ping: true });
  }

  const db = getDb();

  const results = await Promise.all([
    ...OFFICIAL.map((s) => processSource(db, s.id, s.name, () => loadOfficial(s))),
    ...NEWS.map((n) => processSource(db, n.id, n.name, () => loadNews(n.q, n.name))),
  ]);

  const fresh = results.flatMap((r) => r.fresh);
  const alerts = results.map((r) => r.alert).filter(Boolean) as string[];

  for (let i = 0; i < fresh.length; i += 8) {
    const chunk = fresh.slice(i, i + 8);
    const body = chunk
      .map(
        (it) =>
          `🔔 <b>${esc(it.source)}</b>\n${esc(it.title)}\n<a href="${esc(it.link)}">Link kholein</a>`
      )
      .join("\n\n");
    await sendTelegram(`New Notification Found (${fresh.length})\n\n${body}`);
  }
  for (const a of alerts) await sendTelegram(a);

  return NextResponse.json({
    ok: true,
    checked: results.length,
    newFound: fresh.length,
    failed: results.filter((r) => r.error).map((r) => ({ id: r.id, error: r.error })),
  });
}
