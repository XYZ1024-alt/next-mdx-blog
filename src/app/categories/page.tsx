import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllCategories } from "@/lib/posts";

export const metadata = {
  title: "分类",
  description: `${blogConfig.name} 的文章分类。`
};

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <main className="site-shell">
      <SiteHeader active="categories" />

      <section className="categories-page" aria-labelledby="categories-title">
        <p className="eyebrow">按主题浏览</p>
        <h1 id="categories-title">分类</h1>

        <ul className="category-list">
          {categories.map((category) => (
            <li key={category.slug}>
              <a href={`/categories/${category.slug}`}>
                <span>{category.name}</span>
                <small>{category.count} 篇文章</small>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
