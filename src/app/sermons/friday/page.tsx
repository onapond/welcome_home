import type { Metadata } from "next";
import SermonsClient from "@/components/features/SermonsClient";
import { sermonToItem } from "@/components/features/sermons/items";
import PageTitle from "@/components/ui/PageTitle";
import { FRIDAY_KIND, getSermons } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("friday");
  return pageMetadata({ title: page.title, description: page.description, path: "/sermons/friday" });
}

/** 금요예배 — 종류가 금요기도회인 설교만. 상세 페이지는 다른 설교와 같은 /sermons/[id]. */
export default function FridaySermonsPage() {
  const sermons = getSermons().filter((s) => s.kind === FRIDAY_KIND);
  const series = Array.from(new Set(sermons.map((s) => s.series).filter((v): v is string => !!v)));
  const page = getListPage("friday");

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <SermonsClient items={sermons.map(sermonToItem)} kinds={[]} series={series} />
        </div>
      </section>
    </main>
  );
}
