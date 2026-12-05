export default function sitemap() {
  const site = process.env.SITE_URL || "https://probaldhali.vercel.app";
  return ["/", "/blog"].map((path) => ({ url: new URL(path, site).href }));
}
