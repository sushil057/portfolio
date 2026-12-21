import { Link } from "react-router-dom";

import { getProjectBySlug } from "../../data/projects";
import type { Skill } from "../../data/skills";

type SkillCardProps = {
  skill: Skill;
};

export function SkillCard({ skill }: SkillCardProps) {
  const relatedProjects = skill.projectSlugs
    ?.map((slug) => getProjectBySlug(slug))
    .filter((project) => project !== undefined);

  return (
    <article className="border border-line bg-surface p-5">
      <h4 className="font-semibold text-ink">{skill.name}</h4>
      {relatedProjects?.length ? (
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4">
          {relatedProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="text-xs font-medium text-accent hover:text-accent-dark"
            >
              {project.title}
            </Link>
          ))}
        </div>
      ) : null}
    </article>
  );
}
