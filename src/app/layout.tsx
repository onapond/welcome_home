import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
// Site font: Chungpa Sans = Gmarket Sans, the old site's font, vendored by
// scripts/fonts/build-chungpa-sans.py so the build never downloads fonts.
import "./fonts/chungpa-sans.css";
import { CHUNGPA_SANS_PRELOAD } from "./fonts/chungpa-sans";
// Pretendard (scripts/fonts/fetch-pretendard.mjs) only draws the characters
// Chungpa Sans lacks (hanja, rare symbols); its slices load on demand.
import "./fonts/pretendard.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import SubFrame from "@/components/layout/SubFrame";
import { SiteProvider } from "@/components/layout/SiteProvider";
import { getSite } from "@/lib/content";
import { JsonLd, websiteJsonLd } from "@/lib/jsonld";
import { rssAlternate } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { getDetailLists } from "@/lib/detail-lists";
import { buildSiteSummary } from "@/lib/site-summary";

export function generateMetadata(): Metadata {
  const site = getSite();
  const codes = site.verification;
  return {
    title: {
      default: site.name,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    keywords: [site.name, site.nameEn, site.denomination, "용산구", "청파동", "교회", "서울교회", "용산교회"],
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: site.name,
      title: site.name,
      description: site.description,
      // og:url은 페이지마다 pageMetadata()가 자기 경로로 넣는다(src/lib/metadata.ts).
    },
    twitter: {
      card: "summary_large_image",
      title: site.name,
      description: site.description,
    },
    metadataBase: new URL(SITE_URL),
    // RSS only; pages add the same link next to their canonical (pageMetadata).
    alternates: rssAlternate(site),
    ...(codes?.google || codes?.naver
      ? {
          verification: {
            ...(codes.google ? { google: codes.google } : {}),
            ...(codes.naver ? { other: { "naver-site-verification": codes.naver } } : {}),
          },
        }
      : {}),
    // canonical은 페이지마다 달라야 하므로 여기에 두지 않는다.
    // 루트에 두면 모든 하위 페이지가 홈을 canonical로 선언해 색인에서 빠진다.
  };
}

// 아이폰 홈 표시줄 영역까지 그려야 env(safe-area-inset-bottom)이 잡힌다(휴대폰 아래 고정 버튼).
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The slice with the most menu/heading syllables, in both weights. Other
  // slices are fetched on demand through unicode-range.
  for (const href of CHUNGPA_SANS_PRELOAD) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  // 상세 글의 소속 목록 — 경로 막대 · 옆 메뉴(SubFrame)와 휴대폰 서랍(Header)이 같이 쓴다.
  const detailLists = getDetailLists();
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        {/* 첫 Tab 위치 — 머리글 메뉴를 건너뛰고 본문으로 간다 */}
        <a href="#main-content" className="skip-link">
          본문 바로가기
        </a>
        <SiteProvider site={buildSiteSummary(getSite())}>
          <Header detailLists={detailLists} />
          {/* 하위 페이지의 구름 띠 · 경로 막대 · 옆 메뉴. 본문 바로가기의 도착점(#main-content)도 여기서 그린다. */}
          <SubFrame detailLists={detailLists}>{children}</SubFrame>
          {/* 빌드한 해를 넘겨 서버 HTML과 첫 클라이언트 렌더의 연도를 맞춘다 */}
          <Footer buildYear={new Date().getFullYear()} />
          <MobileActionBar />
        </SiteProvider>
        <JsonLd data={websiteJsonLd(getSite())} />
      </body>
    </html>
  );
}
