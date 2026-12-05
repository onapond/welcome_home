import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { CONTENT_DIR, ContentError, fsProblem, notFolderProblem, rel } from "./load";
import {
  getAlbums,
  getBulletins,
  getEvents,
  getHistory,
  getNews,
  getPraise,
  getSermons,
  getSite,
  getStaff,
  getVideos,
} from "./index";
import { PAGE_GETTERS } from "./pages";
import { getListPage, listsSchema } from "./lists";

const IGNORED_FILES = new Set([".gitkeep", ".DS_Store"]);

/**
 * content/pages/ holds a fixed set of files, one per page. A file nobody reads
 * (e.g. a copy named extra.yaml) would silently change nothing, so it is an
 * error that names the files that are read.
 */
function checkPagesFolder(): void {
  const supported = [...Object.keys(PAGE_GETTERS), "lists"].map((n) => `${n}.yaml`).sort();
  const folder = path.join(CONTENT_DIR, "pages");
  const notFolder = notFolderProblem(folder);
  if (notFolder) throw new ContentError([notFolder]);
  if (!fs.existsSync(folder)) return; // reported by the page getters ("파일이 없습니다")
  const problems = fs
    .readdirSync(folder)
    .filter((name) => !IGNORED_FILES.has(name) && !supported.includes(name))
    .sort()
    .map(
      (name) =>
        `${rel(path.join(folder, name))} → 쓰지 않는 파일입니다. pages/ 폴더에는 ${supported.join(" · ")}만 둡니다 (페이지 문구는 이 중 해당 파일을 고칩니다)`,
    );
  if (problems.length) throw new ContentError(problems);
}

/**
 * 저장소 안의 사진 파일이 있는가. 커밋 전 검사(.githooks/pre-commit)는 content/만 임시 폴더로 꺼내므로
 * CHECK_PUBLIC_GIT_DIR(저장소 경로)를 주면 public/은 스테이징된 Git 인덱스에서 찾는다.
 */
function publicFileExists(src: string): boolean {
  const gitDir = process.env.CHECK_PUBLIC_GIT_DIR;
  if (!gitDir) {
    const file = path.join(process.cwd(), "public", src);
    return fs.existsSync(file) && fs.statSync(file).isFile();
  }
  try {
    execFileSync("git", ["-C", gitDir, "cat-file", "-e", `:public${src}`], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/** site.yaml subTopPhotos의 사진(/images/...)이 실제로 있는가 — 없으면 머리 띠가 빈 칸이 된다. */
function checkSubTopPhotos(): void {
  const problems = Object.entries(getSite().subTopPhotos).flatMap(([key, photo]) =>
    photo && photo.image.startsWith("/") && !publicFileExists(photo.image)
      ? [`site.yaml subTopPhotos.${key}.image → 사진 파일이 없습니다: public${photo.image} (사진을 함께 올리거나 경로를 고칩니다)`]
      : [],
  );
  if (problems.length) throw new ContentError(problems);
}

/**
 * Read and validate every content file, including ones no page renders yet
 * (e.g. events). Called from src/app/sitemap.ts, which every build generates,
 * so a broken file anywhere under content/ fails the build. All problems are
 * collected and reported together.
 */
export function validateAllContent(): void {
  const getters: (() => unknown)[] = [
    getSite,
    getHistory,
    getStaff,
    getSermons,
    getPraise,
    getNews,
    getBulletins,
    getAlbums,
    getEvents,
    getVideos,
    checkPagesFolder,
    checkSubTopPhotos,
    ...Object.values(PAGE_GETTERS),
    ...listsSchema.keyof().options.map((key) => () => getListPage(key)),
  ];
  const problems: string[] = [];
  for (const get of getters) {
    try {
      get();
    } catch (e) {
      // A file-system error (e.g. a file where a folder should be, an
      // unreadable file) is still a content problem: report it with the path
      // instead of a stack trace, and keep collecting the others.
      const fsError = fsProblem(e);
      const found = e instanceof ContentError ? e.problems : fsError ? [fsError] : null;
      if (!found) throw e;
      for (const p of found) if (!problems.includes(p)) problems.push(p);
    }
  }
  if (problems.length) throw new ContentError(problems);
}
