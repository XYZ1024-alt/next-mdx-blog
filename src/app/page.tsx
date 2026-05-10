import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = (await getAllPosts()).slice(0, blogConfig.postsPerPage);

  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="posts-index" aria-labelledby="posts-title">
        <p className="eyebrow">最新文章</p>
        <h1 id="posts-title">文章</h1>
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
