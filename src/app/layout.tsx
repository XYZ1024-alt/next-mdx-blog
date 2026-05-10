import { blogConfig } from "@blog-config";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: blogConfig.name,
    template: `%s | ${blogConfig.name}`
  },
  description: blogConfig.description,
  authors: [
    {
      name: blogConfig.author.name,
      url: blogConfig.author.url
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <footer className="site-footer">
          <span>
            由{" "}
            <a href="https://nextjs.org" rel="noreferrer" target="_blank">
              Next.js
            </a>
            {" "}驱动
          </span>
          <span aria-hidden="true">·</span>
          <span>
            设计：
            <a href={blogConfig.author.url} rel="noreferrer" target="_blank">
              {blogConfig.author.name}
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <span>{blogConfig.icp}</span>
        </footer>
      </body>
    </html>
  );
}
