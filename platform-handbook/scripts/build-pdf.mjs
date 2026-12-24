#!/usr/bin/env node
/**
 * Builds public/TechHind-Solar-CRM-Handbook.pdf from the Markdown chapters.
 *
 *   npm run handbook
 *
 * Needs Google Chrome. Set CHROME_PATH if it is not in the usual place.
 * Pictures may come only from public/platform, where personal details are already hidden.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import sharp from "sharp";

const HANDBOOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.resolve(HANDBOOK, "../public");
const TARGET = path.join(PUBLIC, "TechHind-Solar-CRM-Handbook.pdf");
const CHROME =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const WORKFLOWS = ["lead-to-installation", "procurement-to-stock", "bom-to-finished-good", "b2b-order-to-invoice"];

const listChapters = (dir) =>
  fs
    .readdirSync(path.join(HANDBOOK, dir))
    .filter((name) => /^\d\d-.*\.md$/.test(name))
    .sort()
    .map((name) => path.join(dir, name));

const files = [
  ...listChapters("."),
  ...listChapters("modules"),
  ...WORKFLOWS.map((name) => path.join("workflows", `${name}.md`)),
];

const chapters = files.map((file, index) => {
  const text = fs.readFileSync(path.join(HANDBOOK, file), "utf8");
  const title = text.match(/^# (.+)$/m)?.[1];
  if (!title) throw new Error(`${file} has no title`);
  return {
    file,
    title,
    number: String(index + 1).padStart(2, "0"),
    id: `chapter-${index + 1}`,
    // The links at the end of a chapter are only for reading on GitHub.
    text: text
      .replace(/^# .+$/m, "")
      .replace(/\n---\n+\*\*(Next|Related):\*\*[\s\S]*$/, "")
      .replace(/\n## Related Chapters[\s\S]*$/, ""),
  };
});
const idOf = new Map(chapters.map(({ file, id }) => [path.join(HANDBOOK, file), id]));

const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "handbook-"));
const usedPictures = new Set();
const getSmallPicture = (image) => path.join(workDir, `${path.basename(image, ".png")}.jpg`);

function getImageUrl(src, file) {
  const image = path.resolve(HANDBOOK, path.dirname(file), src);
  if (path.dirname(image) !== path.join(PUBLIC, "platform") || !fs.existsSync(image)) {
    throw new Error(`${file}: use an existing picture from public/platform instead of ${src}`);
  }
  usedPictures.add(image);
  return pathToFileURL(getSmallPicture(image)).href;
}

function Chapter({ file, title, number, id, text }) {
  const components = {
    a: ({ href, children }) => {
      if (/^https?:/.test(href)) return h("a", { href }, children);
      const target = idOf.get(path.resolve(HANDBOOK, path.dirname(file), href));
      if (!target) throw new Error(`${file}: link to an unknown chapter: ${href}`);
      return h("a", { href: `#${target}` }, children);
    },
    img: ({ src, alt }) => h("img", { src, alt }),
    // A code block holds a process, such as "Lead → Inquiry → Quotation".
    pre: ({ children }) =>
      h(
        "ol",
        { className: "flow" },
        String(children.props.children)
          .split("→")
          .map((step) => step.trim())
          .filter(Boolean)
          .map((step) => h("li", { key: step }, step)),
      ),
  };
  return h(
    "section",
    { className: "chapter", id },
    h("p", { className: "number" }, number),
    h("h1", null, title),
    h(
      Markdown,
      {
        remarkPlugins: [remarkGfm],
        components,
        urlTransform: (url, key) => (key === "src" ? getImageUrl(url, file) : url),
      },
      text,
    ),
  );
}

const CSS = `
  @page { size: A4; margin: 18mm 17mm 20mm; font: 8pt "Helvetica Neue", Arial, sans-serif; color: #64748b;
    @bottom-left { content: "techHind Solar CRM Handbook"; } @bottom-right { content: counter(page); } }
  @page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10.5pt/1.55 "Helvetica Neue", Arial, sans-serif; color: #1f2937; }
  .cover { page: cover; height: 297mm; padding: 30mm 22mm; color: #fff; background: #0d1b2e; border-left: 6mm solid #00823b;
    display: flex; flex-direction: column; -webkit-print-color-adjust: exact; }
  .cover img { width: 62mm; padding: 4mm 5mm; border-radius: 3mm; background: #fff; }
  .cover h1 { margin: auto 0 6mm; font-size: 38pt; line-height: 1.12; letter-spacing: -0.02em; color: #fff; }
  .cover p { max-width: 130mm; margin: 0 0 4mm; font-size: 13pt; color: #cbd5e1; }
  .cover .contact { margin-top: auto; font-size: 10pt; }
  .contents { break-after: page; }
  .contents ol { margin: 0; padding: 0; list-style: none; columns: 2; column-gap: 12mm; }
  .contents li { break-inside: avoid; padding: 2.2mm 0; border-bottom: 1px solid #e5e7eb; }
  .contents a { display: flex; gap: 4mm; color: #0d1b2e; font-weight: 500; }
  .contents span { color: #00823b; font-weight: 700; }
  .chapter { break-before: page; }
  .number { margin: 0; font-size: 11pt; font-weight: 700; color: #00823b; }
  h1 { margin: 0 0 6mm; font-size: 24pt; line-height: 1.2; letter-spacing: -0.01em; color: #0d1b2e; }
  h2 { margin: 7mm 0 2.5mm; font-size: 14pt; color: #1b365d; break-after: avoid; }
  h3 { margin: 5mm 0 1.5mm; font-size: 11pt; color: #0d1b2e; break-after: avoid; }
  p { margin: 0 0 3mm; orphans: 3; widows: 3; }
  a { color: #00662e; text-decoration: none; }
  ul, ol { margin: 0 0 3mm; padding-left: 6mm; }
  li { margin: 0 0 1.2mm; break-inside: avoid; }
  li::marker { color: #00823b; font-weight: 700; }
  table { width: 100%; margin: 2mm 0 4mm; border-collapse: collapse; font-size: 9.5pt; break-inside: avoid; }
  th, td { padding: 2mm 3mm; text-align: left; vertical-align: top; border-bottom: 1px solid #e5e7eb; }
  th { color: #fff; background: #1b365d; -webkit-print-color-adjust: exact; }
  .flow { display: flex; flex-wrap: wrap; gap: 2mm 6mm; padding: 0; list-style: none; }
  .flow li { position: relative; margin: 0; padding: 1.6mm 3mm; border-radius: 1.5mm; font-size: 9pt; font-weight: 500;
    color: #1b365d; background: #eaf0f7; -webkit-print-color-adjust: exact; }
  .flow li:not(:last-child)::after { content: "→"; position: absolute; right: -5mm; color: #00823b; }
  p:has(> img) { margin: 3mm 0 1mm; break-inside: avoid; break-after: avoid; }
  p > img { display: block; max-width: 100%; max-height: 82mm; border: 1px solid #d1d5db; border-radius: 1.5mm; }
  p:has(> img) + p > em { font-size: 9pt; font-style: normal; color: #64748b; }
`;

const month = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
const html = renderToStaticMarkup(
  h(
    "html",
    { lang: "en-IN" },
    h("head", null, h("meta", { charSet: "utf-8" }), h("title", null, "techHind Solar CRM Handbook"), h("style", { dangerouslySetInnerHTML: { __html: CSS } })),
    h(
      "body",
      null,
      h(
        "div",
        { className: "cover" },
        h("img", { src: pathToFileURL(path.join(PUBLIC, "logo.png")).href, alt: "techHind" }),
        h("h1", null, "Solar CRM Handbook"),
        h("p", null, "What techHind does at each step, from the first lead to the net meter, the last payment and after-sales service."),
        h("p", null, month),
        h("p", { className: "contact" }, "techhind.in  ·  contact@techhind.in  ·  +91-8485949461"),
      ),
      h(
        "nav",
        { className: "contents" },
        h("h1", null, "Contents"),
        h("ol", null, chapters.map(({ id, number, title }) => h("li", { key: id }, h("a", { href: `#${id}` }, h("span", null, number), title)))),
      ),
      chapters.map((chapter) => h(Chapter, { key: chapter.id, ...chapter })),
    ),
  ),
);

try {
  // Smaller copies keep the PDF quick to open on a phone.
  await Promise.all(
    [...usedPictures].map((image) =>
      sharp(image)
        .resize({ width: 1300, withoutEnlargement: true })
        .flatten({ background: "#fff" })
        .jpeg({ quality: 74, chromaSubsampling: "4:4:4" })
        .toFile(getSmallPicture(image)),
    ),
  );
  const page = path.join(workDir, "handbook.html");
  fs.writeFileSync(page, `<!doctype html>${html}`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      `--user-data-dir=${path.join(workDir, "profile")}`,
      "--no-first-run",
      "--no-pdf-header-footer",
      "--generate-pdf-document-outline",
      `--print-to-pdf=${TARGET}`,
      pathToFileURL(page).href,
    ],
    { stdio: ["ignore", "ignore", "pipe"], timeout: 60_000 },
  );
} finally {
  fs.rmSync(workDir, { recursive: true, force: true });
}
console.log(`${path.relative(process.cwd(), TARGET)}: ${chapters.length} chapters, ${Math.round(fs.statSync(TARGET).size / 1024)} KB`);
