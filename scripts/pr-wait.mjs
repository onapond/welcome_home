// npm run pr:wait -- <PR 번호>
//
// For the content-update skill: waits until both checks the worker flow needs
// have reported and finished on the PR's current head — scope (required by the
// main ruleset) and check (build; not required, so GitHub would merge without
// it) — then prints the head SHA for `gh pr merge --match-head-commit`.
// `gh pr checks --watch` alone returns once the checks reported so far are
// done, which can be before `check` shows up.
// Each check is matched by name, workflow and event (gh keeps only the latest
// run per that triple), so a same-named check from another workflow does not count.
// Exit 0 = both passed, 1 = a check failed, 2 = no result within 10 minutes.
import { execFileSync } from "node:child_process";

const CHECKS = [
  { name: "scope", workflow: "범위 검사", event: "pull_request_target" }, // .github/workflows/scope.yml
  { name: "check", workflow: "check", event: "pull_request" }, // .github/workflows/check.yml
];
const INTERVAL_MS = 10_000;
const LIMIT_MS = 10 * 60_000;

const pr = process.argv[2] ?? "";
if (!/^\d+$/.test(pr)) {
  console.error("사용법: npm run pr:wait -- <PR 번호>");
  process.exit(2);
}

const deadline = Date.now() + LIMIT_MS;
function timeUp() {
  console.error("10분 안에 두 검사가 끝나지 않았습니다 — 병합하지 않습니다.");
  process.exit(2);
}

// Every gh call is bounded by the time left, so a result can only arrive before the deadline.
function gh(args) {
  const left = deadline - Date.now();
  if (left <= 0) timeUp();
  try {
    return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: left });
  } catch (e) {
    if (e.code === "ETIMEDOUT" || e.signal) timeUp();
    // "no checks reported" before the first check is registered: keep waiting.
    if (/no checks reported/i.test(e.stderr ?? "")) return "[]";
    if (e.stdout?.trim()) return e.stdout;
    console.error(`gh 명령이 실패했습니다: gh ${args.join(" ")}\n${(e.stderr ?? e.message).trim()}`);
    process.exit(2);
  }
}

const headSha = () => gh(["pr", "view", pr, "--json", "headRefOid", "-q", ".headRefOid"]).trim();

function states() {
  const runs = JSON.parse(gh(["pr", "checks", pr, "--json", "name,bucket,workflow,event"]) || "[]");
  return CHECKS.map(({ name, workflow, event }) => {
    const mine = runs.filter((c) => c.name === name && c.workflow === workflow && c.event === event);
    if (mine.length === 0) return [name, "아직 없음"];
    if (mine.some((c) => c.bucket === "fail" || c.bucket === "cancel")) return [name, "실패"];
    if (mine.every((c) => c.bucket === "pass")) return [name, "통과"];
    return [name, "진행 중"];
  });
}

let last = "";
for (;;) {
  const sha = headSha();
  const now = states();
  const line = now.map(([name, s]) => `${name} ${s}`).join(" · ");
  if (line !== last) console.log(line);
  last = line;
  if (now.some(([, s]) => s === "실패")) {
    console.error(`검사 실패 — 병합하지 않습니다 (PR #${pr}).`);
    process.exit(1);
  }
  // Same head before and after reading the checks = the results belong to it.
  if (now.every(([, s]) => s === "통과") && headSha() === sha) {
    if (Date.now() > deadline) timeUp(); // the last gh call may have ended right at the deadline
    console.log(`두 검사 모두 통과 (SHA ${sha}).`);
    console.log(`병합: gh pr merge ${pr} --squash --delete-branch --match-head-commit ${sha}`);
    process.exit(0);
  }
  const wait = Math.min(INTERVAL_MS, deadline - Date.now());
  if (wait <= 0) timeUp();
  await new Promise((resolve) => setTimeout(resolve, wait));
}
