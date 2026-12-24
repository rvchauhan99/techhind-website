import { Check } from "lucide-react";
import { siteData } from "../data/siteData";

export default function WhyTechHind() {
  const { whyTechHind } = siteData;
  const [before, after] = whyTechHind.title.split("vs.");

  return (
    <section className="py-14 sm:py-24 bg-gradient-to-b from-white via-slate-50/60 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6">
            {before}
            <span className="gradient-text">vs.</span>
            {after}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {whyTechHind.subtitle}
          </p>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl border border-gray-200 shadow-soft bg-white">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-[#1b365d] text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">What you need</th>
                <th scope="col" className="px-5 py-4 font-semibold">techHind</th>
                <th scope="col" className="px-5 py-4 font-semibold">Generic CRM</th>
              </tr>
            </thead>
            <tbody>
              {whyTechHind.features.map((row) => (
                <tr key={row.capability} className="border-t border-gray-100 even:bg-slate-50/60">
                  <th scope="row" className="px-5 py-4 font-medium text-slate-700">
                    {row.capability}
                  </th>
                  <td className="px-5 py-4 text-[#00662e] font-semibold">
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                      {row.techHind ?? "Included"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-600">{row.generic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-5xl mx-auto mt-4 text-sm text-gray-600">
          Generic CRMs differ, and many can be extended with add-ons. Ask each vendor to show these
          steps in a demo.
        </p>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            data-cta="comparison-book-demo"
            className="inline-block px-10 py-4 bg-[#00823b] hover:bg-[#00662e] text-white rounded-2xl transition-colors font-bold text-lg"
          >
            Compare It on Your Own Process
          </a>
        </div>
      </div>
    </section>
  );
}
