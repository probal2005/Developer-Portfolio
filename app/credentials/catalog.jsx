"use client";

import Image from "next/image";
import { useState } from "react";
import { collectCredentialSkills, formatCredentialDate, sortCredentials } from "@/utils/credentials";

function CredentialCard({ credential }) {
  return (
    <article className="credential-card" id={`credential-${credential.id}`}>
      {credential.image && (
        <div className={`credential-media ${credential.type}`}>
          <Image src={credential.image} alt="" fill sizes="(max-width: 720px) 95vw, 560px" />
        </div>
      )}
      <div className="credential-content">
        <p className="project-category">{credential.kind}</p>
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

export default function CredentialCatalog({ credentials }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics = [...new Set(credentials.map(({ topic }) => topic).filter(Boolean))].sort();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const sorted = sortCredentials(credentials.filter((credential) => {
    const haystack = [credential.title, credential.issuer, credential.kind, ...credential.skills].join(" ").toLowerCase();
    return (!topic || topic === credential.topic) && terms.every((term) => haystack.includes(term));
  }));
  const skills = collectCredentialSkills(sorted);

  return (
    <>
      <header className="page-intro">
        <h1>Certifications &amp; Badges</h1>
        <p>Certificates and digital badges, with the skills each credential documents.</p>
        <nav className="credential-jumps" aria-label="On this page">
          <a href="#certifications">Certifications</a>
          <a href="#badges">Badges</a>
          <a href="#credential-skills">Skills</a>
        </nav>
      </header>
      <div className="credential-filters">
        <label>Search credentials<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, issuer, or skill" /></label>
        <label>Topic<select value={topic} onChange={(event) => setTopic(event.target.value)}>
          <option value="">All topics</option>
          {topics.map((option) => <option key={option}>{option}</option>)}
        </select></label>
        <p role="status">{sorted.length} {sorted.length === 1 ? "credential" : "credentials"}</p>
      </div>
      <CredentialSection id="certifications" title="Certifications" items={sorted.filter(({ type }) => type === "certificate")} empty="No certificates match this view." />
      <CredentialSection id="badges" title="Badges" items={sorted.filter(({ type }) => type === "badge")} empty="No badges match this view." />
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
          <p className="credential-empty">No documented skills match this view.</p>
        )}
      </section>
    </>
  );
}
