import Image from "next/image";
import type { Customer } from "../lib/proofRules";

/** Customer names and logos. Hidden until content/proof/customers.json has a published entry. */
export default function SocialProof({ customers }: { customers: Customer[] }) {
  if (customers.length === 0) return null;

  return (
    <section className="py-14 bg-white border-b border-gray-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-base font-semibold text-gray-600 mb-8">
          Solar companies that use techHind
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {customers.map((customer) => (
            <li
              key={customer.id}
              className="flex items-center justify-center h-20 min-w-[160px] px-6 rounded-2xl border border-gray-200 bg-white"
            >
              {customer.logo ? (
                <Image
                  src={customer.logo}
                  alt={customer.company}
                  width={160}
                  height={56}
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <span className="font-semibold text-slate-700">{customer.company}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
