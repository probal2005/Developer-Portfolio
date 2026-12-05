export default function robots() {
  const site = process.env.SITE_URL || "https://probaldhali.vercel.app";
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/for-boss"] },
    sitemap: new URL("/sitemap.xml", site).href,
  };
}
