import Link from "next/link";
import { Quote } from "lucide-react";
import type { Customer } from "../lib/proofRules";

type TestimonialsProps = {
  customers: Customer[];
  /** Customer id to story URL, for customers that have a full story. */
  storyLinks: Record<string, string>;
};

/** Customer quotes. Hidden until a published customer has a quote. */
export default function Testimonials({ customers, storyLinks }: TestimonialsProps) {
  const quoted = customers.filter((customer) => customer.quote);
  if (quoted.length === 0) return null;

  return (
    <section className="py-24 bg-gradient-to-b from-white via-[#f8fafc] to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl sm:text-5xl font-extrabold text-slate-900 mb-14">
          What Our Customers Say
        </h2>
        <ul className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
          {quoted.map((customer) => (
            <li
              key={customer.id}
              className="flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] rounded-2xl p-8 border border-gray-200 bg-white shadow-soft"
            >
              <Quote className="h-8 w-8 text-[#00823b] mb-5" aria-hidden="true" />
              <blockquote className="text-gray-700 leading-relaxed mb-6 flex-grow">
                {customer.quote}
              </blockquote>
              <p className="font-bold text-slate-900">{customer.personName}</p>
              <p className="text-sm text-gray-600">
                {customer.personRole}, {customer.company}, {customer.city}
              </p>
              {customer.installedKw ? (
                <p className="text-sm text-gray-600 mt-1">
                  {customer.installedKw.toLocaleString("en-IN")} kW installed
                </p>
              ) : null}
              {storyLinks[customer.id] ? (
                <Link
                  href={storyLinks[customer.id]}
                  className="mt-4 text-[#00662e] font-semibold hover:underline"
                >
                  Read their story
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
