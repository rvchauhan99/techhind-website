import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingId } from "../lib/headings";
import { getPublicPngSize } from "../lib/imageSize";

type HastNode = { type: string; value?: string; tagName?: string; children?: HastNode[] };

function textOf(node?: HastNode): string {
  if (!node) return "";
  return node.value ?? (node.children ?? []).map(textOf).join("");
}

function SmartLink({ href = "", children }: { href?: string; children?: ReactNode }) {
  const className = "text-[#00823b] font-semibold underline underline-offset-2 hover:text-[#00662e]";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

const components: Components = {
  h2: ({ node, children }) => (
    <h2
      id={headingId(textOf(node as HastNode))}
      className="scroll-mt-24 text-2xl sm:text-[1.75rem] font-bold text-[#0d1b2e] mt-12 mb-4"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-bold text-[#0d1b2e] mt-8 mb-3">{children}</h3>
  ),
  // A paragraph that holds only a picture becomes the figure itself.
  p: ({ node, children }) => {
    const only = (node as HastNode | undefined)?.children;
    if (only?.length === 1 && only[0].tagName === "img") return <>{children}</>;
    return <p className="text-gray-700 leading-relaxed mb-5">{children}</p>;
  },
  a: ({ href, children }) => <SmartLink href={href}>{children}</SmartLink>,
  ul: ({ children }) => (
    <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-700 marker:text-[#00823b]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 space-y-2 mb-6 text-gray-700 marker:font-semibold marker:text-[#00823b]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-[#0d1b2e]">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#00823b] bg-[#f8fafc] px-5 pt-4 pb-px mb-6 rounded-r-lg">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-8 rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm sm:text-base">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-[#1b365d] text-white">{children}</thead>,
  th: ({ children }) => <th className="px-4 py-3 font-semibold align-top">{children}</th>,
  td: ({ children }) => (
    <td className="px-4 py-3 align-top text-gray-700 border-t border-gray-100">{children}</td>
  ),
  img: ({ src, alt, title }) => {
    if (typeof src !== "string") return null;
    const { width, height } = getPublicPngSize(src);
    return (
      <figure className="my-8">
        <Image
          src={src}
          alt={alt ?? ""}
          width={width}
          height={height}
          sizes="(max-width: 768px) 100vw, 768px"
          className="w-full h-auto rounded-xl border border-gray-200 shadow-sm"
        />
        {title ? (
          <figcaption className="mt-2 text-sm text-gray-500 text-center">{title}</figcaption>
        ) : null}
      </figure>
    );
  },
};

export default function MarkdownBody({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </Markdown>
  );
}
