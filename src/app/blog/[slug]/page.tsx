import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | MyGym Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20 bg-white min-h-screen">
        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="text-accent text-sm font-medium hover:underline"
            >
              &larr; Back to Blog
            </Link>
          </div>

          {/* Category & Date */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-navy/10 text-navy text-xs font-bold rounded-full">
              {post.category}
            </span>
            <span className="text-gray-400 text-sm">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy mb-4 sm:mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg text-gray-mid mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Featured Image */}
          <div className="relative h-48 sm:h-64 md:h-96 rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10 -mx-4 sm:mx-0">
            <Image
              src={post.imageUrl}
              alt={post.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {post.content.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-foreground/80 leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 sm:mt-12 p-6 sm:p-8 bg-navy rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-400 mb-6">
              Join MyGym today and get access to world-class facilities,
              classes, and trainers.
            </p>
            <Link
              href="/join"
              className="inline-block px-8 py-3 bg-accent text-white font-bold rounded-full hover:bg-accent-hover transition-colors"
            >
              Join Now
            </Link>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-16">
            <h3 className="text-2xl font-bold text-navy mb-8">
              Related Articles
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group bg-gray-light rounded-2xl overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={related.imageUrl}
                      alt={related.imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold text-accent">
                      {related.category}
                    </span>
                    <h4 className="text-lg font-bold text-navy mt-1 group-hover:text-accent transition-colors">
                      {related.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
