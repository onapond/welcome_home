import type { Metadata } from "next";
import VideosClient from "@/components/features/videos/VideosClient";
import { videoPostToItem } from "@/components/features/sermons/items";
import PageTitle from "@/components/ui/PageTitle";
import { getVideos } from "@/lib/content";
import { getListPage } from "@/lib/content/lists";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  const page = getListPage("videos");
  return pageMetadata({ title: page.title, description: page.description, path: "/news/videos" });
}

export default function VideosPage() {
  const page = getListPage("videos");

  return (
    <main>
      <PageTitle title={page.heading} lines={[page.intro]} />
      <section>
        <div className="page-wrap">
          <VideosClient items={getVideos().map(videoPostToItem)} />
        </div>
      </section>
    </main>
  );
}
