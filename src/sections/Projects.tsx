import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import CambridgeDiagram from "@/components/CambridgeDiagram";
import SectionRail from "@/components/SectionRail";
import { ExternalIcon } from "@/components/icons";
import {
  projects,
  projectsSection,
  type Project,
  type ProjectLink,
} from "@/content/portfolio";

const indexLinkClass =
  "index-link flex min-h-11 items-center justify-between gap-3 py-1 font-sans text-[0.9375rem] leading-[1.5] text-ink transition-colors duration-150 hover:text-cobalt-deep";

const inlineLinkClass =
  "inline-flex items-center gap-1 py-0.5 font-sans text-[0.9375rem] leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 [overflow-wrap:anywhere] hover:text-cobalt-deep hover:decoration-2";

const rowLinkClass =
  "inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2";

function ExternalTextLink({
  link,
  prominent = false,
}: {
  link: ProjectLink;
  prominent?: boolean;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={prominent ? rowLinkClass : inlineLinkClass}
    >
      {link.label}
      <ExternalIcon className="h-3 w-3 shrink-0" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SpecRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-11 grid-cols-[72px_1fr] gap-x-4 border-b border-line py-2.5 last:border-b-0">
      <dt className="font-sans text-sm font-medium leading-[1.45] text-ink-muted">
        {label}
      </dt>
      <dd className="font-sans text-[0.9375rem] leading-[1.4] text-ink">
        {children}
      </dd>
    </div>
  );
}

function SpecTable({ project }: { project: Project }) {
  const liveOrPreview = project.links.filter((link) => link.kind !== "source");
  const source = project.links.find((link) => link.kind === "source");

  return (
    <dl className="spec-table" data-motion="table">
      <SpecRow label="Stack">{project.stack.join(", ")}</SpecRow>

      <SpecRow label="Status">
        <span>{project.status.label}</span>
        {project.status.note && (
          <span className="mt-1 block font-sans text-sm leading-[1.45] text-ink-muted">
            {project.status.note}
          </span>
        )}
      </SpecRow>

      {liveOrPreview.map((link) => (
        <SpecRow
          key={link.kind}
          label={link.kind === "preview" ? "Preview" : "Live"}
        >
          <ExternalTextLink link={link} />
        </SpecRow>
      ))}

      {(source || project.sourceNote) && (
        <SpecRow label="Source">
          {source ? (
            <ExternalTextLink link={source} />
          ) : (
            <span className="font-sans text-sm leading-[1.45] text-ink-muted">
              {project.sourceNote}
            </span>
          )}
        </SpecRow>
      )}
    </dl>
  );
}

function ProjectFigure({
  project,
  number,
}: {
  project: Project;
  number: number;
}) {
  if (!project.figure) {
    return null;
  }

  return (
    <figure className="mt-6">
      {project.figure.image ? (
        <div
          data-motion="plate"
          className="overflow-hidden rounded-[2px] border border-line bg-surface p-2"
        >
          <Image
            src={project.figure.image.src}
            alt={project.figure.image.alt}
            width={project.figure.image.width}
            height={project.figure.image.height}
            loading="lazy"
            decoding="async"
            sizes="(min-width: 1024px) 792px, 100vw"
            className="h-auto w-full rounded-[2px]"
          />
        </div>
      ) : project.figure.diagram === "cambridge" ? (
        <CambridgeDiagram />
      ) : null}

      <figcaption
        data-motion="reveal"
        style={{ "--motion-delay": "160ms" } as CSSProperties}
        className="mt-3 max-w-[62ch] font-sans text-sm leading-[1.45] text-ink-muted"
      >
        <span className="font-semibold text-ink">Figure {number}.</span>{" "}
        {project.figure.caption}
      </figcaption>
    </figure>
  );
}

function FeaturedProject({
  project,
  figureNumber,
}: {
  project: Project;
  figureNumber: number;
}) {
  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={`project-${project.slug}-title`}
      className="scroll-mt-24 border-b border-line py-10 md:py-12"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h4
          id={`project-${project.slug}-title`}
          className="font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-ink"
        >
          {project.title}
        </h4>
        <p className="font-sans text-sm font-medium leading-[1.45] text-ink-muted">
          {project.status.label}
        </p>
      </div>

      <p className="mt-2 max-w-[62ch] text-pretty font-sans text-[1rem] leading-[1.5] text-ink-muted">
        {project.tagline}
      </p>

      <ProjectFigure project={project} number={figureNumber} />

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-[62ch] text-pretty font-serif text-[1.0625rem] leading-[1.6] text-ink md:text-[1.125rem]">
            {project.summary}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-6 max-w-[62ch] space-y-3 border-t border-line pt-5">
              {project.highlights.map((highlight, index) => (
                <li
                  key={highlight}
                  data-motion="bullet"
                  style={
                    { "--motion-delay": `${index * 55}ms` } as CSSProperties
                  }
                  className="relative pl-5 font-sans text-[0.9375rem] leading-[1.55] text-ink before:absolute before:left-0 before:top-[0.62em] before:h-1.5 before:w-1.5 before:bg-cobalt"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5">
          <SpecTable project={project} />
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={`project-${project.slug}-title`}
      className="scroll-mt-24 border-b border-line py-7"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h4
            id={`project-${project.slug}-title`}
            className="font-serif text-[1.3rem] font-semibold leading-[1.2] tracking-[-0.01em] text-ink"
          >
            {project.title}
          </h4>
          <p className="mt-2 font-sans text-sm font-medium leading-[1.45] text-ink-muted">
            {project.status.label}
          </p>
          {project.status.note && (
            <p className="mt-1 text-pretty font-sans text-sm leading-[1.45] text-ink-muted">
              {project.status.note}
            </p>
          )}
        </div>

        <div className="lg:col-span-8">
          <p className="max-w-[62ch] text-pretty font-serif text-[1.0625rem] leading-[1.6] text-ink">
            {project.summary}
          </p>

          <p className="mt-4 font-sans text-sm leading-[1.5] text-ink-muted">
            <span className="font-medium text-ink">Stack:</span>{" "}
            {project.stack.join(", ")}
          </p>

          {project.links.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-1">
              {project.links.map((link) => (
                <ExternalTextLink
                  key={link.kind}
                  link={link}
                  prominent
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const grouped = projectsSection.groups
    .map((group) => ({
      ...group,
      projects: projects.filter(
        (project) => !project.featured && project.group === group.id,
      ),
    }))
    .filter((group) => group.projects.length > 0);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-space"
    >
      <SectionRail
        id="projects"
        title={projectsSection.title}
        deck={projectsSection.deck}
      >
        <nav
          aria-label="Project index"
          className="border-y border-line py-5"
        >
          <p className="font-sans text-sm font-medium leading-[1.45] text-ink-muted">
            {projectsSection.indexLabel}
          </p>
          <ol className="mt-3 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={`#project-${project.slug}`}
                  className={indexLinkClass}
                >
                  <span className="index-link-title">
                    {project.title}
                  </span>
                  <span className="shrink-0 font-sans text-sm font-normal text-ink-muted">
                    {project.status.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14">
          <h3 className="font-sans text-[0.9375rem] font-semibold leading-[1.4] text-ink-muted">
            {projectsSection.featuredLabel}
          </h3>
          <div className="mt-4 border-t border-line">
            {featured.map((project, index) => (
              <FeaturedProject
                key={project.slug}
                project={project}
                figureNumber={index + 2}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 space-y-14">
          {grouped.map((group) => (
            <div key={group.id}>
              <h3 className="font-sans text-[0.9375rem] font-semibold leading-[1.4] text-ink-muted">
                {group.title}
              </h3>
              <div className="mt-3 border-t border-line">
                {group.projects.map((project) => (
                  <CompactProject key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionRail>
    </section>
  );
}
