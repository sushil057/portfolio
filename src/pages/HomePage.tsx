import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

import { currentLearning, experienceSnapshot, professionalAreas, technicalCapabilities } from "../data/home";
import { featuredProjects } from "../data/projects";
import { personStructuredData } from "../data/seo";
import { siteConfig, socialLinks } from "../data/site";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { ButtonLink } from "../components/ui/ButtonLink";
import { ProjectCard } from "../components/ui/ProjectCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SkillBadge } from "../components/ui/SkillBadge";

export function HomePage() {
  usePageMetadata({
    title: "Home",
    description:
      "Portfolio of Shushil Tiwari, a technology professional focused on quality assurance, product analysis, and digital solutions.",
    structuredData: personStructuredData,
  });

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.35fr_0.65fr] lg:px-10 lg:py-28">
          <div className="animate-rise">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              {siteConfig.name}
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Building better digital experiences through quality, technology, and curiosity.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              I&apos;m a technology professional with experience in software quality assurance,
              product operations, and digital solutions. I enjoy understanding how things work,
              identifying problems, improving products, and turning ideas into practical solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/projects">
                Explore My Work <ArrowRight className="ml-2" aria-hidden="true" size={17} />
              </ButtonLink>
              <button
                type="button"
                disabled
                title="Resume file pending"
                className="inline-flex items-center justify-center rounded-sm border border-line px-5 py-3 text-sm font-medium text-muted opacity-65"
              >
                Download My CV
              </button>
            </div>
            <p className="mt-3 text-xs text-muted">Resume file pending — available after it is supplied.</p>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              <a
                className="inline-flex items-center gap-2 text-muted hover:text-ink"
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 text-muted hover:text-ink"
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="inline-flex items-center gap-2 text-muted hover:text-ink"
                href={socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a
                className="inline-flex items-center gap-2 text-muted hover:text-ink"
                href={`mailto:${siteConfig.email}`}
              >
                <Mail aria-hidden="true" size={15} /> Email
              </a>
            </div>
          </div>

          <aside className="animate-rise-delayed border border-line bg-surface p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              Professional positioning
            </p>
            <p className="mt-5 text-2xl font-semibold leading-8 text-ink">
              {siteConfig.professionalTitle}
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="text-sm leading-7 text-muted">
                A practical approach to quality, product understanding, and independent digital
                delivery.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            eyebrow="Professional introduction"
            title="Three connected areas of focus"
            description="My work spans quality, product understanding, and practical digital solutions."
          />
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {professionalAreas.map((area) => (
              <Link
                key={area.title}
                to={area.href}
                className="group bg-paper p-6 transition-colors hover:bg-surface sm:p-8"
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink">{area.title}</h3>
                <p className="mt-3 leading-7 text-muted">{area.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  Learn more <ArrowRight aria-hidden="true" size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Featured projects"
              title="Selected work and experiments"
              description="A focused selection of automation, digital, web, and performance work."
            />
            <ButtonLink to="/projects" variant="secondary">
              View all projects
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                description={project.description}
                category={project.category}
                tags={project.tags}
                href={`/projects/${project.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            eyebrow="Technical capabilities"
            title="Tools I use to investigate, test, and build"
            description="A concise selection of technologies used across quality, automation, and web work."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {technicalCapabilities.map((skill) => (
              <SkillBadge key={skill} label={skill} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading
              eyebrow="Currently learning"
              title="Building practical depth"
              description="Current topics are explored through focused practice and small implementations."
            />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {currentLearning.map((topic) => (
                <li key={topic} className="py-4 text-sm text-ink">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              eyebrow="Experience snapshot"
              title="A progression from product understanding to quality engineering"
            />
            <ol className="mt-8 border-l border-line">
              {experienceSnapshot.map((item, index) => (
                <li key={item.title} className="relative pb-8 pl-7 last:pb-0">
                  <span
                    className="absolute top-1 -left-[5px] size-[9px] rounded-full border-2 border-paper bg-accent"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="border border-line bg-surface px-6 py-10 sm:px-10 sm:py-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              Contact
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Have something interesting to build or improve?
            </h2>
            <div className="mt-8">
              <ButtonLink to="/contact">Start a conversation</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
