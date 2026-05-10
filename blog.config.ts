export const blogConfig = {
  name: "个人札记",
  description: "关于软件构建、产品思考与日常记录的个人博客。",
  author: {
    name: "XYZ1024",
    email: "hello@example.com",
    url: "https://github.com/XYZ1024-alt"
  },
  icp: "赣ICP备2023015236号",
  postsPerPage: 10,
  socialLinks: [
    {
      label: "代码仓库",
      url: "https://github.com/XYZ1024-alt"
    }
  ],
  comments: {
    giscus: {
      enabled: process.env.NEXT_PUBLIC_GISCUS_ENABLED === "true",
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO ?? "",
      repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "",
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "",
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? ""
    }
  }
} as const;
