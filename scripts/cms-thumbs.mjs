// 관리 화면(/admin)에서 올린 사진의 작은 사진을 만든다 — npm run build · dev 직전에 자동으로 돈다.
//
// 관리 화면은 사진을 WebP 한 장(긴 쪽 2400px)으로만 올리고 이름을 「YYYYMMDD-무작위.webp」로
// 짓는다(public/admin/config.yml). 목록 · 사진 칸에 그 큰 사진을 그대로 싣지 않도록, 같은 폴더에
// 「YYYYMMDD-무작위-480.webp」(긴 쪽 800px, npm run photos 의 작은 사진과 같은 크기)를 만든다.
// src/lib/media.ts thumbUrl()이 이 이름 규칙의 사진에만 작은 사진 주소를 쓴다.
// 만든 파일은 커밋하지 않는다(.gitignore) — 빌드할 때마다 다시 만든다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGES = path.join(repo, "public", "images");
const SMALL = 800;
const QUALITY = 85;
// src/lib/media.ts CMS_UPLOAD 와 같은 규칙(폴더 이름은 config.yml 의 media_folder).
const FOLDERS = ["uploads", "sermons", "news", "albums", "videos"];
const UPLOAD = /^\d{8}-[0-9a-z]+\.webp$/;

let made = 0;
for (const folder of FOLDERS) {
  const dir = path.join(IMAGES, folder);
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!UPLOAD.test(name)) continue;
    const small = path.join(dir, name.replace(/\.webp$/, "-480.webp"));
    if (fs.existsSync(small)) continue;
    await sharp(path.join(dir, name))
      .resize({ width: SMALL, height: SMALL, fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(small);
    made += 1;
  }
}
if (made) console.log(`관리 화면 사진의 작은 사진 ${made}장을 만들었습니다`);
