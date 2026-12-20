import Image from "next/image";
import SectionRail from "@/components/SectionRail";
import { about } from "@/content/portfolio";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-space"
    >
      <SectionRail
        id="about"
        title={about.title}
        deck={about.deck}
        railExtra={
          <figure className="mt-8 w-[min(240px,60vw)] lg:w-full">
            <div className="rounded-[2px] border border-line bg-surface p-2">
              <div
                data-motion="plate"
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px]"
              >
                <Image
                  src={about.imagePath}
                  alt={about.imageAlt}
                  width={970}
                  height={1296}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 282px, 240px"
                  className="h-full w-full object-cover object-[50%_32%]"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 font-sans text-sm leading-[1.45] text-ink-muted">
              {about.imageCaption}
            </figcaption>
          </figure>
        }
      >
        <div className="max-w-[62ch] space-y-5 text-pretty font-serif text-[1.0625rem] leading-[1.6] text-ink md:text-[1.125rem]">
          {about.paragraphs.map((paragraph) => {
            if ("highlight" in paragraph) {
              return (
                <p key={paragraph.highlight}>
                  {paragraph.before}
                  <mark className="bg-mark px-[0.12em] text-ink">
                    {paragraph.highlight}
                  </mark>
                  {paragraph.after}
                </p>
              );
            }

            return <p key={paragraph.text.slice(0, 36)}>{paragraph.text}</p>;
          })}
        </div>

        <div className="mt-11">
          <h3 className="font-serif text-[1.125rem] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
            {about.stackTitle}
          </h3>
          <dl className="spec-table mt-4" data-motion="table">
            {about.stackGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-1 border-b border-line py-3 md:min-h-11 md:grid-cols-[140px_1fr] md:items-center md:gap-6"
              >
                <dt className="font-sans text-sm font-medium leading-[1.45] text-ink-muted">
                  {group.label}
                </dt>
                <dd className="font-sans text-[0.9375rem] leading-[1.4] text-ink">
                  {group.tools.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionRail>
    </section>
  );
}
