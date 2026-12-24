import Link from "next/link";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import BreadcrumbStructuredData from "../../components/structured-data/BreadcrumbStructuredData";
import JsonLd from "../../components/structured-data/JsonLd";
import { buildPageMetadata } from "../../config/metadata";
import { SITE_URL } from "../../config/siteUrl";
import { DEFAULT_RATES, calculateGst, formatRupees, getHomeSubsidy } from "../../lib/solarGst";
import Calculator from "./Calculator";

const path = "/tools/solar-gst-calculator";
const description =
  "Free solar GST calculator for India: the 70:30 split of goods and services, CGST, SGST or IGST, and the PM Surya Ghar subsidy. With an Excel quotation format.";

export const metadata = buildPageMetadata({
  title: "Solar GST Calculator India: 70:30 Split and Subsidy",
  description,
  path,
  exactTitle: true,
  keywords: [
    "solar GST calculator",
    "GST on solar installation",
    "solar 70 30 GST calculation",
    "solar quotation format in Excel",
  ],
});

const notificationUrl =
  "https://www.mahagst.gov.in/public/uploads/mvatservices/1760688140Notification%20No.%209_2025-State%20Tax%20(Rate).pdf";
const container = "container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8";
const heading = "text-3xl font-bold text-[#0d1b2e] mb-4";
const paragraph = "text-lg text-gray-700 leading-relaxed mb-4";
const link = "font-semibold text-[#00662e] underline underline-offset-2";

const example = calculateGst({ ...DEFAULT_RATES, price: 180000, priceIncludesGst: false, otherState: false });
const exampleSubsidy = getHomeSubsidy(3);

const exampleRows = [
  ["Price before GST", example.taxable],
  [`Goods: 70% of the price, GST at 5% on ${formatRupees(example.goods.taxable)}`, example.goods.gst],
  [`Services: 30% of the price, GST at 18% on ${formatRupees(example.service.taxable)}`, example.service.gst],
  ["Total payable", example.total],
  ["PM Surya Ghar subsidy for 3 kW, paid later to the customer", -exampleSubsidy],
  ["Cost after subsidy", example.total - exampleSubsidy],
] as const;

const questions = [
  {
    question: "Is GST on a solar installation 5% or 8.9%?",
    answer:
      "Both numbers are used, for different things. Solar panels and solar systems are taxed at 5% as goods. When one company supplies the goods and installs them, 70% of the price is taxed at 5% and 30% at 18%. Together that is 8.9% of the price before GST.",
  },
  {
    question: "My price already includes GST. How do I find the price before tax?",
    answer:
      "Divide the price by 1.089. For example, ₹1,96,020 with GST is ₹1,80,000 before GST. Choose \"With GST\" in the calculator and it does this for you.",
  },
  {
    question: "When do I use IGST?",
    answer:
      "When the site is in another state than your GST registration, the quotation shows IGST in place of CGST and SGST. The total tax is the same.",
  },
  {
    question: "Does the subsidy reduce the GST?",
    answer:
      "No. The customer pays you the full price with GST. The government sends the PM Surya Ghar subsidy to the customer's bank account after commissioning, so show it on a separate line.",
  },
  {
    question: "I sell panels without installation. Is the split the same?",
    answer:
      "The split is for goods supplied together with installation. If you only sell material, each item has its own rate. Structures, batteries and cables can have a different rate than panels, so check them with your CA.",
  },
  {
    question: "Do you save what I type?",
    answer:
      "No. The calculation runs in your browser. We count that the calculator was used, but we do not receive the amounts or the names.",
  },
];

export default function SolarGstCalculatorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Solar GST calculator",
          url: `${SITE_URL}${path}`,
          description,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: "techHind", url: SITE_URL },
        }}
      />
      <BreadcrumbStructuredData items={[{ name: "Solar GST calculator", path }]} />
      <main className="min-h-screen bg-white">
        <div className="print:hidden">
          <Header />
        </div>

        <section className="bg-gradient-to-b from-[#f8fafc] to-white pb-12 pt-28 print:bg-none print:p-0">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-3xl print:hidden">
              <p className="mb-3 text-sm font-semibold text-[#00662e]">Free tool for solar companies in India</p>
              <h1 className="mb-4 text-4xl font-extrabold text-[#0d1b2e] sm:text-5xl">Solar GST calculator</h1>
              <p className="text-xl leading-relaxed text-gray-600">
                Type the system size and the price. You get the 70:30 split, the GST, the total and the
                customer&apos;s cost after the PM Surya Ghar subsidy, ready to print or send.
              </p>
            </div>
            <Calculator />
          </div>
        </section>

        <div className="print:hidden">
          <section className="border-t border-gray-100 py-12">
            <div className={container}>
              <h2 className={heading}>How GST on a solar installation is calculated</h2>
              <p className={paragraph}>
                A rooftop solar order is goods and work in one price. The government gives a fixed split for this: when the
                same supplier sells the solar system and installs it, <strong>70% of the price counts as goods and 30% as services</strong>.
                Goods are taxed at 5% and the installation work at 18%.
              </p>
              <p className={paragraph}>
                70% × 5% is 3.5%. 30% × 18% is 5.4%. Together, the GST is <strong>8.9% of the price before tax</strong>.
              </p>
              <h3 className="mb-3 mt-8 text-xl font-bold text-[#0d1b2e]">Example: 3 kW home system at ₹1,80,000 before GST</h3>
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-gray-700">
                  <thead className="bg-[#f8fafc] text-[#0d1b2e]">
                    <tr>
                      <th className="px-4 py-3">Example line</th>
                      <th className="px-4 py-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exampleRows.map(([name, amount]) => (
                      <tr key={name} className="border-t border-gray-200">
                        <td className="px-4 py-3">{name}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-semibold">{formatRupees(amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="border-t border-gray-100 py-12">
            <div className={container}>
              <h2 className={heading}>Free solar quotation format in Excel</h2>
              <p className={paragraph}>
                The Excel file has the same calculation in a one-page quotation: customer, equipment with make and
                warranty, GST lines, subsidy, payment terms and signature. Change the yellow cells and the totals change
                on their own. It holds sample data, so replace it before you send it.
              </p>
              <a
                href="/downloads/solar-quotation-format-gst.xlsx"
                download
                data-cta="gst-page-excel"
                className="inline-flex items-center justify-center rounded-xl bg-[#00823b] px-7 py-3 font-bold text-white transition-colors hover:bg-[#00662e]"
              >
                Download the Excel format
              </a>
              <p className="mt-4 text-gray-600">
                Our guide explains{" "}
                <Link href="/blog/solar-quotation-software-india" className={link}>
                  what to write in each section of a solar quotation
                </Link>
                .
              </p>
            </div>
          </section>

          <section className="border-t border-gray-100 py-12">
            <div className={container}>
              <h2 className={heading}>Common questions</h2>
              <dl className="space-y-6">
                {questions.map(({ question, answer }) => (
                  <div key={question}>
                    <dt className="mb-1 text-lg font-bold text-[#0d1b2e]">{question}</dt>
                    <dd className="leading-relaxed text-gray-700">{answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="border-t border-gray-100 py-12">
            <div className={container}>
              <h2 className={heading}>Sources</h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  70:30 split: <a href={notificationUrl} className={link}>GST rate notification 9/2025</a>, Schedule I, entry
                  437, published by the Maharashtra GST department (17 September 2025)
                </li>
                <li>
                  5% on solar goods from 22 September 2025:{" "}
                  <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163560" className={link}>
                    official GST questions and answers
                  </a>
                </li>
                <li>
                  Subsidy for homes:{" "}
                  <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2010757" className={link}>
                    PM Surya Ghar announcement
                  </a>
                  . Amounts can change and can differ by state, so check the{" "}
                  <a href="https://pmsuryaghar.gov.in" className={link}>
                    official portal
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-gray-600">
                We checked the rates on 24 December 2026. This page is general information, not tax advice.
              </p>
            </div>
          </section>

          <section className="bg-[#0b1c33] py-14 text-white">
            <div className={container}>
              <h2 className="mb-3 text-3xl font-bold">Quotations with GST, from your phone</h2>
              <p className="mb-6 text-lg leading-relaxed text-gray-200">
                In techHind the customer, system and price are filled in from the inquiry. The PDF shows GST and subsidy
                in separate lines, with your logo, and an accepted quotation becomes the order.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#contact"
                  data-cta="gst-calculator-book-demo"
                  className="inline-flex items-center justify-center rounded-xl bg-[#00823b] px-7 py-3 font-bold text-white transition-colors hover:bg-[#00662e]"
                >
                  Book a Demo
                </Link>
                <Link
                  href="/features/solar-quotation-software"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  See solar quotations in techHind
                </Link>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </main>
    </>
  );
}
