// Old blog URLs and the page that replaced each one. Never remove an entry.
const blogRedirects = require("./data/blog-redirects.json");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // www → apex redirect is configured in Vercel Domains (not here).
  async redirects() {
    return Object.entries(blogRedirects).map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
