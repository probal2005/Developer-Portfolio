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
    title: "Building my developer portfolio with Next.js",
    url: "https://dev.to/probal_dhali_f7d15eac866a/i-built-my-developer-portfolio-with-nextjs-heres-what-i-learned-18d0",
    description: "Notes on the choices and lessons behind the original portfolio.",
    readable_publish_date: "Aug 10",
    reading_time_minutes: 4,
  },
  {
    id: 4351289,
    title: "Building NexPro, my own programming language",
    url: "https://dev.to/probal_dhali_f7d15eac866a/i-built-my-own-programming-language-from-scratch-meet-nexpro-19kn",
    description: "How NexPro went from a language idea to a working interpreter.",
    readable_publish_date: "Aug 9",
    reading_time_minutes: 6,
  },
];
