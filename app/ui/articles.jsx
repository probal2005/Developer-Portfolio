export function ArticleCards({ articles, heading: Heading = "h3" }) {
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <article className="article-card" key={article.id}>
          <p className="article-meta">{article.readable_publish_date}{article.reading_time_minutes ? ` · ${article.reading_time_minutes} min read` : ""}</p>
          <Heading><a href={article.url}>{article.title} <span className="arrow up" aria-hidden="true" /></a></Heading>
          <p>{article.description}</p>
        </article>
      ))}
    </div>
  );
}

export const devProfile = "https://dev.to/probal_dhali_f7d15eac866a";
