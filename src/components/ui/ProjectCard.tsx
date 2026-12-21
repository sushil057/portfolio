import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

type ProjectCardProps = {
  title: string;
  description: string;
  category: string;
  tags: string[];
  href: string;
  projectType?: string;
  githubUrl?: string;
  liveUrl?: string;
};

export function ProjectCard({
  title,
  description,
  category,
  tags,
  href,
  projectType,
  githubUrl,
  liveUrl,
}: ProjectCardProps) {
  return (
    <article className="border border-line bg-white p-6">
      <div
        className="mb-6 flex aspect-[16/9] items-center justify-center overflow-hidden border border-line bg-surface"
        role="img"
        aria-label={`Visual placeholder for ${title}`}
      >
        <div className="grid w-full max-w-[70%] grid-cols-3 gap-2 opacity-55" aria-hidden="true">
          <span className="h-16 border border-line bg-paper" />
          <span className="h-16 border border-line bg-paper" />
          <span className="h-16 border border-line bg-paper" />
        </div>
      </div>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">{category}</p>
      {projectType ? (
        <p className="mt-3 text-xs font-medium text-muted">{projectType}</p>
      ) : null}
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-muted">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="text-xs text-muted">
            {tag}
          </span>
        ))}
      </div>
      <Link
        to={href}
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
      >
        View details <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs">
        {githubUrl ? (
          <a
            className="text-muted hover:text-ink"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        ) : (
          <span className="text-muted">Repository pending</span>
        )}
        {liveUrl ? (
          <a
            className="text-muted hover:text-ink"
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
          >
            Live demo
          </a>
        ) : (
          <span className="text-muted">Live demo pending</span>
        )}
      </div>
    </article>
  );
}
