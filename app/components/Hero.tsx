import Image from "next/image";
import { ArrowRight, CheckCircle2, Play, Sparkles, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { siteData } from "../data/siteData";

const valueColor: Record<string, string> = {
  amber: "text-amber-300",
  blue: "text-blue-200",
  teal: "text-teal-200",
  green: "text-[#4ade80]",
};

const highlightColor: Record<string, string> = {
  amber: "bg-amber-500/10 border-amber-500/30 text-amber-300",
  blue: "bg-blue-500/10 border-blue-500/30 text-blue-200",
  green: "bg-[#00823b]/20 border-[#00823b]/40 text-[#4ade80]",
};

const barColor: Record<string, string> = {
  warning: "bg-amber-400",
  info: "bg-blue-400",
  success: "bg-[#22c55e]",
};

export default function Hero() {
  const { hero, navigation } = siteData;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[68px] bg-[#0b1c33]">
      <Image src="/hero-bg.png" alt="" fill priority sizes="100vw" quality={60} className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00823b]/20 border border-[#00823b]/40 text-sm font-semibold text-[#4ade80]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {hero.banner}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.1] text-white">
              {hero.headline.prefix}{" "}
              <span className="text-[#00e676]">{hero.headline.highlight}</span> {hero.headline.suffix}
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-lg">
              {hero.subheadline}
            </p>

            <ul className="flex flex-wrap gap-2">
              {hero.featureHighlights.map((label) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white"
                >
                  <CheckCircle2 className="h-3 w-3 text-[#00e676]" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                data-cta="hero-book-demo"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#00823b] hover:bg-[#00662e] text-white rounded-xl font-bold text-base transition-colors shadow-lg"
              >
                {hero.ctaButtons.primary}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <a
                href={navigation.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-xl font-semibold text-base transition-colors"
              >
                <Play className="h-4 w-4 text-[#00e676]" aria-hidden="true" />
                {hero.ctaButtons.secondary}
              </a>
            </div>

            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
              {hero.trustIndicators.map((label) => (
                <li key={label} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#00e676]" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-[#0b1c33]/80 border border-white/20 shadow-2xl p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="flex items-center gap-2 text-sm font-bold text-white">
                <Zap className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                Operations Snapshot
              </p>
              <span className="text-xs font-semibold text-white bg-white/15 px-2.5 py-1 rounded-full">
                Sample data
              </span>
            </div>

            <dl className="grid grid-cols-2 md:grid-cols-3 gap-2.5 mb-4">
              {hero.kpis.map((kpi) => {
                const TrendIcon = kpi.trend === "down" ? TrendingDown : TrendingUp;
                return (
                  <div key={kpi.label} className="bg-white/[0.06] border border-white/10 rounded-xl p-3">
                    <dt className="flex items-center justify-between text-[11px] text-white/80 font-medium leading-tight mb-1">
                      {kpi.label}
                      <TrendIcon className="h-3 w-3 shrink-0 text-white/60" aria-hidden="true" />
                    </dt>
                    <dd>
                      <span className={`block text-xl font-bold leading-none ${valueColor[kpi.status]}`}>
                        {kpi.value}
                      </span>
                      <span className="block text-[11px] text-white/70 mt-1">{kpi.helper}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>

            <dl className="grid grid-cols-3 gap-2 mb-4">
              {hero.energyHighlights.map((item) => (
                <div key={item.label} className={`border rounded-xl px-2.5 py-2 ${highlightColor[item.tone]}`}>
                  <dt className="text-[11px] font-semibold leading-tight">{item.label}</dt>
                  <dd className="text-sm font-bold mt-0.5">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 space-y-2.5">
              <p className="text-xs font-bold text-white/90">Orders by stage</p>
              {hero.pipelinePreview.map((stage) => (
                <div key={stage.stage}>
                  <div className="flex justify-between text-[11px] text-white/80 mb-1">
                    <span className="font-medium">{stage.stage}</span>
                    <span className="font-bold">{stage.value}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor[stage.tone]}`}
                      style={{ width: `${Math.min(100, stage.value)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
