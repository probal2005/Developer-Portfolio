import Image from "next/image";
import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";

export const metadata = {
  title: "About",
  description: "Education, technical skills, and independent work by Probal Dhali, a CSE (AI/ML) student at Chandigarh University.",
  alternates: { canonical: "/about" },
};

const skills = [
  ["AI and computer vision", "Python, OpenCV, PyTorch", "/projects/face-recognition-research", "Synthetic fairness evaluation"],
  ["Web interfaces and offline data", "TypeScript, React, Vite, IndexedDB, service workers", "/projects/nexshelf", "NexShelf"],
  ["Backend workflows", "Supabase, PostgreSQL, Realtime", "/projects/nexroad", "NexRoad"],
  ["Serverless APIs and storage", "Cloudflare Workers, Cloudflare D1, SQLite", "/projects/stockpilot", "StockPilot"],
  ["Language tooling", "Lexing, parsing, interpreter design, command-line interfaces", "/projects/nexpro", "NexPro"],
];

export default function AboutPage() {
  return (
    <div className="shell section">
      <section className="profile-layout" aria-labelledby="about-heading">
        <div className="page-intro">
          <h1 id="about-heading">About me</h1>
          <p>I’m Probal Dhali, a Computer Science and Engineering student specializing in AI and machine learning at Chandigarh University.</p>
          <p>I build software around practical workflows. NexPro makes data rules runnable, NexShelf keeps a personal library usable offline, and NexRoad explores how a service booking moves between customer, technician, and administrator dashboards.</p>
          <div className="hero-actions">
            <a className="button primary" href={personalData.resume}>View résumé <span className="arrow up" aria-hidden="true" /></a>
            <Link className="button secondary" href="/contact">Get in touch</Link>
          </div>
        </div>
        <figure className="profile-photo">
          <Image src="/profile.jpeg" alt="Portrait of Probal Dhali" fill preload sizes="(max-width: 720px) 90vw, 370px" />
        </figure>
      </section>
      <div className="background-grid">
        <section className="skills-panel" id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <div className="education"><strong>B.E. in CSE (AI/ML)</strong><span>Chandigarh University, Punjab, India · 2024–present</span></div>
        </section>
        <section className="skills-panel" id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Technical skills</h2>
          <dl>{skills.map(([area, tools, url, project]) => <div key={area}><dt>{area}</dt><dd>{tools} · <Link href={url}>{project}</Link></dd></div>)}</dl>
          <p><Link className="text-link" href="/credentials#credential-skills">Skills from certifications and badges <span className="arrow right" aria-hidden="true" /></Link></p>
        </section>
      </div>
    </div>
  );
}
