import BlogCard from "../../components/BlogCard";

export default async function BlogPage() {
  const res = await fetch("https://api.vercel.app/blog");
  const posts = await res.json();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">This is Blog Page</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            title={post.title}
            content={post.content}
            author={post.author}
            date={post.date}
            category={post.category}
          />
        ))}
      </div>
    </div>
  );
}
