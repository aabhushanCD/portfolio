import { site } from "@/content/portfolio";

export default function Footer() {
  return (
    <footer className="shell border-t border-line pb-10 pt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-sm leading-[1.45] text-ink-muted">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <a
          href="#home"
          className="inline-flex min-h-11 w-fit items-center font-sans text-sm leading-[1.45] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
