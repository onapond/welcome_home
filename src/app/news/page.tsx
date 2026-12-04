import type { Metadata } from "next";
import NewsClient from "@/components/features/news/NewsClient";
import PageTitle from "@/components/ui/PageTitle";
import { NEWCOMER_CATEGORY, NEWS_CATEGORIES, getNews } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { thumbUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("news");
  return pageMetadata({ title: page.title, description: page.description, path: "/news" });
}

export default function NewsPage() {
  // 새가족 소개는 「새가족소개」(/news/newcomers)에 따로 모은다.
  const news = getNews().filter((n) => n.category !== NEWCOMER_CATEGORY);
  const page = getListPage("news");
  const categories = NEWS_CATEGORIES.filter((c) => news.some((n) => n.category === c));
  const items = news.map((n) => ({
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
          <NewsClient items={items} categories={[...categories]} />
        </div>
      </section>
    </main>
  );
}
