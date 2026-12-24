import Image from "next/image";
import Link from "next/link";
import { platformShowcase } from "../data/platformHandbook";

export default function PlatformShowcase() {
  return (
    <section className="py-14 sm:py-24 bg-gradient-to-b from-slate-50 to-white border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1b365d]/8 border border-[#1b365d]/15 text-[#1b365d] text-sm font-semibold mb-4">
            Platform in Action
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0d1b2e] mb-5">
            See the <span className="gradient-text">Solar Management System</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Screens of the current version. The company, customers and prices are sample data.
          </p>
        </div>

        {/* On phones the screens scroll sideways, so the page stays short. */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {platformShowcase.map((item) => (
            <div
              key={item.src}
              className="group w-[85%] shrink-0 snap-center sm:w-auto rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-xl hover:border-[#00823b]/20 transition-all duration-300"
            >
              <div className="relative aspect-[3/2] bg-slate-50 overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain object-top group-hover:scale-[1.02] transition-transform duration-300"
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#0d1b2e] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold transition-all duration-200 shadow-lg shadow-[#00823b]/20"
          >
            Explore All Features
          </Link>
        </div>
      </div>
    </section>
  );
}
