import EntityFigure from "@/components/EntityFigure";
import { DownloadIcon } from "@/components/icons";
import { hero, site } from "@/content/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="pb-[clamp(72px,10vw,128px)] pt-8 md:pt-12"
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-start gap-y-12 xl:grid-cols-12 xl:gap-x-6">
          <div className="max-w-[640px] xl:col-span-6">
            <h1
              id="home-title"
              className="font-serif text-[clamp(2.75rem,7.2vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.025em] text-ink"
            >
              {hero.nameLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-[44ch] font-serif text-[clamp(1.125rem,1rem+0.55vw,1.375rem)] font-normal leading-[1.5] text-ink">
              {hero.positioning}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={site.cvPath}
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-ink px-[18px] font-sans text-[0.9375rem] font-medium leading-[1.4] text-paper transition-colors duration-150 hover:bg-cobalt-deep"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
              >
                View projects
              </a>
            </div>
          </div>

          <div className="w-full max-w-[620px] xl:col-span-6 xl:col-start-7 xl:row-start-1 xl:max-w-none">
            <EntityFigure />
          </div>
        </div>
      </div>
    </section>
  );
}
