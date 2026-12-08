import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/config/site";
import { BLOG_POSTS } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: `Technical notes on backend engineering, data, AI, and software projects by ${SITE.name}.`,
  alternates: { canonical: `${SITE.url}/notes` },
};

export default function BlogPage() {
  return (
    <main id="main" className="wrap">
      <div className="page-head">
        <h1 className="h1">Notes</h1>
        <p className="lede">
          Technical notes from projects, experiments, and things I had to understand properly
          before I could build them.
        </p>
      </div>

      <div className="items">
        {BLOG_POSTS.map((post) => (
          <div key={post.slug} className="item">
            <span className="item-t">
              <Link href={`/notes/${post.slug}`}>{post.title}</Link>
            </span>
            <span className="item-d">{post.description}</span>
            <span className="item-m">
              <time dateTime={post.published}>{post.published}</time> · {post.readingTime}
              {post.tags.length > 0 ? ` · ${post.tags.join(" · ")}` : ""}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
