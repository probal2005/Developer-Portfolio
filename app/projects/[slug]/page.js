import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "@/utils/data/projects-data";
import { ProjectMedia } from "../../ui/project-cards";

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.name, description: project.description, images: [project.images?.[0]?.[0] || "/social.png"] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projectsData.findIndex((item) => item.slug === slug);
  const project = projectsData[index];
  if (!project) notFound();

  const next = projectsData[index + 1];
  const gallery = project.images?.slice(1) || [];

  return (
    <article className="shell section">
      <Link className="text-link back-link" href="/projects">← All projects</Link>
      <header className="page-intro">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <div className="hero-actions">
          <a className="button primary" href={project.code}>View source <span className="arrow up" aria-hidden="true" /></a>
          {project.demo && <a className="button secondary" href={project.demo}>Open live demo <span className="arrow up" aria-hidden="true" /></a>}
        </div>
      </header>
      {!project.archived && (
        <figure className="lead-figure">
          <ProjectMedia project={project} hero />
          {project.images?.[0][2] && <figcaption>{project.images[0][2]}</figcaption>}
        </figure>
      )}
      <div className="case-layout">
        <div className="case-body">
          {project.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
          {project.archived && <Link className="text-link" href="/projects/javascript-projects">Browse the JavaScript Projects collection <span className="arrow right" aria-hidden="true" /></Link>}
        </div>
        <aside className="skills-panel" aria-label="Project information">
          <h2>Project information</h2>
          <dl>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Technologies</dt><dd>{project.tools.join(", ")}</dd></div>
          </dl>
          {project.evidence && (
            <div className="project-evidence">
              <h3>Verify this work</h3>
              <ul>{project.evidence.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
            </div>
          )}
        </aside>
      </div>
      {gallery.length > 0 && (
        <section className="preview-section" aria-labelledby="preview-heading">
          <h2 className="compact-heading" id="preview-heading">Project gallery</h2>
          {gallery.map(([src, alt, caption]) => <figure key={src}><div className="gallery-image"><Image src={src} alt={alt} fill sizes="(max-width: 720px) 95vw, 1050px" /></div><figcaption>{caption}</figcaption></figure>)}
        </section>
      )}
      {next && <div className="next-project"><Link className="text-link" href={`/projects/${next.slug}`}>Next project · {next.name} <span className="arrow right" aria-hidden="true" /></Link></div>}
    </article>
  );
}
