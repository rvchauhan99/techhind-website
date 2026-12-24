import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getClickEvent } from "./analytics.ts";

const demo = "https://demo.techhind.in/auth/preview";
const nameOf = (href: string | null, cta: string | null = null) => getClickEvent(href, cta, demo)?.name;

describe("getClickEvent", () => {
  it("names each kind of lead click", () => {
    assert.equal(nameOf("tel:+918485949461"), "phone_click");
    assert.equal(nameOf("https://wa.me/918485949461?text=Hi"), "whatsapp_click");
    assert.equal(nameOf("mailto:contact@techhind.in"), "email_click");
    assert.equal(nameOf(demo), "demo_click");
    assert.equal(nameOf("/#contact", "header-book-demo"), "cta_click");
  });

  it("ignores normal links", () => {
    assert.equal(nameOf("/pricing"), undefined);
    assert.equal(nameOf("https://www.pib.gov.in/x"), undefined);
    assert.equal(nameOf(null), undefined);
  });
});
