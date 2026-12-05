import Image from "next/image";
import Link from "next/link";

export function ArticleCards({ articles, heading: Heading = "h3" }) {
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <article className="article-card" id={`article-card-${article.id}`} key={article.id}>
          {article.cover && <div className="article-image"><Image src={article.cover} alt="" fill sizes="(max-width: 720px) 95vw, 560px" /></div>}
          <div className="article-content">
            <p className="article-meta">{article.readable_publish_date}{article.reading_time_minutes ? ` · ${article.reading_time_minutes} min read` : ""}</p>
            <Heading>{article.localSlug ? (
              <Link href={`/blog/${article.localSlug}`}>{article.title}</Link>
            ) : (
              <a href={article.url}>{article.title} <span className="arrow up" aria-hidden="true" /></a>
            )}</Heading>
            <p>{article.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export const devProfile = "https://dev.to/probal_dhali_f7d15eac866a";
