import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getAllBlogPosts, getBlogPostBySlug } from "../../lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "techHind guide for solar EPC companies";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

/** The picture shown when a guide is shared on LinkedIn or WhatsApp. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = getBlogPostBySlug(slug)?.title ?? "techHind Solar Blog";
  const logo = await fs.readFile(path.join(process.cwd(), "public", "logo-transparent.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1c33 0%, #1b365d 100%)",
          borderLeft: "20px solid #00823b",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#4ade80", letterSpacing: 1 }}>
          Guide for solar EPC companies
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 58 : 68,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{ display: "flex", background: "#ffffff", borderRadius: 16, padding: "16px 24px" }}
          >
            <img
              src={`data:image/png;base64,${logo.toString("base64")}`}
              width={302}
              height={56}
              alt=""
            />
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1" }}>techhind.in</div>
        </div>
      </div>
    ),
    size
  );
}
