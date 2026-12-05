export default function robots() {
  const site = process.env.SITE_URL || "https://probaldhali.vercel.app";
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", site).href,
  };
}
