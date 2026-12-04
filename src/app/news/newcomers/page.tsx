import type { Metadata } from "next";
import NewsClient from "@/components/features/news/NewsClient";
import PageTitle from "@/components/ui/PageTitle";
import { NEWCOMER_CATEGORY, getNews } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { thumbUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("newcomers");
  return pageMetadata({ title: page.title, description: page.description, path: "/news/newcomers" });
}

/** 새가족소개 — 분류가 새가족인 소식만. 상세 페이지는 다른 소식과 같은 /news/[id]. */
export default function NewcomersPage() {
  const page = getListPage("newcomers");
  const items = getNews()
    .filter((n) => n.category === NEWCOMER_CATEGORY)
    .map((n) => ({
      id: n.id,
      title: n.title,
      date: n.date,
      category: n.category,
      pinned: n.pinned,
      thumb: n.images[0] ? thumbUrl(n.images[0]) : null,
    }));

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <NewsClient items={items} categories={[]} />
        </div>
      </section>
    </main>
  );
}
