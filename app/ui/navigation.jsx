"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/credentials", "Credentials"],
  ["/blog", "Writing"],
  ["/contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="site-header">
      <nav className="shell navigation" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}>
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">P</span>
          Probal Dhali<span className="brand-dot" aria-hidden="true">.</span>
        </Link>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <ul id="main-menu" className={open ? "nav-links open" : "nav-links"}>
          {links.map(([url, label]) => <li key={url}><Link href={url} aria-current={path === url ? "page" : undefined} data-active={path === url || path.startsWith(url + "/")} onClick={() => setOpen(false)}>{label}</Link></li>)}
        </ul>
        <Link className="boss-link" href="/for-boss" rel="nofollow">For Boss</Link>
      </nav>
    </header>
  );
}
