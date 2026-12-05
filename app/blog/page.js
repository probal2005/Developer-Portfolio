import { featuredArticles, getArticles } from "@/utils/articles";
import { ArticleCards, devProfile } from "../ui/articles";

export const revalidate = 3600;

export const metadata = {
  title: "Writing",
  description: "Project notes and articles on software development, Python, and AI by Probal Dhali.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Writing | Probal Dhali", url: "/blog", images: ["/social.png"] },
};

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <section className="shell section writing-page" aria-labelledby="writing-title">
      <div className="section-heading">
        <div><p className="eyebrow">Writing</p><h1 id="writing-title">All articles</h1></div>
        <a className="text-link" href={devProfile}>Find me on DEV <span className="arrow up" aria-hidden="true" /></a>
      </div>
      {!articles.length && <p>Showing selected articles while the full feed is unavailable.</p>}
      <ArticleCards articles={[...featuredArticles, ...articles.filter((article) => !featuredArticles.some(({ id }) => id === article.id))]} heading="h2" />
    </section>
  );
}
