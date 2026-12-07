// npm run preview:check -- <경로...> [--base http://localhost:3001]
// 예: npm run preview:check -- /news/bulletin /news/bulletin/2026-12-13 /bulletins/2026-12-13.pdf
//
// For the content-update skill: after `npm run dev`, checks that the changed
// pages answer 200 on the local preview before the worker is asked to look.
// Only the local preview (localhost / 127.0.0.1) is ever requested; redirects
// are not followed (a 3xx counts as a problem), so nothing outside is fetched.
// Exit 0 = all 200, 1 = some page did not answer 200, 2 = usage.
const USAGE = "사용법: npm run preview:check -- <경로...> [--base http://localhost:3001]";
const args = process.argv.slice(2);
let base = "http://localhost:3000";
const paths = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--base") base = args[++i] ?? "";
  else paths.push(args[i]);
}
let origin = "";
try {
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+\/?$/.test(base)) origin = new URL(base).origin;
} catch {
  // invalid port etc. — falls through to the usage message
}
if (!origin || paths.length === 0) {
  console.error(USAGE);
  process.exit(2);
}

let bad = 0;
for (const p of paths) {
  let url = null;
  try {
    url = new URL(p, origin);
  } catch {
    // reported below
  }
  if (!p.startsWith("/") || url?.origin !== origin) {
    console.log(`건너뜀(미리보기 안의 경로만, /로 시작): ${p}`);
    bad++;
    continue;
  }
  try {
    // The dev server compiles a page on its first request, which can take a while.
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(120_000) });
    const to = res.headers.get("location");
    console.log(`${res.status} ${p}${to ? ` → ${to} (다른 주소로 넘어감 — 경로를 확인)` : ""}`);
    if (res.status !== 200) bad++;
  } catch (e) {
    console.log(`열리지 않음 ${p} (${e.cause?.code ?? e.message}) — 미리보기(npm run dev)가 떠 있는지 확인`);
    bad++;
  }
}
process.exit(bad ? 1 : 0);
