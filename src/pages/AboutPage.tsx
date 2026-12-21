import { aboutIntro, journeyStages, personalInterests, professionalInterests } from "../data/profile";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Timeline } from "../components/ui/Timeline";

export function AboutPage() {
  usePageMetadata({
    title: "About",
    description:
      "About Shushil Tiwari's professional journey across product analysis, quality assurance, automation, and independent digital projects.",
  });

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="About me"
            title="A technology professional focused on better digital experiences"
            description={aboutIntro}
          />
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            eyebrow="Professional journey"
            title="A progression shaped by product understanding and quality"
            description="The stages below describe the areas of work and learning that shape my current practice."
          />
          <div className="mt-12 max-w-4xl">
            <Timeline items={journeyStages} />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-10">
          <div className="border border-line bg-surface p-6 sm:p-8">
            <SectionHeading
              eyebrow="Education"
              title="Education & qualifications"
              description="Verified education details have not yet been supplied."
            />
            <p className="mt-6 text-sm leading-6 text-muted">
              Placeholder — add completed qualifications only after they are verified.
            </p>
          </div>
          <div className="border border-line bg-surface p-6 sm:p-8">
            <SectionHeading
              eyebrow="Certifications"
              title="Completed certifications"
              description="Verified completed certifications have not yet been supplied."
            />
            <p className="mt-6 text-sm leading-6 text-muted">
              Placeholder — add completed certifications only after they are verified.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading eyebrow="Interests" title="Professional interests" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {professionalInterests.map((interest) => (
                <li key={interest} className="py-4 text-sm text-ink">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Beyond work" title="Personal interests" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {personalInterests.map((interest) => (
                <li key={interest} className="py-4 text-sm text-ink">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-6 border border-line bg-surface p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Resume
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                Downloadable resume
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Resume file pending — the verified PDF will be added when supplied.
              </p>
            </div>
            <button
              type="button"
              disabled
              title="Resume file pending"
              className="inline-flex items-center justify-center rounded-sm border border-line px-5 py-3 text-sm font-medium text-muted opacity-65"
            >
              Download resume
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
