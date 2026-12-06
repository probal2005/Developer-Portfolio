"use client";

import dynamic from "next/dynamic";

const BossEditor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <div className="boss-page boss-login"><p role="status">Opening the portfolio editor…</p></div>,
});

export default function BossEditorShell(props) {
  return <BossEditor {...props} />;
}
