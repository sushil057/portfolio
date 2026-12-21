import { Link, useParams } from "react-router-dom";

import { articles, getArticleBySlug } from "../data/notes";
import { getProjectBySlug } from "../data/projects";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { ButtonLink } from "../components/ui/ButtonLink";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;

  usePageMetadata({
    title: article ? article.title : "Note Not Found",
    description: article?.summary ?? "The requested note is not available.",
    type: "article",
  });

  if (!article) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <PageHeading
          eyebrow="Note not found"
          title="This note is not available"
          description="The requested article route does not match an existing note."
        />
        <div className="mt-8">
          <ButtonLink to="/notes">Back to notes</ButtonLink>
        </div>
      </div>
    );
  }

  const relatedArticles = articles.filter((item) =>
    article.relatedArticleSlugs?.includes(item.slug),
  );
  const relatedProjects = article.relatedProjectSlugs
    ?.map((projectSlug) => getProjectBySlug(projectSlug))
    .filter((project) => project !== undefined);

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <Breadcrumbs
            items={[{ label: "Notes", href: "/notes" }, { label: article.title }]}
          />
          <div className="mt-8">
            <PageHeading
              eyebrow={`${article.category} · ${article.status}`}
              title={article.title}
              description={article.summary}
            />
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span>{article.publicationDate || "Publication date pending"}</span>
              <span>{article.readingTime}</span>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        {article.content.map((section, index) => (
          <section key={`${section.heading ?? "section"}-${index}`} className="mb-10">
            {section.heading ? (
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                {section.heading}
              </h2>
            ) : null}
            <div className={section.heading ? "mt-5" : ""}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-5 leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        {relatedProjects?.length ? (
          <section className="border-t border-line pt-10">
            <SectionHeading title="Related projects" />
            <div className="mt-6 flex flex-wrap gap-4">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="text-sm font-medium text-accent hover:text-accent-dark"
                >
                  {project.title}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {relatedArticles.length ? (
          <section className="border-t border-line pt-10">
            <SectionHeading title="Related articles" />
            <div className="mt-6 flex flex-wrap gap-4">
              {relatedArticles.map((item) => (
                <Link
                  key={item.slug}
                  to={`/notes/${item.slug}`}
                  className="text-sm font-medium text-accent hover:text-accent-dark"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}
