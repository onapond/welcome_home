import type { Metadata } from "next";
import PraiseClient from "@/components/features/sermons/PraiseClient";
import { praiseToItem } from "@/components/features/sermons/items";
import PageTitle from "@/components/ui/PageTitle";
import { getPraise } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("praise");
  return pageMetadata({ title: page.title, description: page.description, path: "/sermons/praise" });
}

export default function PraisePage() {
  const page = getListPage("praise");
  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <PraiseClient items={getPraise().map(praiseToItem)} />
        </div>
      </section>
    </main>
  );
}
