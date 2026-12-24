import Link from "next/link";
import { Target, Lightbulb, Users, Award } from "lucide-react";
import { siteData } from "../data/siteData";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To help solar EPC companies in India finish more projects with fewer phone calls, spreadsheets and surprises.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We release improvements regularly, based on what solar teams ask us for.",
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description:
      "You talk to the people who build the product. We help with setup, data import and training.",
  },
  {
    icon: Award,
    title: "Industry Expertise",
    description:
      "The product follows the real steps of an Indian solar project, including DISCOM files, net metering and subsidy.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-24 bg-gradient-to-b from-[#f8fafc] via-white to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,130,59,0.05),transparent_70%)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark-900 mb-6">
              {siteData.about.title.split(siteData.company.name)[0]}
              <span className="gradient-text">{siteData.company.name}</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {siteData.about.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group p-8 glass rounded-2xl border border-gray-200/50 hover:border-[#00823b]/30 hover:shadow-glow transition-all duration-500 bg-white/80 backdrop-blur-sm transform hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00823b] to-[#1b365d] rounded-2xl flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark-900 mb-3 group-hover:text-[#00823b] transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="glass rounded-3xl p-10 shadow-soft border border-gray-200/50 bg-white/90 backdrop-blur-sm">
            <h3 className="text-3xl font-bold text-dark-900 mb-6">
              About <span className="gradient-text">{siteData.company.name}</span>
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
              techHind is a{" "}
              <Link href="/solar-crm" className="text-[#00662e] underline underline-offset-2">
                solar CRM for EPC companies in India
              </Link>
              . It manages leads, quotations, projects and commissioning on the web, with a mobile
              app for site engineers.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {siteData.company.description}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              {siteData.company.additionalInfo}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

