import { Link } from "react-router-dom";

import type { Article } from "../../data/notes";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="border border-line bg-surface p-6">
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
          {article.category}
        </p>
        <span className="rounded-sm border border-line px-2 py-1 text-xs text-muted">
          {article.status}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{article.title}</h3>
      <p className="mt-3 leading-7 text-muted">{article.summary}</p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        <span>{article.publicationDate || "Publication date pending"}</span>
        <span>{article.readingTime}</span>
      </div>
      <Link
        to={`/notes/${article.slug}`}
        className="mt-6 inline-block text-sm font-medium text-accent hover:text-accent-dark"
      >
        Read {article.status === "Draft" ? "draft" : "article"}
      </Link>
    </article>
  );
}
