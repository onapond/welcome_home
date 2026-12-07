// npm run photos -- <저장 폴더> <사진 파일 또는 폴더...>
// 예: npm run photos -- public/images/albums/2026-12-14-christmas ~/Desktop/성탄
//
// For church workers (via the content-update skill): turns each photo into the
// two webp files the site uses — NNN.webp (long side 2400px, for viewing) and
// NNN-480.webp (long side 800px, for lists; the "-480" name is kept from the
// content/README.md convention). Quality 85, same as the 12/5 R2 photos.
// sharp drops EXIF/GPS on output; .rotate() applies the camera orientation first.
//
// All or nothing: every photo is converted in a temp folder first, then copied
// in without overwriting (numbering continues after the highest NNN.webp or
// NNN-480.webp already there). If anything fails, the files this run copied
// are removed, so the same command can simply be run again.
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

class UserError extends Error {}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function insideImages(root, dir) {
  const r = path.relative(root, dir);
  return Boolean(r) && !r.startsWith("..") && !path.isAbsolute(r);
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
if (!insideImages(imagesRoot, outDir)) {
  fail(`저장 폴더는 public/images/ 안이어야 합니다: ${outArg}`);
}
const rel = path.relative(imagesRoot, outDir);
const badSegment = rel.split(path.sep).find((s) => !/^[a-z0-9-]+$/.test(s));
if (badSegment) {
  fail(`폴더 이름은 영문 소문자 · 숫자 · 하이픈만 씁니다: ${badSegment}`);
}
// A linked folder (symlink, Windows junction) anywhere on the way would put the
// files outside public/images/ even though the path looks right.
{
  let cur = repo;
  for (const seg of ["public", "images", ...rel.split(path.sep)]) {
    cur = path.join(cur, seg);
    let st;
    try {
      st = fs.lstatSync(cur);
    } catch {
      break; // the rest does not exist yet and will be created as plain folders
    }
    if (st.isSymbolicLink()) fail(`바로가기(링크) 폴더에는 저장하지 않습니다: ${path.relative(repo, cur)}`);
    if (!st.isDirectory()) fail(`폴더가 아닌 같은 이름의 파일이 있습니다: ${path.relative(repo, cur)}`);
  }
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

// iPhone HEIC is HEVC, which sharp's bundled libheif cannot decode.
// macOS ships sips; elsewhere stop before converting anything.
const heic = inputs.filter((f) => HEIC_EXT.test(f));
if (heic.length > 0 && process.platform !== "darwin") {
  fail(
    "HEIC 사진은 이 컴퓨터에서 바꾸지 못합니다 — 휴대폰에서 JPG로 보내 주세요(아무것도 만들지 않았습니다):\n" +
      heic.map((f) => `  - ${path.basename(f)}`).join("\n")
  );
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), "photos-"));
const fit = (size) => ({ width: size, height: size, fit: "inside", withoutEnlargement: true });

async function convert(file, i) {
  try {
    let src = file;
    if (HEIC_EXT.test(file)) {
      src = path.join(work, `${i}-heic.jpg`);
      execFileSync("sips", ["-s", "format", "jpeg", file, "--out", src], { stdio: "ignore" });
    }
    const meta = await sharp(src).metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const largeTmp = path.join(work, `${i}.webp`);
    const smallTmp = path.join(work, `${i}-480.webp`);
    const large = await sharp(src).rotate().resize(fit(LARGE)).webp({ quality: QUALITY }).toFile(largeTmp);
    const small = await sharp(src).rotate().resize(fit(SMALL)).webp({ quality: QUALITY }).toFile(smallTmp);
    return {
      file,
      origW: swap ? meta.height : meta.width,
      origH: swap ? meta.width : meta.height,
      large,
      small,
      largeTmp,
      smallTmp,
    };
  } catch (e) {
    throw new UserError(`사진을 바꾸지 못했습니다: ${path.basename(file)} (${e.message})`);
  }
}

function highestNumber(dir) {
  const numbers = fs
    .readdirSync(dir)
    .map((f) => /^(\d+)(?:-480)?\.webp$/.exec(f))
    .filter(Boolean)
    .map((m) => Number(m[1]));
  return Math.max(0, ...numbers);
}

const written = [];
let createdFrom;
let results;
try {
  const converted = [];
  for (const [i, file] of inputs.entries()) converted.push(await convert(file, i));

  createdFrom = fs.mkdirSync(outDir, { recursive: true });
  if (!insideImages(fs.realpathSync(imagesRoot), fs.realpathSync(outDir))) {
    throw new UserError(`저장 폴더가 public/images/ 밖을 가리킵니다: ${outArg}`);
  }
  let next = highestNumber(outDir) + 1;
  results = converted.map((c) => {
    const name = String(next++).padStart(3, "0");
    for (const [from, to] of [
      [c.largeTmp, `${name}.webp`],
      [c.smallTmp, `${name}-480.webp`],
    ]) {
      const dest = path.join(outDir, to);
      try {
        fs.copyFileSync(from, dest, fs.constants.COPYFILE_EXCL);
      } catch (e) {
        if (e.code === "EEXIST") {
          throw new UserError(`같은 이름의 파일이 이미 있습니다: ${to} — 다른 변환이 동시에 돌고 있지 않은지 확인하세요.`);
        }
        throw e;
      }
      written.push(dest);
    }
    return { ...c, name };
  });
} catch (e) {
  const left = [];
  for (const f of written) {
    try {
      fs.rmSync(f, { force: true });
    } catch {
      left.push(path.relative(repo, f));
    }
  }
  // Remove folders this run created, innermost first, only while empty.
  if (createdFrom) {
    for (let d = outDir; d.length >= createdFrom.length; d = path.dirname(d)) {
      try {
        fs.rmdirSync(d);
      } catch {
        break;
      }
    }
  }
  console.error(e instanceof UserError ? e.message : `사진 변환에 실패했습니다: ${e.message}`);
  if (left.length === 0) {
    console.error("이번 실행으로 저장한 파일은 없습니다. 문제를 고친 뒤 같은 명령을 다시 실행하세요.");
  } else {
    console.error("이번 실행으로 저장했다가 지우지 못한 파일이 있습니다 — 지운 뒤 다시 실행하세요:");
    for (const f of left) console.error(`  - ${f}`);
  }
  process.exitCode = 1;
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}
if (!results) process.exit(1);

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
const urlDir = "/" + path.posix.join("images", ...rel.split(path.sep));
console.log("\n붙여 넣을 줄 (사진첩 photos 아래):");
for (const r of results) {
  console.log(`  - src: ${urlDir}/${r.name}.webp`);
  console.log(`    thumb: ${urlDir}/${r.name}-480.webp`);
  console.log(`    width: ${r.large.width}`);
  console.log(`    height: ${r.large.height}`);
}
