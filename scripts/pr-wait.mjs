// npm run pr:wait -- <PR 번호>
//
// For the content-update skill: waits until both checks the worker flow needs
// have reported and finished on the PR's current head — scope (required by the
// main ruleset) and check (build; not required, so GitHub would merge without
// it) — then prints the head SHA for `gh pr merge --match-head-commit`.
// `gh pr checks --watch` alone returns once the checks reported so far are
// done, which can be before `check` shows up.
// Exit 0 = both passed, 1 = a check failed, 2 = no result within 10 minutes.
import { execFileSync } from "node:child_process";

const NAMES = ["scope", "check"];
const INTERVAL_MS = 10_000;
const LIMIT_MS = 10 * 60_000;

const pr = process.argv[2] ?? "";
if (!/^\d+$/.test(pr)) {
  console.error("사용법: npm run pr:wait -- <PR 번호>");
  process.exit(2);
}

function gh(args) {
  try {
    return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    // gh pr checks exits non-zero while checks are pending or failing, and says
    // "no checks reported" before the first one is registered.
    if (e.stdout?.trim()) return e.stdout;
    if (/no checks reported/i.test(e.stderr ?? "")) return "[]";
    console.error(`gh 명령이 실패했습니다: gh ${args.join(" ")}\n${(e.stderr ?? e.message).trim()}`);
    process.exit(2);
  }
}

const headSha = () => gh(["pr", "view", pr, "--json", "headRefOid", "-q", ".headRefOid"]).trim();

function states() {
  const checks = JSON.parse(gh(["pr", "checks", pr, "--json", "name,bucket"]) || "[]");
  return NAMES.map((name) => {
    const runs = checks.filter((c) => c.name === name);
    if (runs.length === 0) return [name, "아직 없음"];
    if (runs.some((c) => c.bucket === "fail" || c.bucket === "cancel")) return [name, "실패"];
    if (runs.every((c) => c.bucket === "pass")) return [name, "통과"];
    return [name, "진행 중"];
  });
}

const start = Date.now();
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
    console.log(`두 검사 모두 통과. 병합: gh pr merge ${pr} --squash --delete-branch --match-head-commit ${sha}`);
    process.exit(0);
  }
  if (Date.now() - start > LIMIT_MS) {
    console.error("10분 안에 두 검사가 끝나지 않았습니다 — 병합하지 않습니다.");
    process.exit(2);
  }
  await new Promise((resolve) => setTimeout(resolve, INTERVAL_MS));
}
