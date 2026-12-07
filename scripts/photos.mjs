// npm run photos -- <저장 폴더> <사진 파일 또는 폴더...>
// 예: npm run photos -- public/images/albums/2026-12-14-christmas ~/Desktop/성탄
//
// For church workers (via the content-update skill): turns each photo into the
// two webp files the site uses — NNN.webp (long side 2400px, for viewing) and
// NNN-480.webp (long side 800px, for lists; the "-480" name is kept from the
// content/README.md convention). Quality 85, same as the 12/5 R2 photos.
// sharp drops EXIF/GPS on output; .rotate() applies the camera orientation first.
// Numbering continues after the highest NNN.webp already in the folder.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const LARGE = 2400;
const SMALL = 800;
const QUALITY = 85;
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif|tiff?)$/i;
const HEIC_EXT = /\.hei[cf]$/i;

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesRoot = path.join(repo, "public", "images");

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [outArg, ...inputArgs] = process.argv.slice(2);
if (!outArg || inputArgs.length === 0) {
  fail(
    "사용법: npm run photos -- <저장 폴더> <사진 파일 또는 폴더...>\n" +
      "예: npm run photos -- public/images/albums/2026-12-14-christmas ~/Desktop/성탄"
  );
}

// Only public/images/<lowercase-hyphen folders> — the scope check and the
// content path rules both depend on it.
const outDir = path.resolve(outArg);
const rel = path.relative(imagesRoot, outDir);
if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
  fail(`저장 폴더는 public/images/ 안이어야 합니다: ${outArg}`);
}
const badSegment = rel.split(path.sep).find((s) => !/^[a-z0-9-]+$/.test(s));
if (badSegment) {
  fail(`폴더 이름은 영문 소문자 · 숫자 · 하이픈만 씁니다: ${badSegment}`);
}

const byName = (a, b) => a.localeCompare(b, "ko", { numeric: true });
const inputs = [];
for (const arg of inputArgs) {
  const p = path.resolve(arg);
  if (!fs.existsSync(p)) fail(`파일이 없습니다: ${arg}`);
  if (fs.statSync(p).isDirectory()) {
    const files = fs
      .readdirSync(p)
      .filter((f) => IMAGE_EXT.test(f) && !f.startsWith("."))
      .sort(byName)
      .map((f) => path.join(p, f));
    if (files.length === 0) console.warn(`사진이 없는 폴더라 건너뜀: ${arg}`);
    inputs.push(...files);
  } else if (IMAGE_EXT.test(p)) {
    inputs.push(p);
  } else {
    console.warn(`사진 파일이 아니라 건너뜀: ${arg}`);
  }
}
if (inputs.length === 0) fail("변환할 사진이 없습니다.");

fs.mkdirSync(outDir, { recursive: true });
let next =
  Math.max(
    0,
    ...fs
      .readdirSync(outDir)
      .map((f) => /^(\d+)\.webp$/.exec(f))
      .filter(Boolean)
      .map((m) => Number(m[1]))
  ) + 1;

// iPhone HEIC is HEVC, which sharp's bundled libheif cannot decode.
// macOS ships sips, so convert to JPEG there first.
let tmpDir;
function readable(file) {
  if (!HEIC_EXT.test(file)) return file;
  if (process.platform !== "darwin") {
    fail(`HEIC 사진은 이 컴퓨터에서 바꾸지 못합니다 — 휴대폰에서 JPG로 보내 주세요: ${file}`);
  }
  tmpDir ??= fs.mkdtempSync(path.join(os.tmpdir(), "photos-"));
  const jpg = path.join(tmpDir, `${path.basename(file)}.jpg`);
  execFileSync("sips", ["-s", "format", "jpeg", file, "--out", jpg], { stdio: "ignore" });
  return jpg;
}

const urlDir = "/" + path.posix.join("images", ...rel.split(path.sep));
const results = [];
try {
  for (const file of inputs) {
    const src = readable(file);
    const meta = await sharp(src).metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const origW = swap ? meta.height : meta.width;
    const origH = swap ? meta.width : meta.height;
    const name = String(next++).padStart(3, "0");
    const fit = (size) => ({ width: size, height: size, fit: "inside", withoutEnlargement: true });
    const large = await sharp(src)
      .rotate()
      .resize(fit(LARGE))
      .webp({ quality: QUALITY })
      .toFile(path.join(outDir, `${name}.webp`));
    const small = await sharp(src)
      .rotate()
      .resize(fit(SMALL))
      .webp({ quality: QUALITY })
      .toFile(path.join(outDir, `${name}-480.webp`));
    results.push({ name, file, origW, origH, large, small });
  }
} finally {
  if (tmpDir) fs.rmSync(tmpDir, { recursive: true, force: true });
}

const kb = (n) => `${Math.round(n / 1024)}KB`;
console.log(`사진 ${results.length}장 → ${path.relative(repo, outDir)}/`);
for (const r of results) {
  console.log(
    `  ${r.name}.webp ${r.large.width}×${r.large.height} ${kb(r.large.size)} · ` +
      `${r.name}-480.webp ${r.small.width}×${r.small.height} ${kb(r.small.size)} ← ${path.basename(r.file)} (원본 ${r.origW}×${r.origH})`
  );
}
const smallOriginals = results.filter((r) => Math.max(r.origW, r.origH) < LARGE);
if (smallOriginals.length > 0) {
  console.log(
    `※ 원본 긴 변이 ${LARGE}px보다 작은 사진: ${smallOriginals.map((r) => r.name).join(", ")} — ` +
      "홈 첫 화면 슬라이더에 쓰면 흐리게 보입니다(사진첩 · 소식은 괜찮음)."
  );
}
console.log("\n붙여 넣을 줄 (사진첩 photos 아래):");
for (const r of results) {
  console.log(`  - src: ${urlDir}/${r.name}.webp`);
  console.log(`    thumb: ${urlDir}/${r.name}-480.webp`);
  console.log(`    width: ${r.large.width}`);
  console.log(`    height: ${r.large.height}`);
}
