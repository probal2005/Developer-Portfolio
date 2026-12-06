"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { collectCredentialSkills, formatCredentialDate, sortCredentials } from "@/utils/credentials";

function CredentialPreview({ credential, onClose }) {
  const dialog = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  return (
    <dialog className="credential-preview" ref={dialog} aria-labelledby="credential-preview-title" onClose={onClose}>
      <header>
        <h2 id="credential-preview-title">{credential.title}</h2>
        <button type="button" className="button secondary" onClick={() => dialog.current.close()}>Close preview</button>
      </header>
      <div className="credential-preview-image">
        {failed ? <p className="credential-media-placeholder">Image unavailable</p> : (
          <Image src={credential.previewImage} alt={`Full credential for ${credential.title}`} fill sizes="100vw" unoptimized onError={() => setFailed(true)} />
        )}
      </div>
    </dialog>
  );
}

function CopyCredentialId({ value }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Copy unavailable. Select the ID to copy it manually.");
    }
  }

  return (
    <div className="credential-copy">
      <code>{value}</code>
      <button type="button" onClick={copy}>Copy<span className="sr-only"> credential ID</span></button>
      <span className="credential-copy-status" aria-live="polite">{status}</span>
    </div>
  );
}

function CredentialMedia({ credential, onPreview }) {
  const [failedSources, setFailedSources] = useState([]);
  const source = [credential.artwork, credential.image].find((url) => url && !failedSources.includes(url));
  const artworkClass = source && source === credential.artwork ? " original-artwork" : "";

  if (!source) {
    return (
      <div className="credential-media credential-media-placeholder">
        <span aria-hidden="true" />
        Image unavailable
      </div>
    );
  }

  return (
    <button type="button" className={`credential-media${artworkClass}`} aria-label={`Preview ${credential.title}`} onClick={(event) => {
      const editedImage = event.currentTarget.querySelector("img")?.dataset.bossImageSrc;
      onPreview({ ...credential, previewImage: editedImage || source });
    }}>
      <Image key={source} src={source} alt="" fill unoptimized={source.startsWith("https:") || source.startsWith("/api/boss/image/")} sizes="(min-width: 1180px) 19vw, (min-width: 950px) 32vw, (min-width: 480px) 48vw, 95vw" onError={() => setFailedSources((previous) => [...previous, source])} />
      <span className="credential-preview-label">Preview</span>
    </button>
  );
}

function CredentialCard({ credential, onPreview }) {
  return (
    <article className="credential-card" id={`credential-${credential.id}`}>
      <CredentialMedia credential={credential} onPreview={onPreview} />
      <div className="credential-content">
        <p className="project-category">{credential.kind}</p>
        <h3>{credential.title}</h3>
        <dl className="credential-facts">
          <div><dt>Provider</dt><dd>{credential.issuer}</dd></div>
          {credential.credentialId && <div><dt>{credential.credentialIdLabel || "Credential ID"}</dt><dd><CopyCredentialId value={credential.credentialId} /></dd></div>}
          {credential.issued && <div><dt>{credential.issuedLabel || "Issued"}</dt><dd><time dateTime={credential.issued}>{formatCredentialDate(credential.issued)}</time></dd></div>}
          {credential.expires && <div><dt>Expires</dt><dd><time dateTime={credential.expires}>{formatCredentialDate(credential.expires)}</time></dd></div>}
        </dl>
        {credential.description && <p>{credential.description}</p>}
        {credential.skills.length > 0 && (
          <div className="credential-skills">
            <p>Skills earned</p>
            <ul className="tags" aria-label="Skills earned">
              {credential.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        )}
        <div className="credential-actions">
          {credential.verificationUrl && <a className="text-link" href={credential.verificationUrl} aria-label={`Verify credential for ${credential.title}`}>Verify credential <span className="arrow up" aria-hidden="true" /></a>}
          {credential.documentUrl && <a className="text-link" href={credential.documentUrl} aria-label={`View credential for ${credential.title}`}>View credential <span className="arrow up" aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  );
}

function CredentialSection({ items, id, title, empty, onPreview }) {
  return (
    <section className="credential-section" id={id} aria-labelledby={`${id}-heading`}>
      <h2 className="compact-heading" id={`${id}-heading`}>{title}</h2>
      {items.length > 0 ? (
        <div className="credential-grid">{items.map((credential) => <CredentialCard key={credential.id} credential={credential} onPreview={onPreview} />)}</div>
      ) : (
        <p className="credential-empty">{empty}</p>
      )}
    </section>
  );
}

const highlightedIds = [
  "google-it-automation-with-python",
  "mongodb-indexing-design-fundamentals-badge",
  "data-visualization-with-python-badge",
];

export default function CredentialCatalog({ credentials }) {
  const [credentialEdits, setCredentialEdits] = useState([]);

  useEffect(() => {
    function sync(event) {
      setCredentialEdits(event.detail.filter((edit) => edit.field === "credential"));
    }
    window.addEventListener("portfolio:content", sync);
    return () => window.removeEventListener("portfolio:content", sync);
  }, []);

  const records = new Map(credentials.map((credential) => [credential.id, credential]));
  for (const edit of credentialEdits) {
    if (edit.value) records.set(edit.target, JSON.parse(edit.value));
    else records.delete(edit.target);
  }
  const visibleCredentials = [...records.values()];
  const highlighted = highlightedIds.map((id) => records.get(id)).filter(Boolean);
  const [preview, setPreview] = useState(null);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics = [...new Set(visibleCredentials.map(({ topic }) => topic).filter(Boolean))].sort();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const sorted = sortCredentials(visibleCredentials.filter((credential) => {
    const haystack = [credential.title, credential.issuer, credential.kind, credential.credentialId, ...credential.skills].join(" ").toLowerCase();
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
      {!query.trim() && !topic && highlighted.length > 0 && (
        <section className="credential-highlights" aria-labelledby="credential-highlights-heading">
          <h2 className="compact-heading" id="credential-highlights-heading">Selected credentials</h2>
          <ul>
            {highlighted.map(({ id, title, issuer, verificationUrl, documentUrl }) => (
              <li key={id}>
                <a href={`#credential-${id}`}>{title}</a>
                <span>{issuer}</span>
                {(verificationUrl || documentUrl) && (
                  <a className="text-link" href={verificationUrl || documentUrl}>{verificationUrl ? "Verify credential" : "View credential"}</a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="credential-filters" role="group" aria-label="Filter the full credential catalog">
        <label>Search credentials<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, issuer, or skill" /></label>
        <label>Topic<select value={topic} onChange={(event) => setTopic(event.target.value)}>
          <option value="">All topics</option>
          {topics.map((option) => <option key={option}>{option}</option>)}
        </select></label>
        <p role="status">{sorted.length} {sorted.length === 1 ? "credential" : "credentials"}</p>
      </div>
      <CredentialSection onPreview={setPreview} id="certifications" title="Certifications" items={sorted.filter(({ type }) => type === "certificate")} empty="No certificates match this view." />
      <CredentialSection onPreview={setPreview} id="badges" title="Badges" items={sorted.filter(({ type }) => type === "badge")} empty="No badges match this view." />
      {preview && <CredentialPreview credential={preview} onClose={() => setPreview(null)} />}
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
