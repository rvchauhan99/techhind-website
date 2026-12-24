import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  findCustomerProblems,
  findMetricProblems,
  type Customer,
  type Metric,
} from "./proofRules";

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
  customer: Customer;
};

const PROOF_DIR = path.join(process.cwd(), "content", "proof");
const STORIES_DIR = path.join(process.cwd(), "content", "customers");

const today = () => new Date().toISOString().slice(0, 10);

/** Reads { "customers": [...] } or { "metrics": [...] } and explains typing mistakes in plain words. */
function readList<T>(name: "customers" | "metrics"): T[] {
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(fs.readFileSync(path.join(PROOF_DIR, `${name}.json`), "utf8"));
  } catch (error) {
    throw new Error(
      `content/proof/${name}.json has a typing mistake, often a missing comma or quote: ${(error as Error).message}`
    );
  }
  if (!Array.isArray(data?.[name])) {
    throw new Error(`content/proof/${name}.json must look like { "${name}": [ ... ] }`);
  }
  return data[name] as T[];
}

/** Stops the build, so incomplete proof never reaches the live site. */
function stopOnProblems(file: string, problems: string[]) {
  if (problems.length > 0) {
    throw new Error(`Please fix ${file}:\n- ${problems.join("\n- ")}`);
  }
}

export function getPublishedCustomers(): Customer[] {
  const customers = readList<Customer>("customers");
  const problems = findCustomerProblems(customers, {
    today: today(),
    logoExists: (src) => fs.existsSync(path.join(process.cwd(), "public", src)),
  });
  stopOnProblems("content/proof/customers.json", problems);
  return customers.filter((customer) => customer.published);
}

export function getPublishedMetrics(): Metric[] {
  const metrics = readList<Metric>("metrics");
  stopOnProblems("content/proof/metrics.json", findMetricProblems(metrics, today()));
  return metrics.filter((metric) => metric.published);
}

export function getCaseStudies(): CaseStudy[] {
  const customers = new Map(getPublishedCustomers().map((customer) => [customer.id, customer]));

  return fs
    .readdirSync(STORIES_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .flatMap((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(STORIES_DIR, file), "utf8"));
      if (data.status !== "published") return [];

      const customer = customers.get(data.customer);
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
      stopOnProblems(
        `content/customers/${file}`,
        [
          customer ? "" : `customer "${data.customer}" is not published in customers.json`,
          data.title && data.description && date ? "" : "title, description and date are required",
          /\[[^\]]+\](?!\()/.test(`${data.title} ${content}`)
            ? "replace the [text in brackets] from the template"
            : "",
        ].filter(Boolean)
      );

      return [
        {
          slug: path.basename(file, ".md"),
          title: String(data.title),
          description: String(data.description),
          date: String(date),
          body: content.trim(),
          customer: customer as Customer,
        },
      ];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
