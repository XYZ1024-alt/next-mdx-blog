import { SiteHeader } from "@/components/layout/site-header";
import { SearchClient } from "@/components/search/search-client";
import { getSearchPosts } from "@/lib/posts";

export const metadata = {
  title: "搜索",
  description: "按标题或正文搜索文章。"
};

export default async function SearchPage() {
  const posts = await getSearchPosts();

  return (
    <main className="site-shell">
      <SiteHeader active="search" />

      <section className="search-page" aria-labelledby="search-title">
        <p className="eyebrow">查找文章</p>
        <h1 id="search-title">搜索</h1>
        <SearchClient posts={posts} />
      </section>
    </main>
  );
}
