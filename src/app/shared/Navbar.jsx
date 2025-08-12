import Link from "next/link";

export default function Navbar() {
  return (
    <div> <nav>
         <ul className="flex gap-5">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">about</Link></li>
          <li><Link href="/blog">blog</Link></li>
         </ul>
        </nav></div>
  )
}
