import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

const COLLECTION_ROUTE_MAP: Record<string, string> = {
  jobs: '/jobs',
  results: '/results',
  admit_cards: '/admit-cards',
  'answer-keys': '/answer-keys',
  answer_keys: '/answer-keys',
  syllabus: '/syllabus',
  other_exams: '/other-exams',
};

interface RevalidateBody {
  secret?: string;
  paths?: unknown;
  collection?: string;
  slug?: string;
}

function extractSecret(request: NextRequest, bodySecret?: string): string | null {
  const headerSecret = request.headers.get('x-revalidate-secret');
  if (headerSecret) return headerSecret.trim();

  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }

  if (typeof bodySecret === 'string' && bodySecret.trim().length > 0) {
    return bodySecret.trim();
  }

  return null;
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATE_SECRET;

  let body: RevalidateBody = {};
  try {
    body = (await request.json()) as RevalidateBody;
  } catch {
    body = {};
  }

  const providedSecret = extractSecret(request, body.secret);
  if (!expectedSecret || !providedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json(
      { revalidated: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const targetPaths = new Set<string>(['/', '/sitemap.xml']);

  if (Array.isArray(body.paths)) {
    for (const p of body.paths) {
      if (typeof p === 'string' && p.startsWith('/')) {
        targetPaths.add(p);
      }
    }
  }

  if (typeof body.collection === 'string' && body.collection.trim().length > 0) {
    const mappedRoute = COLLECTION_ROUTE_MAP[body.collection.trim()];
    if (mappedRoute) {
      targetPaths.add(mappedRoute);
      if (typeof body.slug === 'string' && body.slug.trim().length > 0) {
        targetPaths.add(`${mappedRoute}/${body.slug.trim()}`);
      }
    }
  }

  const revalidatedPaths = Array.from(targetPaths);
  for (const path of revalidatedPaths) {
    revalidatePath(path);
  }

  return NextResponse.json(
    { revalidated: true, paths: revalidatedPaths },
    { status: 200 }
  );
}
