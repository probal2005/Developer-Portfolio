import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { featuredProjects } from "@/utils/data/projects-data";
import { featuredArticles } from "@/utils/articles";
import { ArticleCards } from "./ui/articles";
import Image from "next/image";
import { ProjectCards } from "./ui/project-cards";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Probal Dhali | Software Engineering & Applied ML",
    description: "Explore NexPro, a runnable programming language, plus web engineering and applied ML case studies.",
    images: ["/social.png"],
  },
  twitter: { card: "summary_large_image", images: ["/social.png"] },
};

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> Software engineering · CSE (AI/ML) student</p>
          <h1 id="hero-title">Hi, I’m Probal<span>.</span></h1>
          <p className="hero-description">I build developer tools and web applications. My flagship project is NexPro, a programming language for data validation and business rules.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects/nexpro">See how NexPro works <span className="arrow right" aria-hidden="true" /></Link>
            <a className="button secondary" href={personalData.resume}>View résumé <span className="arrow up" aria-hidden="true" /></a>
          </div>
        </div>
        <article className="flagship-card" aria-labelledby="flagship-title">
          <div className="flagship-art">
            <Image src="/writing/nexpro.webp" alt="NexPro illustration showing an editor and the interpreter stages" fill sizes="(max-width: 720px) 92vw, 470px" preload />
          </div>
          <div className="flagship-content">
            <h2 id="flagship-title">NexPro</h2>
            <p>A Python interpreter, CLI, and browser playground. Try a bill split and see how exact decimal arithmetic keeps the shares reconciled.</p>
            <div className="flagship-links">
              <a className="text-link" href="https://nexpro-playground.vercel.app/projects/bill-splitter/">Run the Bill Splitter</a>
              <a className="text-link" href="https://github.com/probal2005/NexPro#development">Source and test instructions</a>
            </div>
          </div>
        </article>
      </section>

      <section className="projects-band" id="projects" aria-labelledby="projects-title">
        <div className="shell section">
          <div className="section-heading" id="experience">
            <h2 id="projects-title">More engineering work</h2>
            <Link className="text-link" href="/projects">All projects <span className="arrow right" aria-hidden="true" /></Link>
          </div>
          <ProjectCards projects={featuredProjects.filter(({ slug }) => slug !== "nexpro")} />
        </div>
      </section>
      <section className="shell section research-highlight" aria-labelledby="research-title">
        <div>
          <p className="eyebrow">Applied machine learning</p>
          <h2 id="research-title">Evaluating a fairness metric</h2>
          <p>I used a synthetic PyTorch experiment to test how group accuracy and accuracy gaps are reported. The case study shows the protocol, the plotted results, and what a controlled comparison would require.</p>
        </div>
        <Link className="text-link" href="/projects/face-recognition-research">Read the ML case study <span className="arrow right" aria-hidden="true" /></Link>
      </section>
      <section className="shell section" id="blogs" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Engineering notes</h2>
          <Link className="text-link" href="/blog">All articles <span className="arrow right" aria-hidden="true" /></Link>
        </div>
        <ArticleCards articles={featuredArticles} />
      </section>
      <div className="projects-band">
        <div className="shell home-links">
          <div id="about">
            <h2>About me</h2>
            <p>I’m studying Computer Science and Engineering (AI/ML) at Chandigarh University.</p>
            <Link className="text-link" href="/about">More about me <span className="arrow right" aria-hidden="true" /></Link>
            <div className="home-link-pair"><Link id="education" href="/about#education">Education</Link><Link id="skills" href="/about#skills">Skills</Link></div>
          </div>
          <div id="contact">
            <h2>Get in touch</h2>
            <p>I’m interested in software engineering and applied AI/ML internships.</p>
            <Link className="text-link" href="/contact">Contact me <span className="arrow right" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </>
  );
}
