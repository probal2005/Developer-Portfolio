import { personalData } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import { ProjectCards } from "../ui/project-cards";

export const metadata = {
  title: "Projects",
  description: "Case studies and demos in computer vision, programming languages, and front-end development by Probal Dhali.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const active = projectsData.filter((project) => !project.archived);
  const archived = projectsData.filter((project) => project.archived);

  return (
    <div className="shell section">
      <header className="page-intro">
        <h1>Projects</h1>
        <p>Explore the decisions, source code, and working examples behind my computer vision, Python, and web projects.</p>
        <a className="text-link" href={personalData.github}>View GitHub profile <span className="arrow up" aria-hidden="true" /></a>
      </header>
      <section aria-labelledby="case-studies">
        <h2 className="compact-heading" id="case-studies">Case studies</h2>
        <ProjectCards projects={active} />
      </section>
      <section className="archive-section" aria-labelledby="archive-heading">
        <h2 className="compact-heading" id="archive-heading">Other repositories</h2>
        <ProjectCards projects={archived} />
      </section>
    </div>
  );
}
