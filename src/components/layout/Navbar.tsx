
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

import { navItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const [brandLead, ...brandRest] = siteConfig.wordmark.split(" ");

function isActivePath(pathname: string, href: string, hash: string) {
  const [path, fragment] = href.split("#");
  const targetPath = path || "/";

  const matchesPath =
    targetPath === "/"
      ? pathname === "/"
      : pathname === targetPath ||
        pathname.startsWith(`${targetPath}/`);

  if (!matchesPath) return false;
  if (fragment) return hash === `#${fragment}`;

  return targetPath !== "/" || !hash;
}

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = React.useState("");

  React.useEffect(() => {
    const syncHash = () => {
      setHash(window.location.hash);
    };

    syncHash();

    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  const handleNavClick = (href: string) => {
    const fragment = href.split("#")[1];
    setHash(fragment ? `#${fragment}` : "");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-transparent">
      <div
        className="
          mx-auto flex h-16 w-full max-w-[1440px]
          items-center justify-between gap-3
          px-4 sm:h-[72px] sm:px-6 lg:px-8
        "
      >
        {/* LEFT: BRAND */}
        <Link
          href="/"
          aria-label={`${siteConfig.wordmark} - home`}
          onClick={() => setHash("")}
          className="
            group flex min-w-0 max-w-[48vw] shrink-0
            items-center whitespace-nowrap
            text-lg font-bold tracking-[-0.04em]
            transition-opacity sm:max-w-[240px] sm:text-xl
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-accent
          "
        >
          <span className="shrink-0 text-accent transition-colors group-hover:text-accent-hover">
            {brandLead}
          </span>

          {brandRest.length > 0 && (
            <span className="ml-1.5 min-w-0 truncate text-secondary transition-colors group-hover:text-primary">
              {brandRest.join(" ")}
            </span>
          )}
        </Link>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="
            hidden min-w-0 flex-1 items-center
            justify-center gap-0.5 xl:flex
          "
        >
          {navItems.map((item) => {
            const active = isActivePath(
              pathname,
              item.href,
              hash
            );

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium leading-none transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "text-primary"
                    : "text-secondary hover:text-primary"
                )}
              >
                {item.label}

                {item.badge && (
                  <span className="ml-1.5 rounded-full bg-accent-subtle px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                    {item.badge}
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-2.5 -bottom-0.5 h-px rounded-full bg-accent transition-opacity",
                    active
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: ACTIONS */}
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-0">

          {/* SEARCH */}
          <Link
            href="/search"
            aria-label="Search site resources, projects, and articles"
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-full text-secondary transition-colors
              hover:text-accent
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-accent
              sm:h-10 sm:w-10
            "
          >
            <Search className="h-4 w-4" />
          </Link>

          {/* CONTACT */}
          <Link
            href="/contact"
            className="
              hidden h-10 shrink-0 items-center justify-center
              rounded-md border border-accent/30 bg-transparent
              px-4 text-[13px] font-semibold text-accent
              transition-colors hover:border-accent
              hover:bg-accent/10 hover:text-accent-hover
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-accent
              lg:inline-flex
            "
          >
            Let's Connect
          </Link>

          {/* THEME TOGGLE */}
          <div className="shrink-0">
            <ThemeToggle />
          </div>

          {/* MOBILE / TABLET MENU */}
          <div className="shrink-0 xl:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
