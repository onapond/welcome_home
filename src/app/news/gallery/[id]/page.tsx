import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import PhotoGrid from "@/components/features/gallery/PhotoGrid";
import Markdown from "@/components/ui/Markdown";
import { fmtDate } from "@/components/features/news/shared";
import { albumCover, getAlbums, getSite } from "@/lib/content";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { mediaUrl, thumbUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { UNDER_SIDE_NAV } from "@/lib/layout";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAlbums().map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = getAlbums().find((x) => x.id === id);
  if (!a) return {};
  return pageMetadata({
    title: a.title,
    description: `${fmtDate(a.date)} ${a.category} 사진 ${a.photos.length}장 — ${getSite().name} 갤러리`,
    path: `/news/gallery/${id}`,
    image: mediaUrl(albumCover(a).src),
    type: "article",
  });
}

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = getAlbums().find((x) => x.id === id);
  if (!a) notFound();

  const photos = a.photos.map((p) => ({
    thumb: thumbUrl(p),
    full: mediaUrl(p.src),
    width: p.width,
    height: p.height,
    caption: p.caption,
  }));

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "갤러리", path: "/news/gallery" },
          { name: a.title, path: `/news/gallery/${a.id}` },
        ])}
      />
      <div className="page-wrap">
        <Link href="/news/gallery" className="-my-3 inline-flex items-center gap-1 py-3 text-sm font-medium" style={{ color: "var(--color-primary)" }}>
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          앨범 목록
        </Link>
        <header className="mt-6 mb-8">
          <p className="text-xs font-bold" style={{ color: "var(--color-primary)" }}>
            {a.category}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold leading-snug mt-2" style={{ color: "var(--color-primary)" }}>
            {a.title}
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--color-dark-soft)" }}>
            {fmtDate(a.date)} · 사진 {a.photos.length}장
          </p>
        </header>
        {a.body && (
          <div className="mb-8 max-w-3xl">
            <Markdown>{a.body}</Markdown>
          </div>
        )}
        {/* 1200px 이상: 옆 메뉴 아래까지 넓힌다. 옆 메뉴 끝과 겹치지 않게 위 간격을 둠 */}
        <div className={`desk:mt-28 ${UNDER_SIDE_NAV}`}>
          <PhotoGrid photos={photos} albumTitle={a.title} />
        </div>
      </div>
    </main>
  );
}
