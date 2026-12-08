import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SITE } from "@/config/site";
import { BLOG_POSTS, getBlogPost } from "@/data/posts";
import BackLink from "@/components/ui/BackLink";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const url = `${SITE.url}/notes/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.published,
      authors: [SITE.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { default: Post } = await import(`@/content/notes/${slug}.mdx`);

  const url = `${SITE.url}/notes/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    url,
    author: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-css-tags -- React 19 hoists this into <head>; only notes with maths load KaTeX */}
      {post.hasMath ? <link rel="stylesheet" href="/katex/katex.min.css" precedence="default" /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="wrap">
        <BackLink href="/notes" label="Notes" />

        <article className="article">
          <header className="article-head">
            <h1 className="h1">{post.title}</h1>
            <p className="lede">{post.description}</p>
            <p className="meta">
              <time dateTime={post.published}>{post.published}</time> · {post.readingTime}
            </p>
          </header>

          <div className="prose">
            <Post />
          </div>
        </article>
      </main>
    </>
  );
}
