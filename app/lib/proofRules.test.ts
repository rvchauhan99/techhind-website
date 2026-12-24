import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findCustomerProblems, findMetricProblems, type Customer, type Metric } from "./proofRules.ts";

const today = "2026-12-24";
const rules = { today, logoExists: (src: string) => src === "/customers/sun.png" };
const customer: Customer = {
  id: "sun-power",
  published: true,
  company: "Sun Power",
  city: "Rajkot",
  logo: "/customers/sun.png",
  permissionDate: "2026-12-01",
};
const metric: Metric = { published: true, label: "Projects", value: 120, asOf: "2026-12-01", source: "Live system" };

describe("findCustomerProblems", () => {
  it("accepts a complete customer and ignores unpublished ones", () => {
    assert.deepEqual(findCustomerProblems([customer, { ...customer, published: false, company: "" }], rules), []);
  });

  it("blocks a customer without permission, logo file or a name for the quote", () => {
    const problems = findCustomerProblems(
      [{ ...customer, permissionDate: undefined, logo: "/customers/no.png", quote: "Good" }],
      rules,
    );
    assert.equal(problems.length, 3);
  });

  it("blocks a future or impossible date", () => {
    assert.equal(findCustomerProblems([{ ...customer, permissionDate: "2027-01-01" }], rules).length, 1);
    assert.equal(findCustomerProblems([{ ...customer, permissionDate: "2026-02-31" }], rules).length, 1);
  });
});

describe("findMetricProblems", () => {
  it("needs a value, a date and a source", () => {
    assert.deepEqual(findMetricProblems([metric], today), []);
    assert.equal(findMetricProblems([{ ...metric, value: 0, asOf: "", source: "" }], today).length, 3);
  });
});
