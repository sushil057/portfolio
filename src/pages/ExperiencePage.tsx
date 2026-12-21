import { experienceRoles } from "../data/profile";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { ButtonLink } from "../components/ui/ButtonLink";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";

export function ExperiencePage() {
  usePageMetadata({
    title: "Professional Experience",
    description:
      "Professional experience at Yarsa Labs across product analysis, quality assurance, and automation.",
  });

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Professional experience"
            title="Product understanding, quality assurance, and automation"
            description="A coherent view of responsibilities across product operations, software quality, and technical growth."
          />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Yarsa Labs
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
                Product Analyst & Quality Assurance
              </h2>
            </div>
            <p className="text-sm text-muted">Employment dates to be supplied</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {experienceRoles.map((role) => (
              <article key={role.title} className="border border-line bg-surface p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                  Responsibility group
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                  {role.title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{role.description}</p>
                <ul className="mt-6 space-y-3">
                  {role.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-sm text-ink">
                      <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Independent work"
              title="Independent client work"
              description="This work is separate from employment at Yarsa Labs."
            />
            <div className="mt-8 border border-line bg-surface p-6 sm:p-8">
              <p className="text-sm leading-7 text-muted">
                Client project details have not yet been supplied. Verified independent website,
                digital presence, and local business work can be added here without implying
                employment or invented outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-6 border border-line p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Next
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                Explore the projects behind the experience
              </h2>
            </div>
            <ButtonLink to="/projects">View projects</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
