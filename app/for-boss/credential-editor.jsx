"use client";

import { useState } from "react";
import { credentialFields } from "@/utils/boss/credentials";
import { validEdits } from "@/utils/boss/content";

export default function CredentialEditor({ record, onSave, onClose }) {
  const [error, setError] = useState("");

  function save(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const id = record?.id || `custom-${crypto.randomUUID()}`;
    const value = JSON.stringify({
      id, ...Object.fromEntries(Object.entries(fields).filter(([, value]) => value.trim())),
      skills: fields.skills.split("\n").map((skill) => skill.trim()).filter(Boolean),
    });
    const edit = { page: "/credentials", target: id, field: "credential", original: "", value };
    if (!validEdits([edit])) {
      setError("Check the required fields, dates, and image or document URLs.");
      return;
    }
    onSave(edit);
  }

  return (
    <form className="boss-credential-form" onSubmit={save}>
      <h2>{record ? "Edit credential details" : "Add credential"}</h2>
      <label>Type<select name="type" defaultValue={record?.type || "certificate"}>
        <option value="certificate">Certificate</option><option value="badge">Badge</option>
      </select></label>
      {Object.entries(credentialFields).map(([key, label]) => (
        <label key={key}>{label}
          {["description", "skills"].includes(key) ? <textarea name={key} rows={3} defaultValue={key === "skills" ? record?.skills?.join("\n") : record?.[key]} />
            : <input name={key} type={["issued", "expires"].includes(key) ? "date" : "text"} defaultValue={record?.[key]} required={["title", "issuer", "topic", "kind"].includes(key)} />}
        </label>
      ))}
      <button className="button primary" type="submit">Apply to draft</button>
      <button type="button" onClick={onClose}>Close credential editor</button>
      {record && <button type="button" onClick={() => {
        if (window.confirm("Remove this credential from the draft?")) {
          onSave({ page: "/credentials", target: record.id, field: "credential", original: "", value: "" });
        }
      }}>Remove credential from draft</button>}
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
