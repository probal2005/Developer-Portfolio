import Image from "next/image";
import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import { featuredArticles } from "@/utils/articles";
import { ArticleCards } from "./ui/articles";
import ContactForm from "./ui/contact-form";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Probal Dhali | AI/ML & Software Development",
    description: "Selected work in computer vision, Python, and web development.",
    images: ["/social.png"],
  },
  twitter: { card: "summary_large_image", images: ["/social.png"] },
};

const featuredProjects = [
  {
    id: 7,
    category: "Computer vision",
    name: "Face recognition attendance",
    summary: "A Python and OpenCV project that recognizes faces from a webcam and records attendance by date.",
    details: "The project uses a Haar cascade for detection and LBPH for recognition. It records each student once per day and exports attendance as CSV.",
    tools: ["Python", "OpenCV", "Face recognition"],
    visual: "vision",
  },
  {
    id: 1,
    category: "Language tooling",
    name: "NexPro",
    summary: "A programming language built in Python for validating data, expressing business rules, and building browser tools.",
    details: "Run .pa programs in the playground or the CLI. The repository includes example programs, a language reference, and tests.",
    tools: ["Python", "Interpreter", "CLI"],
    visual: "language",
  },
  {
    id: 4,
    category: "Front-end prototype",
    name: "NexOS",
    summary: "A browser-based desktop interface with a taskbar, widgets, and draggable application windows.",
    details: "The demo recreates desktop interactions in the browser, including a start menu, resizable windows, and an assistant panel.",
    tools: ["JavaScript", "HTML", "CSS"],
    visual: "systems",
  },
];

const skillGroups = [
  ["AI & computer vision", "Python, OpenCV, face recognition"],
  ["Web development", "JavaScript, TypeScript, React, Next.js, HTML, CSS"],
  ["Developer tools", "Git, Docker, PostgreSQL, MongoDB"],
];

function ProjectVisual({ type }) {
  if (type === "vision") {
    return (
      <div className="project-visual vision" aria-hidden="true">
        <div className="vision-target"><i /><i /><i /><i /><span /><b /></div>
        <div className="visual-caption">CAMERA INPUT <span>→</span> ATTENDANCE RECORD</div>
      </div>
    );
  }
  if (type === "language") {
    return (
      <div className="project-visual language" aria-hidden="true">
        <div className="terminal">
          <div className="terminal-top"><i /><i /><i /><span>NEXPRO</span></div>
          <div className="terminal-body"><span>01</span> tokens <br /><span>02</span> syntax tree <br /><span>03</span> evaluate <b>_</b></div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-visual systems">
      <Image src="/nexos.webp" alt="NexOS desktop showing its taskbar, widgets, and open app windows" fill sizes="(max-width: 720px) 90vw, 380px" />
    </div>
  );
}

function FeaturedCard({ project }) {
  const links = projectsData.find(({ id }) => id === project.id);

  return (
    <article className="project-card">
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <details className="project-details"><summary>Project details</summary><p>{project.details}</p></details>
        <a className="text-link" href={links.code} aria-label={`View source for ${project.name}`}>View source <span className="arrow up" aria-hidden="true" /></a>
        {links.demo && <a className="text-link demo-link" href={links.demo}>Live demo <span className="arrow up" aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

export default function Home() {
  const moreProjects = projectsData.filter(({ id }) => !featuredProjects.some((project) => project.id === id));

  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> CSE student · AI & machine learning</p>
          <h1 id="hero-title">Hi, I’m Probal<span>.</span></h1>
          <p className="hero-description">I build computer vision projects, Python tools, and web applications.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View projects <span className="arrow down" aria-hidden="true" /></a>
            <a className="button secondary" href={personalData.resume}>View résumé <span className="arrow up" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-terminal">
          <div className="hero-terminal-bar"><span aria-hidden="true"><i /><i /><i /></span><span>probal.ts</span></div>
          <pre><code><span className="code-keyword">const</span>{' developer = {\n  name: '}<span className="code-string">&quot;Probal Dhali&quot;</span>{',\n  focus: [\n    '}<span className="code-string">&quot;Computer vision&quot;</span>{',\n    '}<span className="code-string">&quot;Python tooling&quot;</span>{',\n    '}<span className="code-string">&quot;Web development&quot;</span>{',\n  ],\n};'}</code></pre>
        </div>
      </section>

      <section className="projects-band" id="projects" aria-labelledby="projects-title">
        <div className="shell section">
          <div className="section-heading">
            <div><p className="eyebrow">Portfolio</p><h2 id="projects-title">Selected projects</h2></div>
            <a className="text-link" href={personalData.github}>Explore GitHub <span className="arrow up" aria-hidden="true" /></a>
          </div>
          <div className="project-grid">{featuredProjects.map((project) => <FeaturedCard key={project.id} project={project} />)}</div>
          <details className="more-projects">
            <summary>More projects</summary>
            <ul>
              {moreProjects.map((project) => (
                <li key={project.id}>
                  <div><h3>{project.name}</h3><p>{project.description}</p></div>
                  <div className="more-links">
                    <a className="text-link" href={project.code} aria-label={`View source for ${project.name}`}>Source <span className="arrow up" aria-hidden="true" /></a>
                    {project.demo && <a className="text-link" href={project.demo} aria-label={`Demo for ${project.name}`}>Demo <span className="arrow up" aria-hidden="true" /></a>}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="shell section about-grid" id="about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">Background</p>
          <h2 id="about-title">About me</h2>
          <p>I’m pursuing a bachelor’s degree in Computer Science and Engineering with a focus on AI and machine learning at Chandigarh University. My independent work spans computer vision, programming language tooling, and web development.</p>
          <div className="about-profile">
            <Image src="/profile.jpeg" alt="" width={48} height={48} />
            <strong>Probal Dhali</strong>
          </div>
          <div className="education" id="education"><strong>B.E. in CSE (AI/ML)</strong><span>Chandigarh University · 2024–present</span></div>
        </div>
        <div className="skills-panel" id="skills">
          <h3>Tools I work with</h3>
          <dl>{skillGroups.map(([category, tools]) => <div key={category}><dt>{category}</dt><dd>{tools}</dd></div>)}</dl>
        </div>
      </section>

      <section className="shell section writing-section" id="blogs" aria-labelledby="writing-title">
        <div className="section-heading">
          <div><p className="eyebrow">Build notes</p><h2 id="writing-title">Writing</h2></div>
          <Link className="text-link" href="/blog">All articles <span className="arrow right" aria-hidden="true" /></Link>
        </div>
        <ArticleCards articles={featuredArticles} />
      </section>

      <section className="contact-band" id="contact" aria-labelledby="contact-title">
        <div className="shell section contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>Get in touch about AI/ML internships, software development opportunities, or project collaborations.</p>
            <div className="contact-links">
              <a href={`mailto:${personalData.email}`}>Email me <span className="arrow up" aria-hidden="true" /></a>
              <a href={personalData.linkedIn}>LinkedIn <span className="arrow up" aria-hidden="true" /></a>
              <a href={personalData.github}>GitHub <span className="arrow up" aria-hidden="true" /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
