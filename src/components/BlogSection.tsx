import { getAllPosts } from "@/lib/blog";
import BlogScrollClient from "./BlogScrollClient";

export default function BlogSection() {
  const posts = getAllPosts().slice(0, 6);
  return <BlogScrollClient posts={posts} />;
}
