import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredArticles } from "@/utils/articles";

export function generateStaticParams() {
  return featuredArticles.map(({ localSlug }) => ({ slug: localSlug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = featuredArticles.find(({ localSlug }) => localSlug === slug);
  if (!article) return {};
  return { title: article.title, description: article.description, alternates: { canonical: `/blog/${slug}` }, openGraph: { images: [article.cover] } };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = featuredArticles.find(({ localSlug }) => localSlug === slug);
  if (!article) notFound();

  return (
    <article className="shell section">
      <Link className="text-link back-link" href="/blog">← All articles</Link>
      <header className="page-intro">
        <p className="eyebrow">Project notes</p>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
      </header>
      <div className="article-banner"><Image src={article.cover} alt="" fill preload sizes="(max-width: 720px) 95vw, 1160px" /></div>
      <div className="case-body article-body">
        {article.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        <a className="button primary" href={article.url}>Read the original on DEV <span className="arrow up" aria-hidden="true" /></a>
      </div>
    </article>
  );
}
