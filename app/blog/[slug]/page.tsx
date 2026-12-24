import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import MarkdownBody from "../../components/MarkdownBody";
import BreadcrumbStructuredData from "../../components/structured-data/BreadcrumbStructuredData";
import BlogArticleStructuredData from "../../components/structured-data/BlogArticleStructuredData";
import { buildPageMetadata } from "../../config/metadata";
import { getFeatureBySlug } from "../../data/platformFeatures";
import { siteData } from "../../data/siteData";
import { formatBlogDate, getAllBlogPosts, getBlogPostBySlug } from "../../lib/blog";
import { getSectionHeadings } from "../../lib/headings";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.metaTitle,
    exactTitle: true,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    article: { publishedTime: post.date, modifiedTime: post.updated },
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const headings = getSectionHeadings(post.body);
  const features = post.relatedFeatures.flatMap((featureSlug) => {
    const feature = getFeatureBySlug(featureSlug);
    return feature ? [feature] : [];
  });
  const otherGuides = getAllBlogPosts()
    .filter((other) => other.slug !== post.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      <BlogArticleStructuredData post={post} />
      <BreadcrumbStructuredData
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Header />

      <article className="pt-28 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <Link href="/blog" className="text-sm text-[#00823b] font-semibold hover:underline">
            ← All guides
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2e] mt-4 mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-600 mb-8">
            <time dateTime={post.updated ?? post.date}>
              {post.updated ? "Updated " : ""}
              {formatBlogDate(post.updated ?? post.date)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>{post.author}</span>
          </div>

          {headings.length > 2 ? (
            <nav
              aria-label="On this page"
              className="mb-10 rounded-xl border border-gray-200 bg-[#f8fafc] p-5"
            >
              <p className="font-semibold text-[#0d1b2e] mb-3">On this page</p>
              <ul className="space-y-2 text-sm">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="text-[#00662e] hover:underline">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <MarkdownBody>{post.body}</MarkdownBody>

          {features.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-xl font-bold text-[#0d1b2e] mb-4">Related features</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <Link
                    key={feature.slug}
                    href={`/features/${feature.slug}`}
                    className="block rounded-xl border border-gray-200 p-4 hover:border-[#00823b]/40 hover:shadow-sm transition-all"
                  >
                    <h3 className="font-bold text-[#0d1b2e] mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.businessPurpose}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-12 p-6 rounded-xl bg-[#f8fafc] border border-gray-200">
            <h2 className="text-xl font-bold text-[#0d1b2e] mb-2">
              See this working in techHind Solar CRM
            </h2>
            <p className="text-gray-600 mb-4">
              Open the live demo, or book a call and we will walk through your own process. The
              trial is free for 14 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/#contact"
                data-cta="blog-book-demo"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold"
              >
                Book a Demo
              </Link>
              <a
                href={siteData.navigation.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-[#1b365d] text-[#1b365d] rounded-xl font-semibold"
              >
                Try Live Demo
              </a>
              <Link
                href="/solar-crm"
                className="inline-flex items-center justify-center px-6 py-3 text-[#00662e] font-semibold hover:underline"
              >
                Solar CRM overview
              </Link>
            </div>
          </section>

          {otherGuides.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-xl font-bold text-[#0d1b2e] mb-4">More guides</h2>
              <ul className="space-y-3">
                {otherGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/blog/${guide.slug}`}
                      className="text-[#00662e] font-semibold hover:underline"
                    >
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>

      <Footer />
    </main>
  );
}
