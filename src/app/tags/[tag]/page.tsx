import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { notFound } from "next/navigation";

type TagPageProps = {
  params: Promise<{
    tag: string;
  }>;
};

export async function generateStaticParams() {
  const tags = await getAllTags();

  return tags.map((tag) => ({
    tag: tag.slug
  }));
}

export async function generateMetadata({ params }: TagPageProps) {
  const { tag: tagSlug } = await params;
  const tags = await getAllTags();
  const tag = tags.find((item) => item.slug === tagSlug);

  if (!tag) {
    return {};
  }

  return {
    title: tag.name,
    description: `${blogConfig.name} 中带有 ${tag.name} 标签的文章。`
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag: tagSlug } = await params;
  const tags = await getAllTags();
  const tag = tags.find((item) => item.slug === tagSlug);

  if (!tag) {
    notFound();
  }

  const posts = await getPostsByTag(tag.slug);

  return (
    <main className="site-shell">
      <SiteHeader active="tags" />

      <section className="posts-index" aria-labelledby="tag-title">
        <p className="eyebrow">标签</p>
        <h1 id="tag-title">{tag.name}</h1>
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <a href={`/posts/${post.slug}`}>
                <span>{post.title}</span>
                <small>{post.category}</small>
                <time dateTime={post.date}>{post.date}</time>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
