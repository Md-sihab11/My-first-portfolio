"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StackingSectionProps {
  /** Stacking order: later sections slide over earlier ones. */
  index: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Sticky panel for the home page's stacking-scroll effect.
 *
 * The panel pins to `top: 0`. Sections taller than the viewport get a
 * negative pin offset (`--stack-top`) so their not-yet-scrolled content
 * stays visible while pinned, and so their header never freezes underneath
 * the transparent navbar. Offsets are measured client-side and kept in
 * sync as content reflows.
 */
export function StackingSection({ index, className, children }: StackingSectionProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const section = el.firstElementChild as HTMLElement | null;
      if (!section) return;

      const viewport = document.documentElement.clientHeight || window.innerHeight;
      const overflow = el.offsetHeight - viewport;
      const paddingBottom = parseFloat(window.getComputedStyle(section).paddingBottom) || 0;

      // Distance from the panel's top to the start of the pinned viewport
      // window. `0` pins the panel at the top; a positive value pins it
      // higher so the remaining content stays on screen.
      let windowStart = Math.max(0, overflow);

      // If the section header would sit underneath the navbar while pinned,
      // shift the window so the header either clears the navbar or has
      // already scrolled out of view — but never far enough to clip content
      // that has not been seen yet.
      const heading = section.querySelector("h1, h2, h3");
      if (heading) {
        const panelTop = el.getBoundingClientRect().top;
        const headerTop = (
          heading.parentElement && heading.parentElement !== section
            ? heading.parentElement
            : heading
        ).getBoundingClientRect().top - panelTop;

        let headerEnd: Element = heading;
        for (
          let sibling = heading.nextElementSibling;
          sibling && sibling.tagName === "P";
          sibling = sibling.nextElementSibling
        ) {
          headerEnd = sibling;
        }
        const headerBottom = headerEnd.getBoundingClientRect().bottom - panelTop;

        const navbar = document.querySelector("header");
        const navbarBottom = navbar ? navbar.getBoundingClientRect().bottom : 0;

        const collides = headerBottom > windowStart && headerTop - windowStart < navbarBottom;
        if (collides) {
          const minWindowStart = overflow - paddingBottom;
          const clearsNavbar = Math.max(0, headerTop - navbarBottom);
          windowStart =
            clearsNavbar >= minWindowStart
              ? clearsNavbar
              : headerBottom >= minWindowStart
                ? headerBottom
                : windowStart;
        }
      }

      el.style.setProperty("--stack-top", `${-windowStart}px`);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);

    // Web fonts can reflow a section after mount without changing the
    // panel's height, so recompute once they are ready.
    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) update();
    });

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "sticky w-full bg-background",
        index > 0 && "overflow-clip rounded-t-2xl",
        className
      )}
      style={{ top: "var(--stack-top, 0px)", zIndex: index + 1 }}
    >
      {children}
    </div>
  );
}
