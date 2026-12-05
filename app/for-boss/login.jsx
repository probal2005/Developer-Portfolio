"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BossLogin() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function signIn(event) {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/boss/session", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input),
      });
      if (!response.ok) {
        const result = await response.json();
        setStatus(result.error || "Sign-in unavailable.");
        return;
      }
      router.refresh();
    } catch {
      setStatus("Sign-in unavailable. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="boss-page boss-login">
      <form onSubmit={signIn}>
        <Link href="/">← Portfolio</Link>
        <h1>For Boss</h1>
        <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
        <button className="button primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
        {status && <p role="alert">{status}</p>}
      </form>
    </div>
  );
}
