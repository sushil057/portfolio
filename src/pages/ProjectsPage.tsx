import { useMemo, useState } from "react";

import { projectCategories, projects } from "../data/projects";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { PageHeading } from "../components/ui/PageHeading";
import { ProjectCard } from "../components/ui/ProjectCard";

export function ProjectsPage() {
  usePageMetadata({
    title: "Projects",
    description:
      "Projects and case studies across quality assurance, automation, API testing, performance testing, web development, and digital solutions.",
  });

  const [activeCategory, setActiveCategory] = useState<(typeof projectCategories)[number]>(
    "All Projects",
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All Projects"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Projects"
            title="Practical work, case studies, and learning experiments"
            description="A collection of quality, automation, web, digital, and performance projects."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-sm border px-4 py-2 text-sm transition-colors ${
                  activeCategory === category
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-transparent text-muted hover:bg-surface hover:text-ink"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"} shown
          </p>

          {filteredProjects.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  tags={project.tags}
                  projectType={project.projectType}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  href={`/projects/${project.slug}`}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-line bg-surface p-8">
              <p className="text-sm text-muted">
                No projects are currently available in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
