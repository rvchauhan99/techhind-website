export type Heading = { id: string; text: string };

/** "Step 1: Call back" becomes "step-1-call-back". */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Collects the `##` headings of a guide for its contents list. */
export function getSectionHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith("```")) inCode = !inCode;
    const match = !inCode && line.match(/^##\s+(.+?)\s*$/);
    if (!match) continue;
    const text = match[1].replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    headings.push({ id: headingId(text), text });
  }
  return headings;
}
