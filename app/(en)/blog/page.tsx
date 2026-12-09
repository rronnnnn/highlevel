import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogPages";
import { buildBlogIndexMetadata } from "@/lib/blog";

export const metadata: Metadata = buildBlogIndexMetadata("en");

export default function Page() {
  return <BlogIndex locale="en" />;
}
