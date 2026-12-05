import Image from "next/image";
import { credentials } from "@/utils/data/credentials";
import { collectCredentialSkills, formatCredentialDate, sortCredentials } from "@/utils/credentials";

export const metadata = {
  title: "Certifications & Badges",
  description: "Probal Dhali’s certificates, digital badges, and the skills documented by each credential.",
  alternates: { canonical: "/credentials" },
};

function CredentialCard({ credential }) {
  return (
    <article className="credential-card" id={`credential-${credential.id}`}>
      {credential.image && (
        <div className={`credential-media ${credential.type}`}>
          <Image src={credential.image} alt="" fill sizes="(max-width: 720px) 95vw, 560px" />
        </div>
      )}
      <div className="credential-content">
        <h3>{credential.title}</h3>
        <p className="credential-meta">
          {credential.issuer}
          {credential.issued && <> · <time dateTime={credential.issued}>{formatCredentialDate(credential.issued)}</time></>}
        </p>
        {credential.description && <p>{credential.description}</p>}
        {credential.skills.length > 0 && (
          <ul className="tags" aria-label="Documented skills">
            {credential.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        )}
        <div className="credential-actions">
          {credential.verificationUrl && <a className="text-link" href={credential.verificationUrl} aria-label={`Verify credential for ${credential.title}`}>Verify credential <span className="arrow up" aria-hidden="true" /></a>}
          {credential.documentUrl && <a className="text-link" href={credential.documentUrl} aria-label={`View credential for ${credential.title}`}>View credential <span className="arrow up" aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  );
}

function CredentialSection({ items, id, title, empty }) {
  return (
    <section className="credential-section" id={id} aria-labelledby={`${id}-heading`}>
      <h2 className="compact-heading" id={`${id}-heading`}>{title}</h2>
      {items.length > 0 ? (
        <div className="credential-grid">{items.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}</div>
      ) : (
        <p className="credential-empty">{empty}</p>
      )}
    </section>
  );
}

export default function CredentialsPage() {
  const sorted = sortCredentials(credentials);
  const skills = collectCredentialSkills(sorted);

  return (
    <div className="shell section">
      <header className="page-intro">
        <h1>Certifications &amp; Badges</h1>
        <p>Certificates and digital badges, with the skills each credential documents.</p>
        <nav className="credential-jumps" aria-label="On this page">
          <a href="#certifications">Certifications</a>
          <a href="#badges">Badges</a>
          <a href="#credential-skills">Skills</a>
        </nav>
      </header>
      <CredentialSection id="certifications" title="Certifications" items={sorted.filter(({ type }) => type === "certificate")} empty="No certificates have been published yet." />
      <CredentialSection id="badges" title="Badges" items={sorted.filter(({ type }) => type === "badge")} empty="No badges have been published yet." />
      <section className="credential-section" id="credential-skills" aria-labelledby="credential-skills-heading">
        <h2 className="compact-heading" id="credential-skills-heading">Skills from credentials</h2>
        {skills.length > 0 ? (
          <dl className="credential-skill-list">
            {skills.map(({ label, evidence }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{[...evidence.values()].map((credential) => <a key={credential.id} href={`#credential-${credential.id}`}>{credential.title}</a>)}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="credential-empty">Skills will appear here when credentials are published.</p>
        )}
      </section>
    </div>
  );
}
