import type { Metadata } from "next";
import BulletinClient from "@/components/features/bulletin/BulletinClient";
import BulletinView, { bulletinTitle } from "@/components/features/bulletin/BulletinView";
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
  const bulletins = getBulletins();
  // 교회소식을 누르면 이번 주 주보가 바로 보이게(옛 사이트의 주보 보기처럼) — 가장 최근 주보를 맨 위에 펼친다.
  const latest = bulletins[0];
  const items = bulletins.map((b) => ({
    id: b.id,
    date: b.date,
    title: bulletinTitle(b),
    hasPdf: !!b.pdf,
  }));

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      {latest && (
        <section aria-labelledby="bulletin-latest" className="mb-14">
          <div className="page-wrap max-w-3xl">
            <h2 id="bulletin-latest" className="text-xl font-semibold text-primary desk:text-2xl">
              {bulletinTitle(latest)}
            </h2>
            <p className="text-sm mt-1 text-dark-soft">{fmtDate(latest.date)}</p>
            <BulletinView bulletin={latest} />
          </div>
        </section>
      )}
      <section aria-labelledby="bulletin-all">
        <div className="page-wrap">
          <h2 id="bulletin-all" className="mb-6 text-xl font-semibold text-primary desk:text-2xl">
            지난 주보
          </h2>
          <BulletinClient items={items} />
        </div>
      </section>
    </main>
  );
}
