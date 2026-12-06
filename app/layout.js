import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import Navigation from "./ui/navigation";
import VisualContent from "./ui/visual-content";
import "./portfolio.css";

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://probaldhali.vercel.app"),
  title: { default: "Probal Dhali | Software Engineering & Applied ML", template: "%s | Probal Dhali" },
  description: "Probal Dhali is a CSE (AI/ML) student building NexPro, a Python-based language, alongside web applications and applied ML experiments.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }) {
  const tagManagerId = process.env.NEXT_PUBLIC_GTM;

  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navigation />
        <VisualContent />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Link className="brand" href="/">Probal Dhali<span className="brand-dot">.</span></Link>
            <div className="footer-links">
              <a href={personalData.github}>GitHub</a>
              <a href={personalData.linkedIn}>LinkedIn</a>
              <a href={personalData.resume}>Résumé</a>
            </div>
          </div>
        </footer>
        {tagManagerId && <GoogleTagManager gtmId={tagManagerId} />}
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
