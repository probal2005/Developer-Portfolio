import Image from "next/image";
import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";

export const metadata = {
  title: "About",
  description: "Education, technical skills, and independent work by Probal Dhali, a CSE (AI/ML) student at Chandigarh University.",
  alternates: { canonical: "/about" },
};

const skills = [
  ["AI and computer vision", "Python, OpenCV, PyTorch", "/projects/attendance-system", "Face recognition attendance"],
  ["Front-end development", "JavaScript, TypeScript, React, Next.js, HTML, CSS", "/projects/nexos", "NexOS"],
  ["Language tooling", "Lexing, parsing, interpreter design, command-line interfaces", "/projects/nexpro", "NexPro"],
];

export default function AboutPage() {
  return (
    <div className="shell section">
      <section className="profile-layout" aria-labelledby="about-heading">
        <div className="page-intro">
          <h1 id="about-heading">About me</h1>
          <p>I’m Probal Dhali, a Computer Science and Engineering student specializing in AI and machine learning at Chandigarh University.</p>
          <p>My independent work spans computer vision, language tooling, and user interfaces. I’ve built a webcam attendance prototype, a language for validating data, and a browser-based desktop environment.</p>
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
        </section>
      </div>
    </div>
  );
}
