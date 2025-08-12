import Link from "next/link";
import Button from "./Button";

export default function blogPage() {
  const blogs = [
    {
      id: 1,
      title: "this title 1",
    },
    {
      id: 2,
      title: "this title 2",
    },
    {
      id: 3,
      title: "this title 3",
    },
  ];
  return (
    <div>
      {blogs.map((blog) => (
        <div 
        className="border"  
        key={blog.id}>
          <h4>{blog.title}</h4>
          <Link href={`blog/${blog.id}`}>details</Link>
             <Button></Button>
        </div>
     
      ))}
    </div>
  );
}
