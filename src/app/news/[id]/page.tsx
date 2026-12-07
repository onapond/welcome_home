import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Markdown from "@/components/ui/Markdown";
import ShareButton from "@/components/features/ShareButton";
import { fmtDate, plainExcerpt } from "@/components/features/news/shared";
import { getNews, getSite } from "@/lib/content";
import { bodyImageUrls, imageUrlKey } from "@/lib/content/body";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { mediaUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { getDetailLists } from "@/lib/detail-lists";
import { navLocate } from "@/lib/nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNews().map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const n = getNews().find((x) => x.id === id);
  if (!n) return {};
  return pageMetadata({
    title: n.title,
    description: plainExcerpt(n.body) || `${n.category} · ${fmtDate(n.date)} — ${getSite().name}`,
    path: `/news/${id}`,
    type: "article",
    image: n.images[0] ? mediaUrl(n.images[0].src) : undefined,
  });
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = getNews().find((x) => x.id === id);
  if (!n) notFound();

  // `images` also feeds the list thumbnail and the share preview; a photo the
  // body already draws (migrated posts keep it in place), as the original or
  // as its thumb, is not drawn twice. A path merely mentioned in text is not.
  const drawn = bodyImageUrls(n.body);
  const gallery = n.images.filter(
    (img) => !drawn.has(imageUrlKey(img.src)) && !(img.thumb && drawn.has(imageUrlKey(img.thumb))),
  );

  // 소속 목록(소식 · 새가족소개)과 그 이름은 경로 막대 · 옆 메뉴와 같은 판정으로 — lib/nav.ts navLocate
  const here = navLocate(`/news/${n.id}`, { detailLists: getDetailLists() });
  const list = here ? { name: here.child.label, path: here.child.href } : { name: "소식", path: "/news" };

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          list,
          { name: n.title, path: `/news/${n.id}` },
        ])}
      />
      <div className="page-wrap max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <Link href={list.path} className="-my-3 inline-flex items-center gap-1 py-3 text-sm font-medium" style={{ color: "var(--color-primary)" }}>
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            {list.name} 목록
          </Link>
          <ShareButton title={n.title} />
        </div>
        <header className="mt-6 pb-6 border-b" style={{ borderColor: "rgba(43,58,140,0.12)" }}>
          <p className="text-xs font-bold" style={{ color: "var(--color-primary)" }}>
            {n.category}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold leading-snug mt-2" style={{ color: "var(--color-primary)" }}>
            {n.title}
          </h1>
          <p className="text-sm mt-3" style={{ color: "var(--color-dark-soft)" }}>
            {fmtDate(n.date)}
          </p>
        </header>

        {n.body && (
          <article className="mt-6">
            <Markdown>{n.body}</Markdown>
          </article>
        )}

        {gallery.length > 0 && (
          <div className="mt-8 flex flex-col gap-5">
            {gallery.map((img) => (
              <Image
                key={img.src}
                src={mediaUrl(img.src)}
                alt={img.alt}
                width={1600}
                height={1067}
                sizes="(max-width: 768px) 100vw, 768px"
                className="w-full h-auto rounded-xl"
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
