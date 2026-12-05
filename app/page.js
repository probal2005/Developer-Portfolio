import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { featuredProjects } from "@/utils/data/projects-data";
import { featuredArticles } from "@/utils/articles";
import { ArticleCards } from "./ui/articles";
import { ProjectCards } from "./ui/project-cards";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Probal Dhali | AI/ML & Software Development",
    description: "Selected work in programming languages, full-stack applications, and computer vision.",
    images: ["/social.png"],
  },
  twitter: { card: "summary_large_image", images: ["/social.png"] },
};

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> CSE student · AI & machine learning</p>
          <h1 id="hero-title">Hi, I’m Probal<span>.</span></h1>
          <p className="hero-description">I build programming tools, offline-first web apps, and computer vision projects.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects">View projects <span className="arrow right" aria-hidden="true" /></Link>
            <a className="button secondary" href={personalData.resume}>View résumé <span className="arrow up" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-terminal">
          <div className="hero-terminal-bar"><span aria-hidden="true"><i /><i /><i /></span><span>probal.ts</span></div>
          <pre><code><span className="code-keyword">const</span>{' developer = {\n  name: '}<span className="code-string">&quot;Probal Dhali&quot;</span>{',\n  focus: [\n    '}<span className="code-string">&quot;Computer vision&quot;</span>{',\n    '}<span className="code-string">&quot;Language tooling&quot;</span>{',\n    '}<span className="code-string">&quot;Full-stack apps&quot;</span>{',\n  ],\n};'}</code></pre>
        </div>
      </section>

      <section className="projects-band" id="projects" aria-labelledby="projects-title">
        <div className="shell section">
          <div className="section-heading" id="experience">
            <h2 id="projects-title">Selected projects</h2>
            <Link className="text-link" href="/projects">All projects <span className="arrow right" aria-hidden="true" /></Link>
          </div>
          <ProjectCards projects={featuredProjects} />
        </div>
      </section>
      <section className="shell section" id="blogs" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Selected writing</h2>
          <Link className="text-link" href="/blog">All articles <span className="arrow right" aria-hidden="true" /></Link>
        </div>
        <ArticleCards articles={featuredArticles} />
      </section>
      <div className="projects-band">
        <div className="shell home-links">
          <div id="about">
            <h2>About me</h2>
            <p>I’m a CSE (AI/ML) student at Chandigarh University.</p>
            <Link className="text-link" href="/about">More about me <span className="arrow right" aria-hidden="true" /></Link>
            <div className="home-link-pair"><Link id="education" href="/about#education">Education</Link><Link id="skills" href="/about#skills">Skills</Link></div>
          </div>
          <div id="contact">
            <h2>Get in touch</h2>
            <p>For internships, software development, or project collaborations.</p>
            <Link className="text-link" href="/contact">Contact me <span className="arrow right" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </>
  );
}
