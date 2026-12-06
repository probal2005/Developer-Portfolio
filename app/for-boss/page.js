import { cookies } from "next/headers";
import { sessionCookie, validSession } from "@/utils/boss/auth";
import { readContent } from "@/utils/boss/storage";
import { portfolioPageGroups } from "@/utils/portfolio-pages";
import BossEditorShell from "./editor-shell";
import BossLogin from "./login";
import "./boss.css";

export const metadata = {
  title: "For Boss",
  robots: { index: false, follow: false },
};

export default async function BossPage() {
  const jar = await cookies();
  if (!validSession(jar.get(sessionCookie)?.value)) return <BossLogin />;
  const published = await readContent().catch(() => null);
  if (!published) {
    return <div className="boss-page boss-login"><p>The editor could not load published content. Refresh to retry.</p></div>;
  }
  return <BossEditorShell published={published} pageGroups={portfolioPageGroups} />;
}
