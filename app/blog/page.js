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

  const archive = articles.filter((article) => !featuredArticles.some(({ id }) => id === article.id));

  return (
    <section className="shell section writing-page" aria-labelledby="writing-title">
      <div className="section-heading">
        <h1 id="writing-title">Engineering notes</h1>
        <a className="text-link" href={devProfile}>Find me on DEV <span className="arrow up" aria-hidden="true" /></a>
      </div>
      <ArticleCards articles={featuredArticles} heading="h2" />
      {archive.length > 0 && (
        <details className="writing-archive">
          <summary>More writing on DEV ({archive.length})</summary>
          <ArticleCards articles={archive} heading="h2" />
        </details>
      )}
    </section>
  );
}
