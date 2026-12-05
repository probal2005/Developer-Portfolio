import Link from "next/link";

export default function NotFound() {
  return <section className="shell section"><h1>Page not found</h1><p><Link className="text-link" href="/">Back to the portfolio →</Link></p></section>;
}
