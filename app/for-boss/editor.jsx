"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CredentialEditor from "./credential-editor";
import { credentials } from "@/utils/data/credentials";
import { editableStyles, fonts, safeStyle, safeUrl, validEdits } from "@/utils/boss/content";

const draftKey = "portfolio-editor-draft";

const fieldNames = { text: "Text", src: "Image URL", href: "Link destination", hidden: "Hide element", ...editableStyles };
const fieldKey = ({ page, target, field }) => JSON.stringify([page, target, field]);
const localPage = (value) => typeof value === "string" && /^\/(?:[\w-]+\/)*[\w-]*$/.test(value) && !/^\/(?:api|for-boss)(?:\/|$)/.test(value);

function Field({ item, onChange }) {
  const { field, value } = item;
  const [input, setInput] = useState(value);
  const [uploadStatus, setUploadStatus] = useState("");

  async function upload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 3_000_000) {
      setUploadStatus("Choose an image smaller than 3 MB.");
      return;
    }
    setUploadStatus("Uploading…");
    try {
      const response = await fetch("/api/boss/image", { method: "POST", headers: { "Content-Type": file.type }, body: file });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      apply(data.url);
      setUploadStatus("Image added to the draft.");
    } catch (error) {
      setUploadStatus(error.message || "Image upload failed.");
    }
  }

  const freeform = field === "text" || field === "href" || field === "src" || !["hidden", "fontFamily", "textAlign", "gridTemplateColumns"].includes(field);
  const allowed = field === "text" || field === "hidden" || (["href", "src"].includes(field) ? safeUrl(input, field === "src") : safeStyle(field, input));

  function apply(value) {
    setInput(value);
    onChange({ ...item, value });
  }

  const options = field === "fontFamily" ? fonts : field === "textAlign"
    ? ["left", "center", "right"]
    : Array.from({ length: 6 }, (_, index) => `repeat(${index + 1}, minmax(0, 1fr))`);

  return (
    <div className="boss-field">
      {field === "hidden" ? (
        <label className="boss-check">
          <input type="checkbox" checked={value === "true"} onChange={(event) => apply(event.target.checked ? "true" : "")} />
          {fieldNames[field]}
        </label>
      ) : freeform ? (
        <>
          <label>
            {fieldNames[field]}
            {field === "text" ? <textarea rows={3} value={input} maxLength={12000} onChange={(event) => setInput(event.target.value)} />
              : <input value={input} maxLength={["href", "src"].includes(field) ? 2000 : 80} onChange={(event) => setInput(event.target.value)}
                placeholder={["color", "backgroundColor"].includes(field) ? "#3366ff" : undefined} />}
          </label>
          {input !== value && <button type="button" disabled={!allowed} onClick={() => apply(input)}>Apply {fieldNames[field].toLowerCase()}</button>}
          {input !== value && !allowed && <small>Enter a valid URL or style value.</small>}
        </>
      ) : (
        <label>
          {fieldNames[field]}
          <select value={value} onChange={(event) => apply(event.target.value)}>
            <option value="">Default</option>
            {options.map((option, index) => <option key={option} value={option}>{field === "gridTemplateColumns" ? index + 1 : option}</option>)}
          </select>
        </label>
      )}
      {field === "src" && (
        <label>Upload replacement image
          <input type="file" accept="image/jpeg,image/png,image/avif,image/webp" onChange={upload} />
          {uploadStatus && <small role="status">{uploadStatus}</small>}
        </label>
      )}
      {value !== item.original && <button type="button" onClick={() => apply(item.original)}>Reset</button>}
    </div>
  );
}

export default function BossEditor({ published, pageGroups }) {
  const frame = useRef(null);
  const latest = useRef(published.edits);
  const previewing = useRef(false);
  const [base, setBase] = useState(published);
  const [draft, setDraft] = useState(() => {
    if (typeof window === "undefined") return published.edits;
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey));
      if (saved?.revision === published.revision && validEdits(saved.edits)) return saved.edits;
    } catch {
      // The editor can still work without session storage.
    }
    return published.edits;
  });
  const [page, setPage] = useState("/");
  const [fragment, setFragment] = useState("");
  const [selection, setSelection] = useState(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [preview, setPreview] = useState(false);
  const [credentialEditor, setCredentialEditor] = useState(null);
  const credentialId = selection?.credentialId;
  const credentialEdit = draft.find((item) => item.field === "credential" && item.target === credentialId);
  const credential = credentialEdit?.value ? JSON.parse(credentialEdit.value) : credentials.find((item) => item.id === credentialId);
  const dirty = draft !== base.edits;

  const post = useCallback((type, payload = {}) => {
    frame.current?.contentWindow?.postMessage({ type, ...payload }, location.origin);
  }, []);

  useEffect(() => {
    function receive(event) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "boss-ready") {
        post("boss-draft", { edits: latest.current });
        post("boss-mode", { preview: previewing.current });
      }
      if (event.data?.type === "boss-form-preview") setMessage("Forms are disabled in draft preview.");
      if (event.data?.type === "boss-navigate") {
        const next = event.data.path;
        if (localPage(next)) {
          setSelection(null);
          setCredentialEditor(null);
          setPage(next);
          setFragment(/^#[\w%-]+$/.test(event.data.fragment) ? event.data.fragment : "");
        }
      }
      if (event.data?.type === "boss-selection") setSelection(event.data.selection);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [post]);

  useEffect(() => {
    latest.current = draft;
    post("boss-draft", { edits: draft });
  }, [draft, post]);

  useEffect(() => {
    previewing.current = preview;
    post("boss-mode", { preview });
  }, [preview, post]);

  useEffect(() => {
    try {
      if (dirty) sessionStorage.setItem(draftKey, JSON.stringify({ revision: base.revision, edits: draft }));
      else sessionStorage.removeItem(draftKey);
    } catch {
      // The in-memory draft stays open if browser storage is unavailable.
    }
  }, [base.revision, dirty, draft]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(item) {
    setDraft((before) => {
      const next = before.filter((entry) => fieldKey(entry) !== fieldKey(item));
      if (item.value !== item.original) next.push(item);
      return next;
    });
    setSelection((before) => before && ({ ...before, fields: before.fields.map((field) => fieldKey(field) === fieldKey(item) ? item : field) }));
    setMessage("");
  }

  function open(path) {
    if (!localPage(path)) return;
    setSelection(null);
    setCredentialEditor(null);
    setPage(path);
    setFragment("");
  }

  async function publish() {
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/boss/content", {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ revision: base.revision, edits: draft }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "Publishing failed.");
        return;
      }
      setBase(result);
      setDraft(result.edits);
      setMessage("Published to your portfolio.");
    } catch {
      setMessage("Publishing failed. Your draft is still open.");
    } finally {
      setPending(false);
    }
  }

  async function signOut() {
    if (dirty && !window.confirm("Discard your unpublished changes and sign out?")) return;
    const response = await fetch("/api/boss/session", { method: "DELETE" }).catch(() => null);
    if (response?.ok) {
      try { sessionStorage.removeItem(draftKey); } catch {}
      location.replace("/for-boss");
    }
    else setMessage("Sign-out failed. Try again.");
  }

  const selectedLink = selection?.fields.find((item) => item.field === "href")?.value;

  return (
    <div className="boss-page boss-workspace">
      <header className="boss-toolbar">
        <strong>For Boss</strong>
        <label>Page<select aria-label="Page" value={page} onChange={(event) => open(event.target.value)}>
          {pageGroups.map(({ label, pages }) => <optgroup key={label} label={label}>
            {pages.map(([url, title]) => <option key={url} value={url}>{title}</option>)}
          </optgroup>)}
          {!pageGroups.some(({ pages }) => pages.some(([url]) => url === page)) && <option value={page}>{page}</option>}
        </select></label>
        <button type="button" onClick={() => setMobile(!mobile)} aria-pressed={mobile}>{mobile ? "Desktop view" : "Mobile view"}</button>
        <button type="button" aria-pressed={preview} onClick={() => {
          setPreview(!preview);
          setSelection(null);
          setCredentialEditor(null);
        }}>{preview ? "Return to editing" : "Preview as viewer"}</button>
        <a className="boss-live-link" href={page} target="_blank" rel="noopener noreferrer">Open live page</a>
        <button type="button" disabled={preview} onClick={() => post("boss-page-style")}>Page style</button>
        <button type="button" disabled={!dirty || pending} onClick={() => {
          setDraft(base.edits);
          setSelection(null);
          setCredentialEditor(null);
          setMessage("Draft discarded.");
        }}>Discard draft</button>
        <button type="button" className="button primary" disabled={!dirty || pending} onClick={publish}>{pending ? "Publishing…" : "Publish"}</button>
        <button type="button" onClick={signOut}>Sign out</button>
        <span role="status">{message || (dirty ? "Unpublished changes" : "All changes published")}</span>
      </header>
      <div className={preview ? "boss-editor boss-viewer-preview" : "boss-editor"}>
        <div className="boss-canvas">
          <iframe key={page} ref={frame} title={preview ? "Viewer preview of draft" : "Portfolio visual editor"} className={mobile ? "boss-mobile" : ""}
            src={`${page}?boss-preview=1${fragment}`} onLoad={() => {
              post("boss-draft", { edits: latest.current });
              post("boss-mode", { preview: previewing.current });
            }} />
        </div>
        <aside hidden={preview} className="boss-inspector" aria-label="Element settings" aria-busy={pending}>
          {page === "/credentials" && (
            <div className="boss-credential-actions">
              <button type="button" disabled={pending} onClick={() => setCredentialEditor({ key: "new" })}>Add credential</button>
              {credential && <button type="button" disabled={pending} onClick={() => setCredentialEditor({ key: credential.id, record: credential })}>Edit credential details</button>}
            </div>
          )}
          {credentialEditor ? <CredentialEditor key={credentialEditor.key} record={credentialEditor.record}
            onClose={() => setCredentialEditor(null)} onSave={(edit) => {
              setDraft((before) => [...before.filter((item) => fieldKey(item) !== fieldKey(edit)), edit]);
              setCredentialEditor(null);
              setSelection(null);
              setMessage("");
            }} /> : <>
          <h2>{selection ? `Edit ${selection.label}` : "Element settings"}</h2>
          {!selection && <p>Select text, an image, a link, or a section in the page to edit it.</p>}
          {selection && (
            <fieldset disabled={pending}>
              <button type="button" onClick={() => post("boss-select-parent")}>Select parent element</button>
              {localPage(selectedLink) && <button type="button" onClick={() => open(selectedLink)}>Open linked page</button>}
              {selection.fields.filter((item) => !Object.hasOwn(editableStyles, item.field)).map((item) =>
                <Field key={fieldKey(item)} item={item} onChange={change} />)}
              <details>
                <summary>Style and layout</summary>
                {selection.fields.filter((item) => Object.hasOwn(editableStyles, item.field)).map((item) =>
                  <Field key={fieldKey(item)} item={item} onChange={change} />)}
              </details>
            </fieldset>
          )}
          </>}
        </aside>
      </div>
    </div>
  );
}
