/** GST on a rooftop solar contract, and the PM Surya Ghar subsidy. No network or browser access. */

/** The split and rates in entry 437, Schedule I of the September 2025 rate notification. */
export const DEFAULT_RATES = { goodsShare: 70, goodsRate: 5, serviceRate: 18 } as const;

export type GstInput = {
  price: number;
  priceIncludesGst: boolean;
  /** The site is in another state, so IGST applies in place of CGST and SGST. */
  otherState: boolean;
  goodsShare: number;
  goodsRate: number;
  serviceRate: number;
};

export type GstLine = { taxable: number; rate: number; gst: number };

export type GstResult = {
  goods: GstLine;
  service: GstLine;
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  gst: number;
  /** A few paise, only when the price already includes GST. */
  roundOff: number;
  total: number;
  effectiveRate: number;
};

// "+ 0" turns minus zero into zero.
const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100 + 0;

const between = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

/** Reads what people type: "1,80,000", "₹ 1.8" or an empty field. */
export function parseAmount(text: string): number {
  const value = Number.parseFloat(text.replace(/[^\d.]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

export function calculateGst(input: GstInput): GstResult {
  const price = round2(between(input.price, 0, 1e11));
  const goodsShare = between(input.goodsShare, 0, 100);
  const goodsRate = between(input.goodsRate, 0, 100);
  const serviceRate = between(input.serviceRate, 0, 100);
  const effectiveRate = (goodsShare * goodsRate + (100 - goodsShare) * serviceRate) / 100;

  const taxable = input.priceIncludesGst ? round2(price / (1 + effectiveRate / 100)) : price;
  const goodsTaxable = round2((taxable * goodsShare) / 100);
  const serviceTaxable = round2(taxable - goodsTaxable);

  // CGST and SGST are equal on an invoice, so each half is rounded by itself.
  const taxOn = (amount: number, rate: number) =>
    input.otherState ? round2((amount * rate) / 100) : round2(2 * round2((amount * rate) / 200));
  const goodsGst = taxOn(goodsTaxable, goodsRate);
  const serviceGst = taxOn(serviceTaxable, serviceRate);
  const gst = round2(goodsGst + serviceGst);
  const half = input.otherState ? 0 : round2(gst / 2);

  const total = input.priceIncludesGst ? price : round2(taxable + gst);
  return {
    goods: { taxable: goodsTaxable, rate: goodsRate, gst: goodsGst },
    service: { taxable: serviceTaxable, rate: serviceRate, gst: serviceGst },
    taxable,
    cgst: half,
    sgst: half,
    igst: input.otherState ? gst : 0,
    gst,
    roundOff: round2(total - taxable - gst),
    total,
    effectiveRate: round2(effectiveRate),
  };
}

/** PM Surya Ghar for a home: ₹30,000 per kW up to 2 kW, ₹18,000 for the third kW, then no more. */
export function getHomeSubsidy(systemKw: number): number {
  const kw = between(systemKw, 0, 3);
  return Math.round(Math.min(kw, 2) * 30000 + Math.max(0, kw - 2) * 18000);
}

/** ₹1,96,020 or ₹1,65,289.26. Paise are shown only when there are any. */
export function formatRupees(value: number): string {
  const hasPaise = !Number.isInteger(round2(value));
  const amount = Math.abs(value).toLocaleString("en-IN", {
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `${value < 0 ? "−" : ""}₹${amount}`;
}

export type Summary = { result: GstResult; systemKw: number; subsidy: number; company?: string; customer?: string };

/** The text for "Copy" and "WhatsApp". */
export function describeResult({ result, systemKw, subsidy, company, customer }: Summary): string {
  const percent = (part: number) => (result.taxable > 0 ? Math.round((part / result.taxable) * 1000) / 10 : 0);
  return [
    company ? `*${company}*` : null,
    customer ? `For: ${customer}` : null,
    systemKw > 0 ? `Rooftop solar system: ${systemKw} kW` : "Rooftop solar system",
    "",
    `Price before GST: ${formatRupees(result.taxable)}`,
    `GST on goods (${percent(result.goods.taxable)}% of price at ${result.goods.rate}%): ${formatRupees(result.goods.gst)}`,
    `GST on services (${percent(result.service.taxable)}% of price at ${result.service.rate}%): ${formatRupees(result.service.gst)}`,
    result.roundOff ? `Round off: ${formatRupees(result.roundOff)}` : null,
    `*Total payable: ${formatRupees(result.total)}*`,
    ...(subsidy > 0
      ? [
          "",
          `PM Surya Ghar subsidy, paid later to the customer's bank account: ${formatRupees(subsidy)}`,
          `Cost after subsidy: ${formatRupees(result.total - subsidy)}`,
        ]
      : []),
    "",
    "Estimate. The final tax follows the invoice.",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
