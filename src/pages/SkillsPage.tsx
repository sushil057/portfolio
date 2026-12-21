import { skillCategories, skillStatuses } from "../data/skills";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SkillCard } from "../components/ui/SkillCard";

export function SkillsPage() {
  usePageMetadata({
    title: "Skills & Technologies",
    description:
      "Skills and technologies organized by practical experience, comfortable working knowledge, current learning, and future exploration.",
  });

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Skills & technologies"
            title="Practical capability without inflated proficiency claims"
            description="Skills are organized by how they are currently used, learned, or explored."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="space-y-16">
            {skillStatuses.map((status) => {
              const categoriesWithSkills = skillCategories
                .map((category) => ({
                  ...category,
                  skills: category.skills.filter((skill) => skill.status === status),
                }))
                .filter((category) => category.skills.length > 0);

              return (
                <section key={status} aria-label={status}>
                  <SectionHeading
                    eyebrow="Skill status"
                    title={status}
                    description={
                      status === "Practical Experience"
                        ? "Skills used in practical work and documented projects."
                        : status === "Comfortable Working With"
                          ? "Skills used comfortably without implying an advanced proficiency claim."
                          : status === "Currently Learning"
                            ? "Skills currently being developed through focused practice."
                            : "Skills I am interested in exploring next."
                    }
                  />
                  <div className="mt-8 space-y-10">
                    {categoriesWithSkills.map((category) => (
                      <div key={category.name}>
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">
                          {category.name}
                        </h3>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {category.skills.map((skill) => (
                            <SkillCard key={skill.name} skill={skill} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
