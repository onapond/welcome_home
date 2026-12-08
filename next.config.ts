import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are resized and thumbnailed at upload time (R2), so next/image
    // only renders <img> tags: no Vercel image-optimization quota is used and
    // any https / R2 host works without editing this file.
    unoptimized: true,
  },
  // API routes read content YAML at request time (church phone, inquiry
  // types, page tokens). Make sure those files ship inside the functions.
  outputFileTracingIncludes: {
    "/api/**/*": ["./content/site.yaml", "./content/pages/*.yaml"],
    // Old-site redirects (src/app/modu) look posts up by their `legacy` field.
    "/modu/**/*": [
      "./content/sermons/*.md",
      "./content/albums/*.md",
      "./content/videos/*.md",
      "./content/news/*.md",
      "./content/bulletins/*.md",
    ],
  },
  async redirects() {
    return [
      {
        // 관리 화면(Sveltia CMS) — public/admin/index.html
        source: "/admin",
        destination: "/admin/index.html",
        permanent: false,
      },
      {
        // 새가족 소개는 따로 모은 목록에 있다 — 예전 연결(/news?category=새가족)도 그리로.
        // 다른 분류(category=중보기도 등)는 그대로 소식 목록의 필터로 연다.
        source: "/news",
        has: [{ type: "query", key: "category", value: "새가족" }],
        destination: "/news/newcomers",
        // 임시(307) — 브라우저가 영구 저장하지 않게. 주소 정책이 굳으면 permanent로.
        permanent: false,
      },
    ];
  },
  // Font files in /public/fonts live in a content-versioned folder
  // (scripts/fonts/fetch-pretendard.mjs · build-chungpa-sans.py): a changed file gets a new URL,
  // so the old URL can be cached for a year without revalidation.
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
