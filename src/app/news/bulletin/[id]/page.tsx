import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import BulletinView, { bulletinTitle } from "@/components/features/bulletin/BulletinView";
import { fmtDate } from "@/components/features/news/shared";
import { getBulletins, getSite } from "@/lib/content";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBulletins().map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const b = getBulletins().find((x) => x.id === id);
  if (!b) return {};
  return pageMetadata({
    title: bulletinTitle(b),
    description: `${getSite().name} ${fmtDate(b.date)} 주보입니다.`,
    path: `/news/bulletin/${id}`,
    type: "article",
  });
}

export default async function BulletinDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = getBulletins().find((x) => x.id === id);
  if (!b) notFound();
  const title = bulletinTitle(b);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "주보", path: "/news/bulletin" },
          { name: title, path: `/news/bulletin/${b.id}` },
        ])}
      />
      <div className="page-wrap max-w-5xl">
        <Link href="/news/bulletin" className="-my-3 inline-flex items-center gap-1 py-3 text-sm font-medium" style={{ color: "var(--color-primary)" }}>
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          주보 목록
        </Link>
        <header className="mt-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold" style={{ color: "var(--color-primary)" }}>
            {title}
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--color-dark-soft)" }}>
            {fmtDate(b.date)}
          </p>
        </header>

        <BulletinView bulletin={b} />
      </div>
    </main>
  );
}
