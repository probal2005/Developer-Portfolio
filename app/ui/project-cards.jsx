import Image from "next/image";
import Link from "next/link";

export function ProjectMedia({ project, hero = false }) {
  const image = project.images?.[0];

  return (
    <div className={`project-media ${hero ? "media-hero" : ""} ${project.imageStyle || ""}`}>
      {image ? (
        <Image src={image[0]} alt={image[1]} fill preload={hero} sizes={hero ? "(max-width: 720px) 95vw, 1160px" : "(max-width: 720px) 95vw, (max-width: 950px) 48vw, 380px"} />
      ) : project.workflow ? (
        <div className="workflow-visual">
          <span className="workflow-label">Project workflow</span>
          <ol>{project.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      ) : (
        <div className="archive-visual" aria-hidden="true"><span>{'{ }'}</span> JavaScript</div>
      )}
    </div>
  );
}

export function ProjectCards({ projects }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" id={`project-card-${project.slug}`} key={project.slug}>
          <ProjectMedia project={project} />
          <div className="project-content">
            <p className="project-category">{project.category}</p>
            <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
            <p>{project.description}</p>
            <ul className="tags" aria-label="Technologies">{project.tools.slice(0, 3).map((tool) => <li key={tool}>{tool}</li>)}</ul>
            <Link className="text-link" href={`/projects/${project.slug}`} aria-label={`View project details for ${project.name}`}>View project details <span className="arrow right" aria-hidden="true" /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
