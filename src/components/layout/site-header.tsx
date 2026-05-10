import { blogConfig } from "@blog-config";

type SiteHeaderProps = {
  active?: "archive" | "categories" | "tags" | "search";
};

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-actions">
        <a className="brand" href="/">
          {blogConfig.name}
        </a>
        <a className="nav-button" href="/archive" aria-current={active === "archive" ? "page" : undefined}>
          归档
        </a>
        <a className="nav-button" href="/categories" aria-current={active === "categories" ? "page" : undefined}>
          分类
        </a>
        <a className="nav-button" href="/tags" aria-current={active === "tags" ? "page" : undefined}>
          标签
        </a>
      </div>
      <nav className="site-nav" aria-label="站点链接">
        <a href="/search" aria-current={active === "search" ? "page" : undefined}>
          搜索
        </a>
      </nav>
    </header>
  );
}
