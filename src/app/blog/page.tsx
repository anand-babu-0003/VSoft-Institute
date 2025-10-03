import { blogPosts } from "@/lib/data";
import { BlogPostCard } from "@/components/shared/blog-post-card";

export default function BlogPage() {
  return (
    <div className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            From the VSoft Blog
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Insights, tutorials, and news from the world of tech.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {blogPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
            ))}
        </div>
      </div>
    </div>
  );
}
