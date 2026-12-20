"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { navLinks, site } from "@/content/portfolio";
import { CloseIcon, DownloadIcon, ExternalIcon, MenuIcon } from "./icons";

export default function SiteNav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpenRef = useRef(false);

  useEffect(() => {
    const sections: { id: string; el: HTMLElement }[] = [];

    for (const link of navLinks) {
      const el = document.getElementById(link.id);
      if (el) {
        sections.push({ id: link.id, el });
      }
    }

    if (sections.length === 0) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let next: string | null = null;

      for (const section of sections) {
        if (section.el.getBoundingClientRect().top <= marker) {
          next = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        next = sections[sections.length - 1].id;
      }

      setActive((previous) => (previous === next ? previous : next));
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }

    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    setClosing(false);
    dialog.showModal();
    isOpenRef.current = true;
    setOpen(true);
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || !isOpenRef.current) {
      return;
    }

    isOpenRef.current = false;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      dialog.close();
      return;
    }

    setClosing(true);
    closeTimer.current = setTimeout(() => {
      dialog.close();
    }, 180);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const currentIndex = focusable.indexOf(
      document.activeElement as HTMLElement,
    );

    if (currentIndex === -1) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }

    if (event.shiftKey && currentIndex === 0) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 h-[60px] bg-paper md:h-16">
        <div className="shell flex h-full items-center justify-between gap-6">
          <a
            href="#home"
            className="inline-flex min-h-11 items-center font-serif text-[1.0625rem] font-semibold leading-none text-ink transition-colors duration-150 hover:text-cobalt-deep"
          >
            {site.name}
          </a>

          <div className="flex items-center">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => {
                  const isActive = active === link.id;

                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        aria-current={isActive ? "location" : undefined}
                        className={`nav-link inline-flex min-h-11 items-center font-sans text-[0.9375rem] font-medium leading-[1.4] transition-colors duration-150 ${
                          isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <a
              href={site.cvPath}
              download
              className="ml-8 hidden min-h-9 items-center gap-2 rounded-[4px] bg-ink px-3.5 font-sans text-sm font-medium leading-[1.4] text-paper transition-colors duration-150 hover:bg-cobalt-deep md:inline-flex"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-ink transition-colors duration-150 hover:text-cobalt-deep md:hidden"
            >
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        onKeyDown={handleDialogKeyDown}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => {
          isOpenRef.current = false;
          setOpen(false);
          setClosing(false);
          menuButtonRef.current?.focus();
        }}
        className={`menu-drawer fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-paper p-0 text-ink backdrop:bg-transparent ${
          closing ? "is-closing" : ""
        }`}
      >
        <div className="shell flex min-h-full flex-col">
          <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line">
            <span className="font-serif text-[1.0625rem] font-semibold leading-none text-ink">
              {site.name}
            </span>
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-ink transition-colors duration-150 hover:text-cobalt-deep"
            >
              <CloseIcon className="h-5 w-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <div className="flex flex-1 flex-col pb-8 pt-10">
            <nav aria-label="Mobile">
              <ul className="border-b border-line">
                {navLinks.map((link, index) => {
                  const isActive = active === link.id;

                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "location" : undefined}
                        style={
                          { "--drawer-delay": `${90 + index * 35}ms` } as CSSProperties
                        }
                        className={`drawer-stagger flex min-h-14 items-center py-2 font-serif text-[2rem] font-semibold leading-none transition-colors duration-150 hover:text-cobalt-deep ${
                          isActive ? "text-cobalt" : "text-ink"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div
              className="drawer-stagger mt-8"
              style={{ "--drawer-delay": "195ms" } as CSSProperties}
            >
              <a
                href={site.cvPath}
                download
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-ink px-4 font-sans text-[0.9375rem] font-medium leading-[1.4] text-paper transition-colors duration-150 hover:bg-cobalt-deep"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
              </a>

              <a
                href={`mailto:${site.email}`}
                onClick={closeMenu}
                className="mt-6 inline-flex min-h-11 w-fit items-center break-all font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
              >
                {site.email}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-1">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
                >
                  GitHub
                  <ExternalIcon className="h-3 w-3" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium leading-[1.4] text-cobalt underline decoration-1 underline-offset-4 transition-colors duration-150 hover:text-cobalt-deep hover:decoration-2"
                >
                  LinkedIn
                  <ExternalIcon className="h-3 w-3" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
