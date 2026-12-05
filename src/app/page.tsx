import type { Metadata } from "next";
import Link from "next/link";
import VideoFacade from "@/components/features/VideoFacade";
import { fmtDate } from "@/components/features/news/shared";
import AlbumSlider from "@/components/sections/AlbumSlider";
import FirstVisitSection from "@/components/sections/FirstVisitSection";
import HomeSlider from "@/components/sections/HomeSlider";
import QuickTiles from "@/components/sections/QuickTiles";
import { albumCover, getAlbums, getBulletins, getSermons, getSite } from "@/lib/content";
import { getHomePage } from "@/lib/content/pages";
import { JsonLd, churchJsonLd } from "@/lib/jsonld";
import { mediaUrl, thumbUrl, videoEmbedAllow, videoEmbedUrl, videoThumb } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return pageMetadata({ description: getSite().description, path: "/" });
}

/** 홈 카드 하나에 보여 주는 줄 수(앨범 · 주보) */
const HOME_LIST_COUNT = 5;

/**
 * 첫 화면: 사진 슬라이더(첫 장은 표어 배너) → 회색 바탕의 흰 칸 세 개(최신 설교 영상 · 교회앨범 · 교회주보)
 * → 처음 오셨나요? → 바로가기 칸. 흰 칸 세 개는 옛 사이트(웹처치) 모양, 나머지는 벧엘교회 참고(12/4 교회 선택).
 */
export default function Home() {
  const site = getSite();
  const { banner, hero } = getHomePage();
  const slides = [
    { imageUrl: mediaUrl(banner.image), alt: banner.alt, artwork: true },
    ...hero.slides.flatMap((s) => (s.image ? [{ imageUrl: mediaUrl(s.image), alt: s.label }] : [])),
  ];
  const sermon = getSermons().find((s) => s.video);
  const albums = getAlbums()
    .slice(0, HOME_LIST_COUNT)
    .map((a) => ({ id: a.id, title: a.title, date: fmtDate(a.date), image: thumbUrl(albumCover(a)) }));
  const bulletins = getBulletins().slice(0, HOME_LIST_COUNT);

  return (
    <main>
      {/* schema.org Church — 값은 모두 content/site.yaml (src/lib/jsonld.tsx) */}
      <JsonLd data={churchJsonLd(site)} />
      <h1 className="sr-only">{site.name}</h1>

      <HomeSlider slides={slides} headline={hero.headline} lines={hero.lines} />

      <div className="bg-bg-warm py-8">
        <div className="mx-auto grid max-w-[1200px] gap-4 px-4 md:grid-cols-3 md:gap-[2%]">
          {sermon?.video && (
            <section aria-label="최신 설교" className="min-w-0 bg-white p-5">
              <VideoFacade
                embedUrl={videoEmbedUrl(sermon.video)}
                allow={videoEmbedAllow(sermon.video)}
                title={sermon.title}
                thumbnail={videoThumb(sermon.video, sermon.thumbnail)}
              />
              <h2 className="mt-3 truncate text-xl font-medium">
                <Link href={`/sermons/${sermon.id}`} className="text-dark hover:text-primary">
                  {sermon.title}
                </Link>
              </h2>
              <p className="mt-1 text-[13px] text-black/60">
                {[sermon.scripture, fmtDate(sermon.date), sermon.preacher].filter(Boolean).join(" · ")}
              </p>
            </section>
          )}

          {albums.length > 0 && (
            <section className="min-w-0 bg-white p-5">
              <h2 className="mb-3 text-[26px] font-semibold leading-tight">
                <Link href="/news/gallery" className="text-primary underline-offset-4 hover:underline">
                  교회앨범
                </Link>
              </h2>
              <AlbumSlider slides={albums} />
            </section>
          )}

          {bulletins.length > 0 && (
            <section className="min-w-0 bg-white p-5">
              <h2 className="mb-1 text-[26px] font-semibold leading-tight">
                <Link href="/news/bulletin" className="text-primary underline-offset-4 hover:underline">
                  교회주보
                </Link>
              </h2>
              <ul>
                {bulletins.map((b) => (
                  <li key={b.id} className="border-b border-[#cccccc] last:border-b-0">
                    <Link
                      href={`/news/bulletin/${b.id}`}
                      className="flex items-baseline justify-between gap-3 pb-2.5 pt-3 text-dark hover:text-primary"
                    >
                      <span className="truncate">{b.title ?? `${fmtDate(b.date)} 주보`}</span>
                      <span className="flex-none text-[13px] text-black/60">{fmtDate(b.date)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <FirstVisitSection />
      <QuickTiles />
    </main>
  );
}
