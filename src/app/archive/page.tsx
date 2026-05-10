import { blogConfig } from "@blog-config";
import { SiteHeader } from "@/components/layout/site-header";
import { getAllPosts, type PostListItem } from "@/lib/posts";

type ArchiveGroup = {
  year: string;
  posts: PostListItem[];
};

function groupPostsByYear(posts: PostListItem[]): ArchiveGroup[] {
  const groups = posts.reduce<Map<string, PostListItem[]>>((archive, post) => {
    const year = new Date(post.date).getFullYear().toString();
    const postsInYear = archive.get(year) ?? [];

    postsInYear.push(post);
    archive.set(year, postsInYear);

    return archive;
  }, new Map<string, PostListItem[]>());

  return Array.from(groups, ([year, postsInYear]) => ({
    year,
    posts: postsInYear
  }));
}

function formatArchiveDate(date: string) {
  const parsedDate = new Date(date);
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${month}-${day}`;
}

export const metadata = {
  title: "归档",
  description: `${blogConfig.name} 的文章归档。`
};

export default async function ArchivePage() {
  const posts = await getAllPosts();
  const archiveGroups = groupPostsByYear(posts);

  return (
    <main className="site-shell">
      <SiteHeader active="archive" />

      <section className="archive-page" aria-labelledby="archive-title">
        <p className="eyebrow">全部文章</p>
        <h1 id="archive-title">归档</h1>

        <div className="archive-timeline">
          {archiveGroups.map((group) => (
            <section key={group.year} className="archive-year" aria-labelledby={`year-${group.year}`}>
              <h2 id={`year-${group.year}`}>{group.year}</h2>
              <ol>
                {group.posts.map((post) => (
                  <li key={post.slug}>
                    <a href={`/posts/${post.slug}`}>
                      <time dateTime={post.date}>{formatArchiveDate(post.date)}</time>
                      <span>{post.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
