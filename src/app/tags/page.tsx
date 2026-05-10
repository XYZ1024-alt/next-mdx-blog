import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllTags } from "@/lib/posts";

export const metadata = {
  title: "标签",
  description: `${blogConfig.name} 的文章标签。`
};

export default async function TagsPage() {
  const tags = await getAllTags();

  return (
    <main className="site-shell">
      <SiteHeader active="tags" />

      <section className="categories-page" aria-labelledby="tags-title">
        <p className="eyebrow">按标签浏览</p>
        <h1 id="tags-title">标签</h1>

        <ul className="tag-list">
          {tags.map((tag) => (
            <li key={tag.slug}>
              <a href={`/tags/${tag.slug}`}>
                <span>{tag.name}</span>
                <small>{tag.count} 篇文章</small>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
