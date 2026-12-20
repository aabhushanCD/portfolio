import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[60px] border-b border-line bg-paper md:h-16">
        <div className="shell flex h-full items-center">
          <Link
            href="/#home"
            className="inline-flex min-h-11 items-center font-serif text-[1.0625rem] font-semibold leading-none text-ink transition-colors duration-150 hover:text-cobalt-deep"
          >
            {site.name}
          </Link>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="pt-[60px] focus:outline-none md:pt-16"
      >
        <div className="shell section-space">
          <h1 className="font-serif text-[clamp(1.375rem,1.15rem+1vw,1.875rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-ink">
            Page not found
          </h1>
          <p className="mt-4 max-w-[62ch] font-serif text-[1.0625rem] leading-[1.6] text-ink md:text-[1.125rem]">
            This address isn&apos;t part of the portfolio.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
          >
            Go to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
