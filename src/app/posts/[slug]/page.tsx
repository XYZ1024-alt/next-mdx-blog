import { blogConfig } from "@blog-config";
import { GiscusComments } from "@/components/blog/giscus-comments";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="site-shell">
      <SiteHeader />

      <article className="post-detail">
        <header className="post-detail-header">
          <a className="back-link" href="/">
            返回文章列表
          </a>
          <a className="back-link" href={`/categories/${post.categorySlug}`}>
            {post.category}
          </a>
          <time dateTime={post.date}>{post.date}</time>
          <div className="post-tags" aria-label="标签">
            {post.tags.map((tag, index) => (
              <a key={tag} href={`/tags/${post.tagSlugs[index]}`}>
                {tag}
              </a>
            ))}
          </div>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
        </header>

        <div className="mdx-content">{post.content}</div>

        {blogConfig.comments.giscus.enabled ? (
          <section className="comments-section" aria-label="评论">
            <GiscusComments />
          </section>
        ) : null}
      </article>
    </main>
  );
}
