import { Link, useParams } from "react-router-dom";

import { getProjectBySlug, projects } from "../data/projects";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { ButtonLink } from "../components/ui/ButtonLink";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";

type DetailSectionProps = {
  title: string;
  children: React.ReactNode;
};

function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <section className="border-t border-line py-10">
      <SectionHeading title={title} />
      <div className="mt-6">{children}</div>
    </section>
  );
}

function DetailList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-3 text-sm leading-6 text-muted sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  usePageMetadata({
    title: project ? project.title : "Project Not Found",
    description: project?.description ?? "The requested project detail is not available.",
    type: "article",
    structuredData: project
      ? {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          creator: {
            "@type": "Person",
            name: "Shushil Tiwari",
          },
        }
      : undefined,
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <PageHeading
          eyebrow="Project not found"
          title="This project is not available"
          description="The requested project detail route does not match an existing project."
        />
        <div className="mt-8">
          <ButtonLink to="/projects">Back to projects</ButtonLink>
        </div>
      </div>
    );
  }

  const relatedProjects = projects.filter((item) =>
    project.relatedProjectSlugs?.includes(item.slug),
  );

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <Breadcrumbs
            items={[{ label: "Projects", href: "/projects" }, { label: project.title }]}
          />
          <div className="mt-8">
            <PageHeading
              eyebrow={`${project.category} · ${project.projectType}`}
              title={project.title}
              description={project.description}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <DetailSection title="Project overview">
          <p className="max-w-3xl leading-8 text-muted">{project.overview}</p>
        </DetailSection>

        {project.objective ? (
          <DetailSection title="Problem or objective">
            <p className="max-w-3xl leading-8 text-muted">{project.objective}</p>
          </DetailSection>
        ) : null}

        {project.role ? (
          <DetailSection title="My role">
            <p className="max-w-3xl leading-8 text-muted">{project.role}</p>
          </DetailSection>
        ) : null}

        {project.approach?.length ? (
          <DetailSection title="Approach and implementation">
            <DetailList items={project.approach} />
          </DetailSection>
        ) : null}

        {project.tools?.length ? (
          <DetailSection title="Tools and technologies">
            <DetailList items={project.tools} />
          </DetailSection>
        ) : null}

        {project.visualEvidence?.length ? (
          <DetailSection title="Screenshots and visual evidence">
            <div className="grid gap-4 sm:grid-cols-2">
              {project.visualEvidence.map((label) => (
                <div
                  key={label}
                  className="flex aspect-[16/9] items-center justify-center border border-line bg-surface p-6 text-center text-sm text-muted"
                  role="img"
                  aria-label={label}
                >
                  {label}
                </div>
              ))}
            </div>
          </DetailSection>
        ) : null}

        {project.challenges?.length ? (
          <DetailSection title="Challenges">
            <DetailList items={project.challenges} />
          </DetailSection>
        ) : null}

        {project.results?.length ? (
          <DetailSection title="Results">
            <DetailList items={project.results} />
          </DetailSection>
        ) : null}

        {project.learnings?.length ? (
          <DetailSection title="Learnings">
            <DetailList items={project.learnings} />
          </DetailSection>
        ) : null}

        <DetailSection title="Project links">
          <div className="flex flex-wrap gap-5 text-sm">
            {project.githubUrl ? (
              <a
                className="text-accent hover:text-accent-dark"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub repository
              </a>
            ) : (
              <span className="text-muted">GitHub repository link pending</span>
            )}
            {project.liveUrl ? (
              <a
                className="text-accent hover:text-accent-dark"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live project
              </a>
            ) : (
              <span className="text-muted">Live project link pending</span>
            )}
          </div>
        </DetailSection>

        {relatedProjects.length ? (
          <DetailSection title="Related projects">
            <div className="flex flex-wrap gap-4">
              {relatedProjects.map((item) => (
                <Link
                  key={item.slug}
                  to={`/projects/${item.slug}`}
                  className="text-sm font-medium text-accent hover:text-accent-dark"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </DetailSection>
        ) : null}
      </div>
    </>
  );
}
