import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import MarkdownBody from "../../components/MarkdownBody";
import BreadcrumbStructuredData from "../../components/structured-data/BreadcrumbStructuredData";
import { buildPageMetadata } from "../../config/metadata";
import { formatBlogDate } from "../../lib/blog";
import { getCaseStudies } from "../../lib/proof";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const story = getCaseStudies().find((entry) => entry.slug === slug);
  if (!story) return {};
  return buildPageMetadata({
    title: story.title,
    description: story.description,
    path: `/customers/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const story = getCaseStudies().find((entry) => entry.slug === slug);
  if (!story) notFound();
  const { customer } = story;

  return (
    <main className="min-h-screen bg-white">
      <BreadcrumbStructuredData items={[{ name: story.title, path: `/customers/${slug}` }]} />
      <Header />
      <article className="pt-28 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-[#00662e] mb-3">Customer story</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2e] mb-4 leading-tight">
            {story.title}
          </h1>
          <p className="text-sm text-gray-600 mb-10">
            {customer.company}, {[customer.city, customer.state].filter(Boolean).join(", ")} ·{" "}
            {formatBlogDate(story.date)}
          </p>
          <MarkdownBody>{story.body}</MarkdownBody>
          <Link
            href="/#contact"
            data-cta="story-book-demo"
            className="mt-8 inline-flex items-center justify-center px-6 py-3 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold"
          >
            Book a Demo
          </Link>
        </div>
      </article>
      <Footer />
    </main>
  );
}
