import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import PhoneScreens from "./PhoneScreens";
import { getFeatureBySlug, type PlatformFeature } from "../data/platformFeatures";
import { siteData } from "../data/siteData";
import { getBlogPostBySlug } from "../lib/blog";
import { getPublicPngSize } from "../lib/imageSize";

type FeaturePageLayoutProps = {
  feature: PlatformFeature;
};

export default function FeaturePageLayout({ feature }: FeaturePageLayoutProps) {
  const demoUrl = siteData.navigation.demoUrl;
  const guide = feature.guideSlug ? getBlogPostBySlug(feature.guideSlug) : null;

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="pt-28 pb-16 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-[#00662e] mb-3">
              techHind Solar CRM
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0d1b2e] mb-6">
              {feature.headline}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">{feature.summary}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#contact"
                data-cta="feature-book-demo"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold transition-colors"
              >
                Book a Demo
              </Link>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-[#1b365d] text-[#1b365d] hover:bg-[#1b365d]/5 rounded-xl font-semibold transition-colors"
              >
                Try Live Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {feature.screenshots.map((shot, index) => (
        <section key={shot.src} className="pb-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Image
              src={shot.src}
              alt={shot.alt}
              {...getPublicPngSize(shot.src)}
              sizes="(max-width: 1056px) 100vw, 1024px"
              priority={index === 0}
              className="w-full max-w-5xl h-auto mx-auto rounded-2xl border border-gray-200 shadow-lg"
            />
          </div>
        </section>
      ))}
      <p className="px-4 text-center text-sm text-gray-600">
        Screens of the current version, with sample data.
      </p>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-[#0d1b2e] mb-4">Business Purpose</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">{feature.businessPurpose}</p>

          <h2 className="text-3xl font-bold text-[#0d1b2e] mb-6">What You Can Do</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
            {feature.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-gray-600">
                <span className="text-[#00823b] font-bold mt-0.5">✓</span>
                {cap}
              </li>
            ))}
          </ul>

          <h2 className="text-3xl font-bold text-[#0d1b2e] mb-6">How It Works</h2>
          <ol className="space-y-4 mb-12">
            {feature.howItWorks.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00823b] text-white flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-gray-600 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>

          {feature.note ? (
            <p className="mb-12 rounded-xl border-l-4 border-[#00823b] bg-[#f8fafc] p-5 leading-relaxed text-gray-700">
              {feature.note}
            </p>
          ) : null}

          {feature.phoneScreens ? (
            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0d1b2e] mb-8">On the Phone</h2>
              <PhoneScreens screens={feature.phoneScreens} />
            </div>
          ) : null}

          {feature.faqs ? (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#0d1b2e] mb-6">Common Questions</h2>
              <dl className="space-y-6">
                {feature.faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt className="font-bold text-[#0d1b2e] mb-1">{faq.question}</dt>
                    <dd className="leading-relaxed text-gray-600">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {guide ? (
            <Link
              href={`/blog/${guide.slug}`}
              className="block mb-12 rounded-xl border border-gray-200 bg-[#f8fafc] p-5 hover:border-[#00823b]/40 transition-colors"
            >
              <p className="text-sm text-gray-600 mb-1">Free guide</p>
              <p className="font-bold text-[#00662e]">{guide.title}</p>
            </Link>
          ) : null}

          {feature.tool ? (
            <Link
              href={feature.tool.href}
              className="block mb-12 rounded-xl border border-gray-200 bg-[#f8fafc] p-5 hover:border-[#00823b]/40 transition-colors"
            >
              <p className="text-sm text-gray-600 mb-1">Free tool</p>
              <p className="font-bold text-[#00662e]">{feature.tool.title}</p>
            </Link>
          ) : null}

          {feature.relatedSlugs.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-[#0d1b2e] mb-4">Related Features</h2>
              <div className="flex flex-wrap gap-3 mb-12">
                {feature.relatedSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/features/${slug}`}
                    className="px-4 py-2 rounded-full border border-[#1b365d]/20 bg-[#1b365d]/5 text-[#1b365d] text-sm font-semibold hover:bg-[#00823b]/10 hover:border-[#00823b]/30 transition-colors"
                  >
                    {getFeatureBySlug(slug)?.title}
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="rounded-2xl bg-[#0b1c33] p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to see it in action?</h2>
            <p className="text-gray-300 mb-6">
              Start a 14-day free trial or explore our live demo environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="px-8 py-3 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold transition-colors"
              >
                View Pricing
              </Link>
              <Link
                href="/features"
                className="px-8 py-3 border border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                All Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
