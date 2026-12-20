import CopyEmail from "@/components/CopyEmail";
import SectionRail from "@/components/SectionRail";
import { ExternalIcon } from "@/components/icons";
import { contact, site } from "@/content/portfolio";

const [emailLocal, emailDomain] = site.email.split("@");

const textLinkClass =
  "inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-space"
    >
      <SectionRail id="contact" title={contact.title} deck={contact.deck}>
        <a
          href={`mailto:${site.email}`}
          data-motion="email"
          className="email-link font-serif text-[clamp(1.25rem,1rem+2.6vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-cobalt decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-cobalt-deep"
        >
          {emailLocal}
          <wbr />@{emailDomain}
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p className="font-sans text-[0.9375rem] leading-[1.4] text-ink-muted">
            {contact.line}
          </p>
          <CopyEmail />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-1">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={textLinkClass}
          >
            GitHub
            <ExternalIcon className="h-3 w-3" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={textLinkClass}
          >
            LinkedIn
            <ExternalIcon className="h-3 w-3" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={site.cvPath} download className={textLinkClass}>
            Download CV
          </a>
        </div>
      </SectionRail>
    </section>
  );
}
