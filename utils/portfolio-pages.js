import { featuredArticles } from "./articles";
import { projectsData } from "./data/projects-data";

export const portfolioPageGroups = [
  {
    label: "Main pages",
    pages: [
      ["/", "Home"], ["/about", "About"], ["/projects", "Projects"],
      ["/credentials", "Credentials"], ["/blog", "Writing"], ["/contact", "Contact"],
    ],
  },
  { label: "Project pages", pages: projectsData.map(({ slug, name }) => [`/projects/${slug}`, name]) },
  { label: "Articles", pages: featuredArticles.map(({ localSlug, title }) => [`/blog/${localSlug}`, title]) },
];
