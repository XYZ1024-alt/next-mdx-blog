import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllCategories, getPostsByCategory } from "@/lib/posts";
import { notFound } from "next/navigation";

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateStaticParams() {
  const categories = await getAllCategories();

  return categories.map((category) => ({
    category: category.slug
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const categories = await getAllCategories();
  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    return {};
  }

  return {
    title: category.name,
    description: `${blogConfig.name} 中 ${category.name} 分类下的文章。`
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const categories = await getAllCategories();
  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(category.slug);

  return (
    <main className="site-shell">
      <SiteHeader active="categories" />

      <section className="posts-index" aria-labelledby="category-title">
        <p className="eyebrow">分类</p>
        <h1 id="category-title">{category.name}</h1>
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
