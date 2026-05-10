# 个人博客

一个基于 Next.js App Router 的个人博客项目，使用 TypeScript、MDX、文件系统内容读取，并内置归档、分类、标签、搜索和 Giscus 评论功能。

## 技术栈

- Next.js App Router
- React
- TypeScript
- MDX
- next-mdx-remote/rsc
- Giscus

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认访问：

```text
http://127.0.0.1:3000
```

## 常用脚本

```bash
npm run dev
npm run build
npm run start
npm run typecheck
```

- `dev`：启动本地开发服务器
- `build`：生成生产构建
- `start`：启动生产服务
- `typecheck`：运行 TypeScript 类型检查

## 目录结构

```text
src/
  app/
    page.tsx
    archive/
    categories/
    posts/[slug]/
    search/
    tags/
  components/
    blog/
    layout/
    search/
    ui/
  content/
    posts/
  lib/
    posts.ts
```

重点目录：

- `src/content/posts`：存放所有 MDX 文章
- `src/lib/posts.ts`：文章读取、分类、标签、搜索索引等服务端函数
- `src/components/layout/site-header.tsx`：全站顶部导航
- `src/components/blog/giscus-comments.tsx`：Giscus 评论组件
- `blog.config.ts`：博客全局配置

## 写文章

所有文章放在：

```text
src/content/posts
```

文件名会作为文章 URL 的 slug，例如：

```text
src/content/posts/my-first-post.mdx
```

对应地址：

```text
/posts/my-first-post
```

每篇文章需要包含 frontmatter：

```mdx
---
title: "文章标题"
date: "2026-05-10"
description: "文章描述"
category: "分类名称"
tags: ["标签一", "标签二"]
---

这里是正文内容。
```

字段说明：

- `title`：文章标题
- `date`：发布日期，用于首页、归档和列表排序
- `description`：文章摘要，也用于详情页元信息
- `category`：文章分类，每篇文章一个分类
- `tags`：文章标签，每篇文章可以有一个或多个标签

## 页面功能

- `/`：首页，展示最新文章
- `/archive`：归档页，按年份展示文章
- `/categories`：分类列表
- `/categories/[category]`：分类下的文章列表
- `/tags`：标签列表
- `/tags/[tag]`：标签下的文章列表
- `/search`：搜索页，支持按文章标题和正文搜索
- `/posts/[slug]`：文章详情页

## 全局配置

博客配置集中在：

```text
blog.config.ts
```

可以配置：

- 博客名称
- 博客描述
- 作者信息
- 每页显示文章数
- 社交链接
- 是否开启 Giscus 评论
- Giscus 参数

## Giscus 评论

评论组件位于：

```text
src/components/blog/giscus-comments.tsx
```

评论配置通过环境变量注入，避免把个人 Giscus 配置直接提交到开源仓库。

先复制示例文件：

```bash
cp .env.example .env.local
```

然后填写：

```env
NEXT_PUBLIC_GISCUS_ENABLED=true
NEXT_PUBLIC_GISCUS_REPO=
NEXT_PUBLIC_GISCUS_REPO_ID=
NEXT_PUBLIC_GISCUS_CATEGORY=
NEXT_PUBLIC_GISCUS_CATEGORY_ID=
```

`.env.local` 已被 `.gitignore` 忽略，不要提交到 GitHub。

## 备案与页脚

页脚在全站布局中配置：

```text
src/app/layout.tsx
```

当前页脚包含：

- Next.js 官网链接
- 作者 GitHub 链接
- 备案号
