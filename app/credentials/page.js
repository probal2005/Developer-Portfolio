import { credentials } from "@/utils/data/credentials";
import CredentialCatalog from "./catalog";

export const metadata = {
  title: "Certifications & Badges",
  description: "Probal Dhali’s certificates, digital badges, and the skills documented by each credential.",
  alternates: { canonical: "/credentials" },
};

export default function CredentialsPage() {
  return <div className="shell section credentials-page"><CredentialCatalog credentials={credentials} /></div>;
}
