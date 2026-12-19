import { writeFileSync } from "node:fs";

const input = process.env["VITE_SITE_URL"] || "https://site-elo-odonto-clinica.vercel.app";
let entry = "";
if (input) {
  const url = new URL(input);
  if (url.protocol !== "https:") throw new Error("VITE_SITE_URL must be an absolute HTTPS URL.");
  const origin = url.origin
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  entry = `\n  <url><loc>${origin}/</loc></url>\n`;
} else {
  console.info("Sitemap ready: set VITE_SITE_URL to include the published domain.");
}
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entry}</urlset>\n`,
);
writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\n${input ? `\nSitemap: ${new URL(input).origin}/sitemap.xml\n` : ""}`,
);
