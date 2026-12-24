import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import type { PillarPage } from "../data/pillarPages";
import { pricingPlans } from "../data/pricingData";
import { siteData } from "../data/siteData";
import { getPublicPngSize } from "../lib/imageSize";

const container = "container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl";
const heading = "text-3xl font-bold text-[#0d1b2e]";
const card = "border border-gray-200 rounded-xl bg-white";
const linkCard = `${card} block p-4 hover:border-[#00823b]/40 hover:shadow-sm transition-all`;
const greenButton =
  "inline-flex items-center justify-center px-7 py-3 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold transition-colors";

export default function PillarPageLayout({ page }: { page: PillarPage }) {
  const demoUrl = siteData.navigation.demoUrl;
  const hasSheets = page.comparisonRows.some((row) => row.sheets);

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="pt-28 pb-12 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className={container}>
          <p className="text-sm font-semibold text-[#00662e] mb-3">{page.eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0d1b2e] mb-6">{page.h1}</h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">{page.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/#contact" data-cta={`${page.slug}-top-book-demo`} className={greenButton}>
              Book a Demo
            </Link>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3 border border-[#1b365d] text-[#1b365d] hover:bg-[#1b365d]/5 rounded-xl font-semibold transition-colors"
            >
              Try Live Demo
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-7 py-3 text-[#00662e] font-semibold hover:underline"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {page.definition ? (
        <section className="py-12 border-t border-gray-100">
          <div className={container}>
            <h2 className={`${heading} mb-4`}>{page.definition.title}</h2>
            {page.definition.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg text-gray-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      <section className="py-12 border-t border-gray-100">
        <div className={container}>
          <h2 className={`${heading} mb-4`}>{page.problemTitle}</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">{page.problemBody}</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 marker:text-[#00823b]">
            {page.problemPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 bg-[#f8fafc]">
        <div className={container}>
          <h2 className={`${heading} mb-8`}>{page.workflowTitle}</h2>
          <ol className="space-y-5">
            {page.workflowSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00823b] text-white flex items-center justify-center font-bold text-sm"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#0d1b2e] mb-1">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.screenshots ? (
        <section className="py-12">
          <div className={container}>
            <h2 className={`${heading} mb-2`}>{page.screenshots.title}</h2>
            <p className="text-gray-600 mb-8">
              Screens of the current version, with sample data.
            </p>
            <div className="space-y-10">
              {page.screenshots.items.map((shot) => (
                <figure key={shot.src}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    {...getPublicPngSize(shot.src)}
                    sizes="(max-width: 896px) 100vw, 832px"
                    className="w-full h-auto rounded-xl border border-gray-200 shadow-sm"
                  />
                  <figcaption className="mt-3 text-gray-600">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.roles ? (
        <section className="py-12 bg-[#f8fafc]">
          <div className={container}>
            <h2 className={`${heading} mb-6`}>{page.roles.title}</h2>
            <dl className="grid sm:grid-cols-2 gap-4">
              {page.roles.items.map((item) => (
                <div key={item.role} className={`${card} p-5`}>
                  <dt className="font-bold text-[#0d1b2e] mb-1">{item.role}</dt>
                  <dd className="text-gray-600">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <section className="py-12">
        <div className={container}>
          <h2 className={`${heading} mb-6`}>{page.modulesTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {page.modules.map((mod) => (
              <Link key={mod.title} href={mod.href} className={linkCard}>
                <h3 className="font-bold text-[#0d1b2e] mb-1">{mod.title}</h3>
                <p className="text-sm text-gray-600">{mod.body}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-600">
            See every module on the{" "}
            <Link href="/features" className="text-[#00662e] font-semibold underline underline-offset-2">
              features page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#f8fafc]">
        <div className={container}>
          <h2 className={`${heading} mb-3`}>{page.comparisonTitle}</h2>
          <p className="text-gray-600 mb-6">{page.comparisonIntro}</p>
          <div className={`${card} overflow-x-auto`}>
            <table className="w-full text-sm text-left">
              <thead className="bg-[#0d1b2e] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">What you need</th>
                  <th scope="col" className="px-4 py-3 font-semibold">techHind</th>
                  <th scope="col" className="px-4 py-3 font-semibold">{page.comparisonLabel}</th>
                  {hasSheets ? (
                    <th scope="col" className="px-4 py-3 font-semibold">Excel and WhatsApp</th>
                  ) : null}
                </tr>
              </thead>
              <tbody>
                {page.comparisonRows.map((row) => (
                  <tr key={row.capability} className="border-t border-gray-100">
                    <th scope="row" className="px-4 py-3 text-gray-800 font-medium">
                      {row.capability}
                    </th>
                    <td className="px-4 py-3 text-[#00662e] font-semibold">{row.techhind}</td>
                    <td className="px-4 py-3 text-gray-600">{row.generic}</td>
                    {hasSheets ? <td className="px-4 py-3 text-gray-600">{row.sheets}</td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {page.showPricing ? (
        <section className="py-12">
          <div className={container}>
            <h2 className={`${heading} mb-3`}>Price</h2>
            <p className="text-gray-600 mb-6">
              One product with up to 200 users. The price depends only on how often you pay. Tax is
              extra. HR and payroll is switched on for your company on request.
            </p>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {pricingPlans.map((plan) => (
                <li key={plan.name} className={`${card} p-4`}>
                  <p className="text-sm text-gray-600 capitalize">{plan.billingCycle}</p>
                  <p className="text-xl font-bold text-[#0d1b2e]">
                    ₹{plan.monthlyPrice.toLocaleString("en-IN")}
                  </p>
                  <p className="text-sm text-gray-600">per month</p>
                </li>
              ))}
            </ul>
            <Link href="/pricing" className="text-[#00662e] font-semibold underline underline-offset-2">
              See what each plan includes
            </Link>
          </div>
        </section>
      ) : null}

      <section className="py-12 border-t border-gray-100">
        <div className={container}>
          <h2 className={`${heading} mb-6`}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <div key={faq.question} className={`${card} p-5`}>
                <h3 className="font-bold text-[#0d1b2e] mb-2">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.guides ? (
        <section className="py-12 bg-[#f8fafc]">
          <div className={container}>
            <h2 className={`${heading} mb-6`}>Guides for your team</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {page.guides.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className={`${linkCard} font-semibold text-[#00662e]`}>
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="py-14 bg-[#0d1b2e] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-3">{page.ctaTitle}</h2>
          <p className="text-white/80 mb-8">{page.ctaBody}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/#contact" data-cta={`${page.slug}-bottom-book-demo`} className={greenButton}>
              Book a Demo
            </Link>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3 bg-white/10 hover:bg-white/15 border border-white/30 rounded-xl font-semibold transition-colors"
            >
              Try Live Demo
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
