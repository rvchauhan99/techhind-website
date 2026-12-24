"use client";

import { Check, Copy, Download, MessageCircle, Printer } from "lucide-react";
import { useRef, useState } from "react";
import { trackEvent } from "../../lib/analytics";
import {
  DEFAULT_RATES,
  calculateGst,
  describeResult,
  formatRupees,
  getHomeSubsidy,
  parseAmount,
} from "../../lib/solarGst";

const label = "block text-sm font-semibold text-[#0d1b2e] mb-1.5";
const field =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-[#0d1b2e] focus:border-[#00823b] focus:outline-none focus:ring-2 focus:ring-[#00823b]/30";
const action =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#1b365d]/30 px-4 py-2.5 text-sm font-semibold text-[#1b365d] hover:bg-[#1b365d]/5 transition-colors";

type ChoiceProps<T extends string> = {
  legend: string;
  name: string;
  value: T;
  options: { value: T; text: string }[];
  onChange: (value: T) => void;
};

function Choice<T extends string>({ legend, name, value, options, onChange }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend className={label}>{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-3 text-center text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-[#00823b]/40 ${
              value === option.value
                ? "border-[#00823b] bg-[#00823b]/10 text-[#00662e]"
                : "border-gray-300 text-gray-700 hover:border-[#00823b]/50"
            }`}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const START = {
  systemKw: "3",
  price: "1,80,000",
  priceType: "before" as "before" | "with",
  site: "same" as "same" | "other",
  subsidy: true,
  goodsShare: String(DEFAULT_RATES.goodsShare),
  goodsRate: String(DEFAULT_RATES.goodsRate),
  serviceRate: String(DEFAULT_RATES.serviceRate),
  company: "",
  customer: "",
};

export default function Calculator() {
  const [form, setForm] = useState(START);
  const [copied, setCopied] = useState(false);
  const counted = useRef(false);

  const update = (change: Partial<typeof START>) => {
    // Counts one use. The amounts and names are never sent.
    if (!counted.current) {
      counted.current = true;
      trackEvent("tool_used", { tool: "solar_gst_calculator" });
    }
    setCopied(false);
    setForm((current) => ({ ...current, ...change }));
  };

  const systemKw = parseAmount(form.systemKw);
  const result = calculateGst({
    price: parseAmount(form.price),
    priceIncludesGst: form.priceType === "with",
    otherState: form.site === "other",
    goodsShare: parseAmount(form.goodsShare),
    goodsRate: parseAmount(form.goodsRate),
    serviceRate: parseAmount(form.serviceRate),
  });
  const subsidy = form.subsidy ? Math.min(getHomeSubsidy(systemKw), result.total) : 0;
  const message = () =>
    describeResult({
      result,
      systemKw,
      subsidy,
      company: form.company.trim(),
      customer: form.customer.trim(),
    });

  const share = (method: string) => trackEvent("tool_share", { tool: "solar_gst_calculator", method });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message());
      setCopied(true);
      share("copy");
    } catch {
      window.prompt("Copy this text:", message());
    }
  };

  const text = (key: "systemKw" | "price" | "goodsShare" | "goodsRate" | "serviceRate" | "company" | "customer") => ({
    id: `gst-${key}`,
    value: form[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => update({ [key]: event.target.value }),
    className: field,
    autoComplete: "off",
  });

  const row = "flex items-baseline justify-between gap-4 py-2.5";

  return (
    <div className="grid gap-6 lg:grid-cols-2 print:block">
      <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-soft sm:p-7 print:hidden">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="gst-systemKw" className={label}>
              System size (kW)
            </label>
            <input {...text("systemKw")} type="text" inputMode="decimal" />
          </div>
          <div>
            <label htmlFor="gst-price" className={label}>
              Price of the full system (₹)
            </label>
            <input {...text("price")} type="text" inputMode="decimal" />
          </div>
        </div>

        <Choice
          legend="This price is"
          name="gst-price-type"
          value={form.priceType}
          onChange={(priceType) => update({ priceType })}
          options={[
            { value: "before", text: "Before GST" },
            { value: "with", text: "With GST" },
          ]}
        />
        <Choice
          legend="The site is in"
          name="gst-site"
          value={form.site}
          onChange={(site) => update({ site })}
          options={[
            { value: "same", text: "My state" },
            { value: "other", text: "Another state" },
          ]}
        />

        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#f8fafc] p-4">
          <input
            type="checkbox"
            checked={form.subsidy}
            onChange={(event) => update({ subsidy: event.target.checked })}
            className="mt-0.5 h-5 w-5 accent-[#00823b]"
          />
          <span className="text-sm text-gray-700">
            <span className="block font-semibold text-[#0d1b2e]">Home with PM Surya Ghar subsidy</span>
            The subsidy is shown on its own line. It does not change the GST.
          </span>
        </label>

        <details className="rounded-xl border border-gray-200 p-4">
          <summary className="cursor-pointer font-semibold text-[#1b365d]">Change the split or the GST rates</summary>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="gst-goodsShare" className={label}>
                Goods share (%)
              </label>
              <input {...text("goodsShare")} type="text" inputMode="decimal" />
            </div>
            <div>
              <label htmlFor="gst-goodsRate" className={label}>
                GST on goods (%)
              </label>
              <input {...text("goodsRate")} type="text" inputMode="decimal" />
            </div>
            <div>
              <label htmlFor="gst-serviceRate" className={label}>
                GST on services (%)
              </label>
              <input {...text("serviceRate")} type="text" inputMode="decimal" />
            </div>
          </div>
        </details>

        <details className="rounded-xl border border-gray-200 p-4">
          <summary className="cursor-pointer font-semibold text-[#1b365d]">Add names for print and WhatsApp</summary>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gst-company" className={label}>
                Your company
              </label>
              <input {...text("company")} type="text" maxLength={80} />
            </div>
            <div>
              <label htmlFor="gst-customer" className={label}>
                Customer
              </label>
              <input {...text("customer")} type="text" maxLength={80} />
            </div>
          </div>
        </details>
      </div>

      <div className="rounded-2xl border border-[#00823b]/30 bg-[#f8fafc] p-5 shadow-soft sm:p-7 print:border-0 print:bg-white print:p-0 print:shadow-none">
        <div className="mb-6 hidden print:block">
          {form.company.trim() ? <p className="text-2xl font-bold">{form.company}</p> : null}
          <p className="text-lg">Price and GST summary</p>
          {form.customer.trim() ? <p>Customer: {form.customer}</p> : null}
          {systemKw > 0 ? <p>Rooftop solar system: {systemKw} kW</p> : null}
        </div>

        <div aria-live="polite">
          <p className="text-sm font-semibold text-gray-600">Total payable, with GST</p>
          <p className="mb-4 text-4xl font-extrabold text-[#0d1b2e]" data-testid="gst-total">
            {formatRupees(result.total)}
          </p>

          <dl className="divide-y divide-gray-200 text-gray-700">
            <div className={row}>
              <dt>Price before GST</dt>
              <dd className="whitespace-nowrap font-semibold text-[#0d1b2e]" data-testid="gst-taxable">
                {formatRupees(result.taxable)}
              </dd>
            </div>
            <div className={row}>
              <dt>
                Goods <span className="text-sm text-gray-600">({formatRupees(result.goods.taxable)} at {result.goods.rate}%)</span>
              </dt>
              <dd className="whitespace-nowrap">{formatRupees(result.goods.gst)}</dd>
            </div>
            <div className={row}>
              <dt>
                Services <span className="text-sm text-gray-600">({formatRupees(result.service.taxable)} at {result.service.rate}%)</span>
              </dt>
              <dd className="whitespace-nowrap">{formatRupees(result.service.gst)}</dd>
            </div>
            <div className={row}>
              <dt>
                Total GST <span className="text-sm text-gray-600">({result.effectiveRate}% of the price before GST)</span>
              </dt>
              <dd className="whitespace-nowrap font-semibold text-[#0d1b2e]" data-testid="gst-tax">
                {formatRupees(result.gst)}
              </dd>
            </div>
            {result.igst > 0 || form.site === "other" ? (
              <div className={`${row} pl-4 text-sm`}>
                <dt>IGST</dt>
                <dd className="whitespace-nowrap">{formatRupees(result.igst)}</dd>
              </div>
            ) : (
              <div className={`${row} pl-4 text-sm`}>
                <dt>CGST + SGST</dt>
                <dd>
                  {formatRupees(result.cgst)} + {formatRupees(result.sgst)}
                </dd>
              </div>
            )}
            {result.roundOff !== 0 ? (
              <div className={`${row} text-sm`}>
                <dt>Round off</dt>
                <dd className="whitespace-nowrap">{formatRupees(result.roundOff)}</dd>
              </div>
            ) : null}
            {form.subsidy ? (
              <>
                <div className={row}>
                  <dt>
                    PM Surya Ghar subsidy
                    <span className="block text-sm text-gray-600">Paid later to the customer&apos;s bank account</span>
                  </dt>
                  <dd className="whitespace-nowrap" data-testid="gst-subsidy">{formatRupees(-subsidy)}</dd>
                </div>
                <div className={row}>
                  <dt className="font-semibold text-[#0d1b2e]">Customer&apos;s cost after subsidy</dt>
                  <dd className="whitespace-nowrap text-xl font-bold text-[#00662e]" data-testid="gst-final">
                    {formatRupees(result.total - subsidy)}
                  </dd>
                </div>
              </>
            ) : null}
          </dl>
          {systemKw > 0 && result.total > 0 ? (
            <p className="mt-3 text-sm text-gray-600">
              {formatRupees(Math.round(result.total / systemKw))} per kW, with GST
            </p>
          ) : null}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 print:hidden">
          <button
            type="button"
            className={action}
            onClick={() => {
              share("whatsapp");
              window.open(`https://wa.me/?text=${encodeURIComponent(message())}`, "_blank", "noopener");
            }}
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
          </button>
          <button type="button" className={action} onClick={copy}>
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            type="button"
            className={action}
            onClick={() => {
              share("print");
              window.print();
            }}
          >
            <Printer className="h-4 w-4" aria-hidden /> Print or PDF
          </button>
          <a
            href="/downloads/solar-quotation-format-gst.xlsx"
            download
            data-cta="gst-calculator-excel"
            className={action}
          >
            <Download className="h-4 w-4" aria-hidden /> Excel format
          </a>
        </div>
        <p className="mt-4 text-sm text-gray-600">
          <span className="print:hidden">
            Estimate only. Confirm the final tax with your CA. What you type stays in your browser.
          </span>
          <span className="hidden print:inline">Estimate. The final tax follows the invoice.</span>
        </p>
      </div>
    </div>
  );
}
