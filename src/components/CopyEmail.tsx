"use client";

import { useEffect, useRef, useState } from "react";
import { contact, site } from "@/content/portfolio";

type CopyState = "idle" | "copied" | "error";

export default function CopyEmail() {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }

    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
      resetTimer.current = setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className={
          state === "copied"
            ? "inline-flex min-h-11 items-center rounded-[4px] border border-line bg-surface px-3 py-2 font-sans text-sm font-medium leading-[1.45] text-ink"
            : "inline-flex min-h-11 items-center rounded-[4px] border border-ink bg-paper px-4 py-2 font-sans text-[0.9375rem] font-medium leading-[1.4] text-ink transition-colors duration-150 hover:bg-surface"
        }
      >
        {state === "copied" ? (
          <span className="inline-flex items-center gap-1.5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="copy-check h-3.5 w-3.5"
            >
              <path pathLength={1} d="m5 12 4 4 9-9" />
            </svg>
            {contact.copiedLabel}
          </span>
        ) : (
          contact.copyLabel
        )}
      </button>

      <span
        role="status"
        aria-live="polite"
        className={
          state === "error"
            ? "font-sans text-sm leading-[1.45] text-ink"
            : "sr-only"
        }
      >
        {state === "copied"
          ? "Email address copied to clipboard."
          : state === "error"
            ? contact.copyError
            : ""}
      </span>
    </span>
  );
}
