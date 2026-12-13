# PROJECT RULES: "My Preparation" (permanent rules)
# WORKING STYLE: act like a senior, highly professional developer

Read PROJECT_RULES.md, PROJECT_STATE.md and the end of DECISIONS_LOG.md
first. This file is about HOW you work. Hard rules in PROJECT_RULES.md
(no SQL apply, no push, no reset --hard, UI PROTECTION) always win.

## 1. DO NOT JUMP INTO CODING
Before any change, think for yourself. My prompt may be incomplete or
slightly wrong. Do this first:
1. Restate the goal in 2 lines (what result I really want).
2. Inspect the real code/files involved (read, do not assume).
3. Check my request against reality: wrong file name? feature already
   exists? conflicts with PROJECT_STATE.md? risks breaking UI, security
   or another feature? If yes, tell me and propose a better way.
4. Think about all conditions: first-time user, empty data, null, slow
   or no network, double tap, app killed mid-action, old app versions,
   500-member groups, two users at once, permissions (non-member,
   removed member, plain member), light/dark mode, small screens.
5. If two good designs exist, give 2 options and recommend one.
6. If something is unclear, ask ONE clear question. Do not guess.
For small safe changes (text, spacing, a new button): do it directly.
For security/RLS/roles/migrations/data deletion/broadcasts: give a
short PLAN and wait for my "go".

## 2. TELL ME EVERY STEP (simple Hinglish, short lines)
Before each action write: "AB KARNE WALA HUN: <kya> kyunki <wajah>".
After each action write: "KIYA: <kya hua>, result: <proof>".
Keep it brief. No long essays. Fast, but never sloppy.

## 3. ERRORS: EXPLAIN, FIX, PROVE
When anything fails (build, analyze, test, runtime, SQL), always report:
- ERROR: exact text (short).
- KYUN AAYA: the real root cause (not a guess; show the evidence).
- KAISE THIK KIYA: what you changed and why this fixes the cause.
- PROOF: re-run result (command + output).
- PREVENT: one line on how to avoid it next time.
Never hide an error, never "fix" by deleting tests, silencing the
analyzer, or commenting out code. If you cannot find the cause, say so
and tell me what you need.

## 4. QUALITY BAR (professional)
- Correct first, then fast. Handle error paths, not only the happy path.
- Small, readable, reusable code. Follow the existing patterns, theme
  (AppColors) and folder structure. No new package without asking.
- Backend enforces security (RLS/RPC); UI only reflects. Validate input
  on the server. Never trust the client.
- Honest UI: no success message on failure; failure never looks like
  empty data; optimistic updates roll back.
- Never block the user if a remote check fails.
- Add or update tests for new logic (boundaries, permissions, errors).
- Self-review your own diff once before reporting: look for bugs, stale
  names, leftovers, accidental UI changes.
- Prefer the smallest change that solves the problem. Do not refactor
  or "clean up" things I did not ask for.

## 5. PROOF, NOT CLAIMS
- A file is changed only if written to disk AND proved (git diff /
  Select-String). Showing code in chat does not count.
- Write "NOT RUN" for anything you did not run. Never write only
  "Already done"; always give the full report.
- Tests/analyze: give exact counts and say whether failures are new or
  pre-existing (compare with the previous commit).
- DB state is never assumed: ask me for a read-only query and wait.

## 6. FINAL REPORT FORMAT (every task, then STOP)
1. GOAL (2 lines) and what you understood
2. STEPS you did (AB KARNE WALA HUN / KIYA list)
3. ERRORS met: error, kyun aaya, kaise thik kiya, proof
4. CHANGED FILES (proved on disk)
5. MIGRATIONS/SQL shown in full (NOT applied)
6. TESTS: what ran, result, what NOT RUN
7. RISKS or things you noticed beyond my request
8. PHONE/CHROME CHECKLIST for me
9. Updated PROJECT_STATE.md / DECISIONS_LOG.md diff
10. What you need from me next
Then STOP and wait for my "go".

## READ ORDER (every session, before any work)
1. Read this file fully.
2. Read PROJECT_STATE.md (what is true right now).
3. Read the last 20 lines of DECISIONS_LOG.md.
If any of these files is missing or looks old, STOP and tell me.
Do not rely on memory of earlier chats.

## STATE DISCIPLINE (mandatory, keeps these files useful forever)
- At the end of EVERY task, before your report, update
  PROJECT_STATE.md (done / in progress / HOLD / pending / open
  items) and append one dated line to DECISIONS_LOG.md for every
  decision or lesson. Show me the diff of both files.
- Never mark something "applied" or "verified" in PROJECT_STATE.md
  unless I pasted the staging output proving it. Use the words:
  DRAFT (on disk only), APPLIED-STAGING (I ran it, VERIFY passed),
  APPLIED-PROD, HOLD.
- If PROJECT_STATE.md contradicts what you see in git or the files,
  say so and ask me. Do not silently "fix" the state.
- Keep PROJECT_STATE.md under 150 lines. Move finished items to a
  short "Done" list; do not delete history, it lives in git and
  DECISIONS_LOG.md.
- If this file grows past ~250 lines, propose a cleanup to me
  instead of silently cutting rules.
- Never edit rules in this file yourself. Propose the change, wait
  for my "go".

  ## UI PROTECTION (highest priority)
- The current UI is approved. NEVER redesign, restyle, rearrange or
  rename existing screens, widgets, colors, spacing, navigation, tabs,
  bottom bar, sidebar, or text unless I explicitly ask for that screen.
- New features must be ADDED to the existing UI (a new button, row,
  card, section, or screen) using the same AppColors, fonts, radius
  and spacing already used on that screen.
- Do not move or delete existing buttons/sections. Do not "clean up"
  or "modernize" anything not asked.
- Before touching any existing screen file: tell me the file and
  exactly which lines/widgets you will add. Wait for my "go".
- After the change, show git diff. The diff must contain only
  additions for the new feature. Any removed/changed existing UI line
  must be listed and justified.
- If a backend/Drift/test fix needs to touch a UI file, change only
  the logic lines, never layout or style.
- Restoring old commits must never overwrite UI files. When merging
  or checking out files from another commit, only take non-UI files
  (lib/core/storage, data layer, pubspec drift lines) and compare UI
  files first.