import { formatBlogDate } from "../lib/blog";
import type { Metric } from "../lib/proofRules";

/** Real usage numbers. Hidden until content/proof/metrics.json has a published entry. */
export default function Stats({ metrics }: { metrics: Metric[] }) {
  if (metrics.length === 0) return null;
  const latest = metrics.map((metric) => metric.asOf ?? "").sort().at(-1) ?? "";

  return (
    <section className="py-16 bg-[#0b1c33]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-10">
          techHind in Daily Use
        </h2>
        <dl className="flex flex-wrap justify-center gap-x-16 gap-y-10">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-gray-300 font-medium">{metric.label}</dt>
              <dd className="text-4xl sm:text-5xl font-extrabold text-[#4ade80]">
                {metric.value.toLocaleString("en-IN")}
                {metric.suffix}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm text-gray-300">
          Counted from live customer accounts, {formatBlogDate(latest)}
        </p>
      </div>
    </section>
  );
}
