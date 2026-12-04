import type { Metadata } from "next";
import GalleryClient from "@/components/features/gallery/GalleryClient";
import PageTitle from "@/components/ui/PageTitle";
import { albumCover, getAlbums } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";
import { thumbUrl } from "@/lib/media";

export function generateMetadata(): Metadata {
  const page = getListPage("gallery");
  return pageMetadata({ title: page.title, description: page.description, path: "/news/gallery" });
}

export default function GalleryPage() {
  const page = getListPage("gallery");
  const items = getAlbums().map((a) => ({
    id: a.id,
    title: a.title,
    date: a.date,
    category: a.category,
    cover: thumbUrl(albumCover(a)),
    count: a.photos.length,
  }));

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <GalleryClient items={items} />
        </div>
      </section>
    </main>
  );
}
