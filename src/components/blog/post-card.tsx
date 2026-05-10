import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import type { BlogPost } from "@/types/blog";

type PostCardProps = {
  index: number;
  post: BlogPost;
};

export function PostCard({ index, post }: PostCardProps) {
  return (
    <article className="post-card">
      <Card>
        <CardHeader>
          <div className="post-kicker">
            <span>{String(index).padStart(2, "0")}</span>
            <span>{post.category}</span>
          </div>
          <CardTitle>{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{post.excerpt}</p>
          <div className="post-meta">
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}
