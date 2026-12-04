import type { Metadata } from "next";
import SermonsClient from "@/components/features/SermonsClient";
import { sermonToItem } from "@/components/features/sermons/items";
import PageTitle from "@/components/ui/PageTitle";
import { FRIDAY_KIND, SERMON_KINDS, getSermons } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("sermons");
  return pageMetadata({ title: page.title, description: page.description, path: "/sermons" });
}

export default function SermonsPage() {
  // 금요기도회는 「금요예배」(/sermons/friday)에 따로 모은다.
  const sermons = getSermons().filter((s) => s.kind !== FRIDAY_KIND);
  const series = Array.from(new Set(sermons.map((s) => s.series).filter((v): v is string => !!v)));
  const kinds = SERMON_KINDS.filter((k) => sermons.some((s) => s.kind === k));
  const page = getListPage("sermons");

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <SermonsClient items={sermons.map(sermonToItem)} kinds={[...kinds]} series={series} />
        </div>
      </section>
    </main>
  );
}
