import { personalData } from "./data/personal-data";

export async function getArticles() {
  try {
    const url = new URL("https://dev.to/api/articles");
    url.searchParams.set("username", personalData.devUsername);
    url.searchParams.set("per_page", "100");
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) return [];
    const articles = await response.json();
    return Array.isArray(articles)
      ? articles.filter((article) => typeof article?.url === "string" && article.url.startsWith("https://dev.to/") && article.title)
      : [];
  } catch {
    return [];
  }
}

export const featuredArticles = [
  {
    id: 4358938,
    localSlug: "building-my-developer-portfolio",
    cover: "/writing/portfolio.webp",
    sections: [
      ["Planning the portfolio", "The original site put projects, background, writing, and contact on one page. Its terminal panels reflected the kind of work I wanted to present."],
      ["Building with Next.js", "Next.js separates route rendering from interactive components such as the mobile menu and contact form. Shared components keep navigation and typography consistent across the pages."],
      ["What changed later", "The portfolio now has dedicated case studies, an About page, and a Contact page. The original article documents the first build and the decisions that led to it."],
    ],
    title: "Building my developer portfolio with Next.js",
    url: "https://dev.to/probal_dhali_f7d15eac866a/i-built-my-developer-portfolio-with-nextjs-heres-what-i-learned-18d0",
    description: "Notes on the choices and lessons behind the original portfolio.",
    readable_publish_date: "Aug 10",
    reading_time_minutes: 4,
  },
  {
    id: 4351289,
    localSlug: "building-nexpro",
    cover: "/writing/nexpro.webp",
    sections: [
      ["From syntax to execution", "A lexer reads source text as tokens. A parser turns those tokens into a structured tree, and the interpreter evaluates that tree."],
      ["Making it usable", "The NexPro repository includes .pa examples, a command-line interface, language documentation, and tests. The browser playground lets readers run a sample without setting up Python."],
    ],
    title: "Building NexPro, my own programming language",
    url: "https://dev.to/probal_dhali_f7d15eac866a/i-built-my-own-programming-language-from-scratch-meet-nexpro-19kn",
    description: "How NexPro went from a language idea to a working interpreter.",
    readable_publish_date: "Aug 9",
    reading_time_minutes: 6,
  },
];
