import type { Metadata } from "next";
import BulletinClient from "@/components/features/bulletin/BulletinClient";
import { fmtDate } from "@/components/features/news/shared";
import PageTitle from "@/components/ui/PageTitle";
import { getBulletins } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("bulletin");
  return pageMetadata({ title: page.title, description: page.description, path: "/news/bulletin" });
}

export default function BulletinPage() {
  const page = getListPage("bulletin");
  const items = getBulletins().map((b) => ({
    id: b.id,
    date: b.date,
    title: b.title ?? `${fmtDate(b.date)} 주보`,
    hasPdf: !!b.pdf,
  }));

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <BulletinClient items={items} />
        </div>
      </section>
    </main>
  );
}
