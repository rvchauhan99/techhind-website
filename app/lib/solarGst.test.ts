import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEFAULT_RATES, calculateGst, describeResult, formatRupees, getHomeSubsidy, parseAmount } from "./solarGst.ts";

const input = { ...DEFAULT_RATES, price: 180000, priceIncludesGst: false, otherState: false };
const paise = (value: number) => Math.round(value * 100);

describe("calculateGst", () => {
  it("gives the example of the Supreme Court: 890 on 10,000", () => {
    const result = calculateGst({ ...input, price: 10000 });
    assert.equal(result.goods.gst, 350);
    assert.equal(result.service.gst, 540);
    assert.equal(result.gst, 890);
    assert.equal(result.effectiveRate, 8.9);
  });

  it("splits a price before GST and adds the tax", () => {
    const result = calculateGst(input);
    assert.deepEqual(result.goods, { taxable: 126000, rate: 5, gst: 6300 });
    assert.deepEqual(result.service, { taxable: 54000, rate: 18, gst: 9720 });
    assert.equal(result.cgst, 8010);
    assert.equal(result.sgst, 8010);
    assert.equal(result.igst, 0);
    assert.equal(result.total, 196020);
    assert.equal(result.roundOff, 0);
  });

  it("finds the price before GST again from the total", () => {
    const result = calculateGst({ ...input, price: 196020, priceIncludesGst: true });
    assert.equal(result.taxable, 180000);
    assert.equal(result.gst, 16020);
    assert.equal(result.total, 196020);
  });

  it("uses IGST for another state, with the same total", () => {
    const result = calculateGst({ ...input, otherState: true });
    assert.equal(result.igst, 16020);
    assert.equal(result.cgst + result.sgst, 0);
    assert.equal(result.total, calculateGst(input).total);
  });

  it("always adds up, and keeps a price with GST as it was typed", () => {
    for (const price of [0, 0.01, 1, 99.99, 12345.67, 200000, 333333.33, 1e7 + 0.07, 987654321.09]) {
      for (const priceIncludesGst of [true, false]) {
        for (const otherState of [true, false]) {
          for (const goodsShare of [0, 33.3, 70, 100]) {
            const r = calculateGst({ ...input, price, priceIncludesGst, otherState, goodsShare });
            assert.equal(paise(r.taxable) + paise(r.gst) + paise(r.roundOff), paise(r.total));
            assert.equal(paise(r.goods.taxable) + paise(r.service.taxable), paise(r.taxable));
            assert.equal(paise(r.cgst) + paise(r.sgst) + paise(r.igst), paise(r.gst));
            assert.ok(Math.abs(r.roundOff) <= 0.03, `round off ${r.roundOff} for ${price}`);
            if (priceIncludesGst) assert.equal(r.total, price);
            else assert.equal(r.roundOff, 0);
          }
        }
      }
    }
  });

  it("survives empty and wrong values", () => {
    const result = calculateGst({ ...input, price: Number.NaN, goodsShare: 170, serviceRate: -4 });
    assert.equal(result.total, 0);
    assert.equal(result.goods.rate, 5);
    assert.equal(result.service.rate, 0);
    assert.equal(calculateGst({ ...input, price: Infinity }).total, 0);
  });
});

describe("getHomeSubsidy", () => {
  it("matches the official amounts and stops at 3 kW", () => {
    assert.deepEqual([0, 1, 2, 2.5, 3, 5, 10].map(getHomeSubsidy), [0, 30000, 60000, 69000, 78000, 78000, 78000]);
  });
});

describe("text helpers", () => {
  it("reads Indian amounts", () => {
    assert.deepEqual(["1,80,000", "₹ 1,80,000.50", "", "abc", "3.24 kW"].map(parseAmount), [180000, 180000.5, 0, 0, 3.24]);
  });

  it("writes Indian amounts", () => {
    assert.deepEqual([196020, 165289.26, 12345678, -0.01].map(formatRupees), ["₹1,96,020", "₹1,65,289.26", "₹1,23,45,678", "−₹0.01"]);
  });

  it("writes a message without empty names or a missing subsidy", () => {
    const text = describeResult({ result: calculateGst(input), systemKw: 3, subsidy: 78000, company: "Sun Power" });
    assert.match(text, /^\*Sun Power\*\nRooftop solar system: 3 kW\n/);
    assert.match(text, /GST on goods \(70% of price at 5%\): ₹6,300/);
    assert.match(text, /Cost after subsidy: ₹1,18,020/);
    assert.doesNotMatch(text, /For:|null|undefined/);
    assert.doesNotMatch(describeResult({ result: calculateGst(input), systemKw: 0, subsidy: 0 }), /subsidy|0 kW/);
  });
});
