#!/usr/bin/env node
/**
 * Makes the public product pictures from the original screenshots.
 *
 *   npm run screenshots
 *
 * Originals are 1920 pixels wide (phone: 1080) and show a demo company with invented
 * people, phone numbers and prices. Never use a screen of a real customer here.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(ROOT, "platform-handbook", "assets", "demo");
const OUT_DIR = path.join(ROOT, "public", "platform");

/** Whole screens. */
const SCREENS = [
  "assembly-dashboard",
  "attendance-monthly",
  "b2b-leads-board",
  "b2b-sales-orders",
  "candidate-pipeline",
  "confirm-order-pipeline",
  "dashboard-home",
  "delivery-execution-board",
  "delivery-route-planner",
  "expense-claims",
  "field-trip-report",
  "home-menu",
  "leave-approvals",
  "live-location-map",
  "marketing-leads-kanban",
  "payment-outstanding",
  "payroll-run",
  "reports-b2b-so-lines",
  "reports-payments",
  "reports-serialized-inventory",
  "service-dashboard",
  "service-tickets",
  "solar-inquiry-board",
  "stocks",
];

/** Close-ups without the side menu: [name, crop as left, top, width, height, original if different]. */
const CLOSE_UPS = [
  ["delivery-route-plan", [92, 0, 2148, 1030]],
  ["field-trip-map", [92, 0, 2148, 1285]],
  ["solar-bill-of-materials", [92, 0, 1828, 590]],
  ["solar-dealer-quote-form", [92, 0, 1828, 982]],
  ["solar-delivery-challan-form", [92, 0, 1828, 1080]],
  ["solar-goods-receipt-form", [92, 0, 1828, 650]],
  ["solar-inquiry-form", [92, 0, 1828, 1010]],
  ["solar-lead-follow-up-log", [92, 0, 1828, 1130], "solar-lead-detail"],
  ["solar-lead-follow-up-list", [92, 0, 1828, 1060], "lead-follow-up-list"],
  ["solar-order-stages", [92, 0, 1828, 820]],
  ["solar-outstanding-report", [92, 0, 1828, 1000], "payment-outstanding"],
  ["solar-payment-follow-up", [426, 86, 1070, 906]],
  ["solar-purchase-order-form", [92, 0, 1828, 905]],
  ["solar-quotation-approval", [92, 0, 1828, 890]],
  ["solar-quotation-equipment", [92, 850, 1828, 1095], "quotation-full"],
  ["solar-quotation-form", [92, 0, 1828, 1020]],
  ["solar-serial-inventory-report", [92, 0, 1828, 1030], "reports-serialized-inventory"],
  ["solar-service-ticket", [92, 0, 1828, 1080]],
  ["solar-site-visit-list", [92, 0, 1828, 1000]],
  ["solar-stock-dashboard", [92, 0, 1828, 1022], "stocks"],
];

const PHONE_SCREENS = [
  "app-delivery",
  "app-home",
  "app-installation",
  "app-leads",
  "app-orders",
  "app-payment-outstanding",
  "app-punch",
  "app-quotations",
  "app-start-trip",
  "app-timesheet",
];

async function save(name, image) {
  const target = path.join(OUT_DIR, `${name}.png`);
  const { width, height, size } = await image
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(target);
  console.log(`${name}.png  ${width}×${height}  ${Math.round(size / 1024)} KB`);
}

const original = (name) => {
  const file = path.join(SOURCE_DIR, `${name}.png`);
  if (!fs.existsSync(file)) throw new Error(`Original not found: ${path.relative(ROOT, file)}`);
  return sharp(file);
};

for (const name of SCREENS) await save(name, original(name));
for (const [name, [left, top, width, height], source = name] of CLOSE_UPS) {
  await save(name, original(source).extract({ left, top, width, height }));
}
for (const name of PHONE_SCREENS) await save(name, original(name).resize({ width: 720 }));
