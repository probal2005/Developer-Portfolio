"use client";

import { useState } from "react";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState({ type: "", message: "" });

  async function submit(event) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setPending(true);
    setResult({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(22000),
      });
      const body = await response.json();
      if (!response.ok) {
        setResult({ type: "error", message: body.message || "Message could not be sent. Please use the email link." });
        return;
      }
      form.reset();
      setResult({ type: "success", message: "Thanks. Your message was sent." });
    } catch {
      setResult({ type: "error", message: "Delivery could not be confirmed. You can reach me through the email link." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <div><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></div>
        <div><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      </div>
      <div><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={4} required maxLength={2000} /></div>
      <div hidden><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" autoComplete="off" tabIndex={-1} /></div>
      <button type="submit" className="button primary" disabled={pending}>{pending ? "Sending…" : "Send message"} <span className="arrow up" aria-hidden="true" /></button>
      <p className={`form-status ${result.type}`} role="status">{result.message}</p>
    </form>
  );
}
