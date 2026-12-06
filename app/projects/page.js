import { personalData } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import { ProjectCards } from "../ui/project-cards";

export const metadata = {
  title: "Projects",
  description: "Case studies and demos in language tools, full-stack applications, and computer vision by Probal Dhali.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const engineeringSlugs = ["nexpro", "nexshelf", "nexroad"];
  const mlSlugs = ["face-recognition-research", "attendance-system"];
  const engineering = projectsData.filter((project) => engineeringSlugs.includes(project.slug));
  const machineLearning = mlSlugs.map((slug) => projectsData.find((project) => project.slug === slug));
  const additional = projectsData.filter((project) => !project.archived && !engineeringSlugs.includes(project.slug) && !mlSlugs.includes(project.slug));
  const archived = projectsData.filter((project) => project.archived);

  return (
    <div className="shell section">
      <header className="page-intro">
        <h1>Projects</h1>
        <p>Explore my work in programming languages, local-first web apps, backend workflows, and computer vision.</p>
        <a className="text-link" href={personalData.github}>View GitHub profile <span className="arrow up" aria-hidden="true" /></a>
      </header>
      <section aria-labelledby="case-studies">
        <h2 className="compact-heading" id="case-studies">Engineering case studies</h2>
        <ProjectCards projects={engineering} />
      </section>
      <section className="archive-section" aria-labelledby="ml-heading">
        <h2 className="compact-heading" id="ml-heading">Applied ML and computer vision</h2>
        <ProjectCards projects={machineLearning} />
      </section>
      <section className="archive-section" aria-labelledby="additional-heading">
        <h2 className="compact-heading" id="additional-heading">More applications and prototypes</h2>
        <ProjectCards projects={additional} />
      </section>
      <section className="archive-section" aria-labelledby="archive-heading">
        <h2 className="compact-heading" id="archive-heading">Other repositories</h2>
        <ProjectCards projects={archived} />
      </section>
    </div>
  );
}
