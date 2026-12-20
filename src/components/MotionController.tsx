"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;

    if (!root.classList.contains("motion-ready")) {
      return;
    }

    root.setAttribute("data-motion-active", "true");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-motion]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-inview", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    let targetTimer = 0;
    let cancelPendingJump: (() => void) | null = null;

    const activateTarget = (hash: string) => {
      const target = document.getElementById(hash.replace(/^#/, ""));
      if (!target) {
        return;
      }

      target.removeAttribute("data-target-active");
      // Restart the rule sweep if the same target is chosen twice.
      void target.offsetWidth;
      target.setAttribute("data-target-active", "");

      window.clearTimeout(targetTimer);
      targetTimer = window.setTimeout(() => {
        target.removeAttribute("data-target-active");
      }, 1300);
    };

    // Waits for a smooth scroll (click or initial hash navigation) to settle
    // before highlighting the target record.
    const scheduleTarget = (hash: string) => {
      const startY = window.scrollY;
      let settled = false;
      let started = false;
      let frameId = 0;
      let frameCount = 0;
      let lastY = startY;
      let stableFrames = 0;
      let firstFrame = true;

      const finish = () => {
        if (settled) {
          return;
        }
        settled = true;
        window.cancelAnimationFrame(frameId);
        cancelPendingJump = null;
        activateTarget(hash);
      };

      const cancel = () => {
        settled = true;
        window.cancelAnimationFrame(frameId);
        cancelPendingJump = null;
      };

      const tick = () => {
        if (settled) {
          return;
        }

        const y = window.scrollY;

        if (firstFrame) {
          firstFrame = false;
          lastY = y;
          if (Math.abs(y - startY) > 0.5) {
            started = true;
          }
        } else {
          if (Math.abs(y - startY) > 0.5) {
            started = true;
          }
          if (Math.abs(y - lastY) < 0.5) {
            stableFrames += 1;
          } else {
            stableFrames = 0;
            lastY = y;
          }
        }

        const noScroll = !started && frameCount > 14;
        const scrollSettled = started && stableFrames >= 7;
        const timedOut = frameCount > 240;

        if (noScroll || scrollSettled || timedOut) {
          finish();
          return;
        }

        frameCount += 1;
        frameId = window.requestAnimationFrame(tick);
      };

      cancelPendingJump = cancel;
      frameId = window.requestAnimationFrame(tick);
    };

    const handleClick = (event: MouseEvent) => {
      const clicked = event.target;
      if (!(clicked instanceof Element)) {
        return;
      }

      const anchor = clicked.closest<HTMLAnchorElement>(
        'a[href^="#project-"]',
      );
      if (!anchor) {
        return;
      }

      const hash = anchor.getAttribute("href");
      if (!hash) {
        return;
      }

      cancelPendingJump?.();
      scheduleTarget(hash);
    };

    document.addEventListener("click", handleClick);

    if (window.location.hash.startsWith("#project-")) {
      scheduleTarget(window.location.hash);
    }

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick);
      cancelPendingJump?.();
      window.clearTimeout(targetTimer);
    };
  }, []);

  return null;
}
