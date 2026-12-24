/** Rules for the files in content/proof. No file access here, so it is easy to test. */

export type Customer = {
  id: string;
  published: boolean;
  company: string;
  city: string;
  state?: string;
  website?: string;
  logo?: string;
  installedKw?: number;
  quote?: string;
  personName?: string;
  personRole?: string;
  permissionDate?: string;
};

export type Metric = {
  published: boolean;
  label: string;
  value: number;
  suffix?: string;
  asOf?: string;
  source?: string;
};

type Rules = { today: string; logoExists: (src: string) => boolean };

const isText = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

function dateProblem(name: string, value: unknown, today: string): string | null {
  if (!isText(value)) return `${name} is missing`;
  const valid =
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) &&
    new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);
  if (!valid) return `${name} must be a real date written as YYYY-MM-DD`;
  return value > today ? `${name} is in the future` : null;
}

/** Lists everything that stops the published customers from going live. */
export function findCustomerProblems(customers: Customer[], { today, logoExists }: Rules): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  for (const customer of customers.filter((entry) => entry.published)) {
    const name = customer.company || customer.id || "a customer without a name";
    const report = (problem: string | null) => {
      if (problem) problems.push(`${name}: ${problem}`);
    };

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(customer.id ?? "")) {
      report("id must use small letters, numbers and hyphens");
    }
    if (seen.has(customer.id)) report(`id "${customer.id}" is used twice`);
    seen.add(customer.id);
    if (customer.id?.startsWith("example")) report("this is still the example entry");
    if (!isText(customer.company)) report("company is missing");
    if (!isText(customer.city)) report("city is missing");
    report(dateProblem("permissionDate", customer.permissionDate, today));
    if (isText(customer.logo) && !logoExists(customer.logo)) {
      report(`logo file ${customer.logo} was not found in the public folder`);
    }
    if (isText(customer.website) && !/^https:\/\//.test(customer.website)) {
      report("website must start with https://");
    }
    if (isText(customer.quote) && !(isText(customer.personName) && isText(customer.personRole))) {
      report("a quote needs personName and personRole");
    }
  }
  return problems;
}

/** Lists everything that stops the published numbers from going live. */
export function findMetricProblems(metrics: Metric[], today: string): string[] {
  return metrics
    .filter((metric) => metric.published)
    .flatMap((metric) => {
      const name = metric.label || "a number without a label";
      return [
        isText(metric.label) ? null : "label is missing",
        Number.isFinite(metric.value) && metric.value > 0 ? null : "value must be more than 0",
        dateProblem("asOf", metric.asOf, today),
        isText(metric.source) ? null : "source is missing",
      ].flatMap((problem) => (problem ? [`${name}: ${problem}`] : []));
    });
}
