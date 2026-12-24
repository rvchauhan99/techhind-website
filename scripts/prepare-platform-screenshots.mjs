#!/usr/bin/env node
/**
 * Turns handbook screenshots into public ones: hides personal details, then crops.
 *
 *   npm run screenshots
 *
 * Add an entry to SHOTS for every new public screenshot. `hide` boxes cover names,
 * phone numbers, emails and addresses, in pixels of the original image.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(ROOT, "platform-handbook", "assets", "screenshots");
const OUT_DIR = path.join(ROOT, "public", "platform");

const SHOTS = [
  // Full-size screens used on the home and feature pages.
  { from: "payment-outstanding", to: "payment-outstanding", hide: [[684, 262, 272, 704]] },
  {
    from: "marketing-leads-kanban",
    to: "marketing-leads-kanban",
    hide: [[952, 218, 200, 44], [1008, 308, 120, 18], [1288, 218, 200, 44]],
  },
  { from: "service-tickets", to: "service-tickets", hide: [[670, 180, 400, 72]] },
  { from: "b2b-sales-orders", to: "b2b-sales-orders", hide: [[787, 166, 226, 848]] },
  { from: "reports-b2b-so-lines", to: "reports-b2b-so-lines", hide: [[486, 756, 154, 324]] },
  {
    from: "reports-payments",
    to: "reports-payments",
    hide: [[1362, 690, 68, 96], [1374, 824, 120, 122]],
  },

  // Cropped close-ups used inside guides and the pillar pages.
  {
    from: "marketing-lead-detail",
    to: "solar-lead-follow-up-log",
    crop: [304, 0, 1568, 950],
    hide: [
      [334, 104, 218, 58],
      [346, 308, 134, 62],
      [346, 579, 56, 20],
      [1530, 796, 164, 98],
      [1744, 796, 84, 136],
    ],
  },
  { from: "quotation-add-form", to: "solar-quotation-form", crop: [304, 0, 1540, 1034] },
  { from: "confirm-order-pipeline", to: "solar-order-stages", crop: [272, 0, 1632, 340] },
  {
    from: "reports-serialized-inventory",
    to: "solar-serial-inventory-report",
    crop: [368, 0, 1440, 1016],
  },
  { from: "po-inward-form", to: "solar-goods-receipt-form", crop: [304, 0, 1568, 330] },
  {
    from: "site-visit-list",
    to: "solar-site-visit-list",
    crop: [304, 0, 1568, 392],
    hide: [[1368, 134, 180, 236]],
  },
  { from: "payment-followup-dialog", to: "solar-payment-follow-up", crop: [562, 262, 796, 558] },
  {
    from: "payment-outstanding",
    to: "solar-outstanding-report",
    crop: [368, 0, 1440, 962],
    hide: [[684, 262, 272, 704]],
  },
  { from: "bill-of-material", to: "solar-bill-of-materials", crop: [304, 0, 1568, 262] },
  { from: "stocks", to: "solar-stock-dashboard", crop: [304, 0, 1568, 806] },
  { from: "inquiry-add-form", to: "solar-inquiry-form", crop: [304, 0, 1568, 868] },
  {
    from: "quotation-manager-approval",
    to: "solar-quotation-approval",
    crop: [304, 0, 1568, 580],
    hide: [[694, 142, 420, 28], [694, 200, 420, 366]],
  },
  { from: "delivery-challan-form", to: "solar-delivery-challan-form", crop: [304, 0, 1568, 540] },
  { from: "purchase-order-form", to: "solar-purchase-order-form", crop: [304, 0, 1568, 590] },
  { from: "b2b-quote-form", to: "solar-dealer-quote-form", crop: [304, 0, 1568, 545] },
  {
    from: "service-ticket-detail",
    to: "solar-service-ticket",
    crop: [304, 0, 1568, 720],
    hide: [[700, 170, 150, 30]],
  },
];

/** Shrinks a box to coarse tiles and scales it back, so the text cannot be recovered. */
async function hideBox(image, [left, top, width, height]) {
  const tile = 16;
  const small = await sharp(image)
    .extract({ left, top, width, height })
    .resize(Math.max(1, Math.round(width / tile)), Math.max(1, Math.round(height / tile)), {
      fit: "fill",
      kernel: "cubic",
    })
    .png()
    .toBuffer();
  const input = await sharp(small)
    .resize(width, height, { fit: "fill", kernel: "cubic" })
    .png()
    .toBuffer();
  return { input, left, top };
}

for (const shot of SHOTS) {
  const source = path.join(SOURCE_DIR, `${shot.from}.png`);
  const original = fs.readFileSync(source);
  const overlays = await Promise.all((shot.hide ?? []).map((box) => hideBox(original, box)));
  const hidden = await sharp(original).composite(overlays).png().toBuffer();

  let output = sharp(hidden);
  if (shot.crop) {
    const [left, top, width, height] = shot.crop;
    output = output.extract({ left, top, width, height });
  }
  const target = path.join(OUT_DIR, `${shot.to}.png`);
  await output.png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(target);
  console.log(`${shot.to}.png  ${Math.round(fs.statSync(target).size / 1024)} KB`);
}
