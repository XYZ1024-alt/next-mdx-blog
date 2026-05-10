"use client";

import type { SearchPost } from "@/lib/posts";
import { useMemo, useState } from "react";

type SearchClientProps = {
  posts: SearchPost[];
};

export function SearchClient({ posts }: SearchClientProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalizedQuery) {
      return posts;
    }

    return posts.filter((post) => {
      const title = post.title.toLowerCase();
      const content = post.content.toLowerCase();

      return title.includes(normalizedQuery) || content.includes(normalizedQuery);
    });
  }, [normalizedQuery, posts]);

  return (
    <div className="search-panel">
      <label className="search-field">
        <span>搜索文章</span>
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="按标题或正文搜索..."
        />
      </label>

      <p className="search-count">共 {results.length} 条结果</p>

      <ul className="post-list">
        {results.map((post) => (
          <li key={post.slug}>
            <a href={`/posts/${post.slug}`}>
              <span>{post.title}</span>
              <small>{post.category}</small>
              <time dateTime={post.date}>{post.date}</time>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
