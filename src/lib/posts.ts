import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import { cache, type ReactElement } from "react";

const postsDirectory = path.join(process.cwd(), "src", "content", "posts");

type RawFrontmatter = {
  title?: unknown;
  date?: unknown;
  description?: unknown;
  category?: unknown;
  tags?: unknown;
};

export type PostFrontmatter = {
  title: string;
  date: string;
  description: string;
  category: string;
  tags: string[];
};

export type PostListItem = PostFrontmatter & {
  slug: string;
  categorySlug: string;
  tagSlugs: string[];
};

export type Post = PostListItem & {
  content: ReactElement;
};

export type PostCategory = {
  name: string;
  slug: string;
  count: number;
};

export type PostTag = {
  name: string;
  slug: string;
  count: number;
};

export type SearchPost = PostListItem & {
  content: string;
};

function getSlugFromFilename(filename: string) {
  return filename.replace(/\.mdx$/, "");
}

function getFilenameFromSlug(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  return `${slug}.mdx`;
}

export function getCategorySlug(category: string) {
  return getTaxonomySlug(category);
}

export function getTagSlug(tag: string) {
  return getTaxonomySlug(tag);
}

function getTaxonomySlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeFrontmatter(frontmatter: RawFrontmatter, filename: string): PostFrontmatter {
  const { title, date, description, category, tags } = frontmatter;

  if (
    typeof title !== "string" ||
    typeof date !== "string" ||
    typeof description !== "string" ||
    typeof category !== "string" ||
    !Array.isArray(tags) ||
    tags.some((tag) => typeof tag !== "string")
  ) {
    throw new Error(`Invalid frontmatter in ${filename}. Expected title, date, description, category, and tags.`);
  }

  return {
    title,
    date,
    description,
    category,
    tags
  };
}

async function readPostFrontmatter(filename: string): Promise<PostListItem> {
  const source = await readFile(path.join(postsDirectory, filename), "utf8");
  const { frontmatter } = await compileMDX<RawFrontmatter>({
    source,
    options: {
      parseFrontmatter: true
    }
  });
  const metadata = normalizeFrontmatter(frontmatter, filename);

  return {
    slug: getSlugFromFilename(filename),
    ...metadata,
    categorySlug: getCategorySlug(metadata.category),
    tagSlugs: metadata.tags.map(getTagSlug)
  };
}

function stripFrontmatter(source: string) {
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").trim();
}

async function readPostForSearch(filename: string): Promise<SearchPost> {
  const source = await readFile(path.join(postsDirectory, filename), "utf8");
  const { frontmatter } = await compileMDX<RawFrontmatter>({
    source,
    options: {
      parseFrontmatter: true
    }
  });
  const metadata = normalizeFrontmatter(frontmatter, filename);

  return {
    slug: getSlugFromFilename(filename),
    ...metadata,
    categorySlug: getCategorySlug(metadata.category),
    tagSlugs: metadata.tags.map(getTagSlug),
    content: stripFrontmatter(source)
  };
}

export const getAllPosts = cache(async (): Promise<PostListItem[]> => {
  const filenames = await readdir(postsDirectory);
  const mdxFilenames = filenames.filter((filename) => filename.endsWith(".mdx"));
  const posts = await Promise.all(mdxFilenames.map(readPostFrontmatter));

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

export const getSearchPosts = cache(async (): Promise<SearchPost[]> => {
  const filenames = await readdir(postsDirectory);
  const mdxFilenames = filenames.filter((filename) => filename.endsWith(".mdx"));
  const posts = await Promise.all(mdxFilenames.map(readPostForSearch));

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

export const getAllCategories = cache(async (): Promise<PostCategory[]> => {
  const posts = await getAllPosts();
  const categories = posts.reduce<Map<string, PostCategory>>((categoryMap, post) => {
    const currentCategory = categoryMap.get(post.categorySlug);

    if (currentCategory) {
      currentCategory.count += 1;
    } else {
      categoryMap.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
        count: 1
      });
    }

    return categoryMap;
  }, new Map<string, PostCategory>());

  return Array.from(categories.values()).sort((a, b) => a.name.localeCompare(b.name));
});

export const getPostsByCategory = cache(async (categorySlug: string): Promise<PostListItem[]> => {
  const posts = await getAllPosts();

  return posts.filter((post) => post.categorySlug === categorySlug);
});

export const getAllTags = cache(async (): Promise<PostTag[]> => {
  const posts = await getAllPosts();
  const tags = posts.reduce<Map<string, PostTag>>((tagMap, post) => {
    post.tags.forEach((tag) => {
      const tagSlug = getTagSlug(tag);
      const currentTag = tagMap.get(tagSlug);

      if (currentTag) {
        currentTag.count += 1;
      } else {
        tagMap.set(tagSlug, {
          name: tag,
          slug: tagSlug,
          count: 1
        });
      }
    });

    return tagMap;
  }, new Map<string, PostTag>());

  return Array.from(tags.values()).sort((a, b) => a.name.localeCompare(b.name));
});

export const getPostsByTag = cache(async (tagSlug: string): Promise<PostListItem[]> => {
  const posts = await getAllPosts();

  return posts.filter((post) => post.tagSlugs.includes(tagSlug));
});

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  const filename = getFilenameFromSlug(slug);

  if (!filename) {
    return null;
  }

  try {
    const source = await readFile(path.join(postsDirectory, filename), "utf8");
    const { content, frontmatter } = await compileMDX<RawFrontmatter>({
      source,
      options: {
        parseFrontmatter: true
      }
    });
    const metadata = normalizeFrontmatter(frontmatter, filename);

    return {
      slug,
      content,
      ...metadata,
      categorySlug: getCategorySlug(metadata.category),
      tagSlugs: metadata.tags.map(getTagSlug)
    };
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
});
