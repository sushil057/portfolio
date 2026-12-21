import { useMemo, useState } from "react";

import { articles, noteCategories } from "../data/notes";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { ArticleCard } from "../components/ui/ArticleCard";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";

export function NotesPage() {
  usePageMetadata({
    title: "Notes & Insights",
    description:
      "Technical notes and draft insights about quality assurance, automation, API testing, performance, web development, and digital presence.",
  });

  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return articles.filter(
      (article) =>
        (categoryFilter === "All categories" || article.category === categoryFilter) &&
        (!normalizedQuery ||
          article.title.toLowerCase().includes(normalizedQuery) ||
          article.summary.toLowerCase().includes(normalizedQuery)),
    );
  }, [categoryFilter, searchQuery]);

  const publishedArticles = filteredArticles.filter((article) => article.status === "Published");
  const draftNotes = filteredArticles.filter((article) => article.status === "Draft");

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Notes & insights"
            title="Technical notes from practical work and learning"
            description="A lightweight collection of published articles and draft notes."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <label className="flex-1 text-sm text-muted">
              Search notes
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="mt-2 w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm text-ink"
                placeholder="Search by title or summary"
              />
            </label>
            <label className="text-sm text-muted">
              Category
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="mt-2 block rounded-sm border border-line bg-paper px-3 py-3 text-sm text-ink"
              >
                <option>All categories</option>
                {noteCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "note" : "notes"} shown
          </p>

          <div className="mt-12">
            <SectionHeading
              eyebrow="Published"
              title="Published articles"
              description="Articles with verified publication details."
            />
            {publishedArticles.length ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {publishedArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <p className="mt-6 border border-line bg-surface p-6 text-sm text-muted">
                No published articles are available yet.
              </p>
            )}
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Drafts"
              title="Draft notes"
              description="Draft content is clearly marked and may be edited as verified notes become available."
            />
            {draftNotes.length ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {draftNotes.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            ) : (
              <p className="mt-6 border border-line bg-surface p-6 text-sm text-muted">
                No draft notes match the selected filters.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
