"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { consultationHref, isCurrentPath, primaryNav } from "@/lib/navigation";
import { asset } from "@/lib/assetPath";
import { cn } from "@/lib/utils";

const DESKTOP_NAV = "(min-width: 1440px)";
const ease = [0.22, 1, 0.36, 1] as const;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("size-3 transition-transform duration-200", open && "rotate-180")}
    >
      <path
        d="M3.5 6 8 10.5 12.5 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      {open ? (
        <path d="M6 6 18 18 M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" />
      ) : (
        <path d="M4 7h16 M4 12h16 M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      )}
    </svg>
  );
}

function isDesktop() {
  return window.matchMedia(DESKTOP_NAV).matches;
}

/**
 * Desktop nav links fill the full header height so the hover zone has no dead gaps, and a single
 * underline (NavIndicator) glides between items. Mobile keeps a simple tinted row.
 */
const navLinkClass =
  "relative inline-flex h-9 items-center whitespace-nowrap rounded-lg px-2 text-[14px] font-medium text-[#0b0f0e] no-underline transition-colors duration-200 max-[1439px]:hover:bg-soft-2 min-[1440px]:h-[4.5rem] min-[1440px]:rounded-none min-[1440px]:px-2.5";

const navItemClass =
  "group/item relative shrink-0 min-[1440px]:flex min-[1440px]:h-[4.5rem] min-[1440px]:items-center";

/** One shared element: it slides to whichever item is hovered, open, or current. */
function NavIndicator({ reduce, trail }: { reduce: boolean | null; trail?: boolean }) {
  return (
    <motion.span
      layoutId="nav-indicator"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bottom-[1.4rem] left-2.5 hidden h-px bg-[#0b0f0e] min-[1440px]:block",
        trail ? "right-[1.6rem]" : "right-2.5",
      )}
      transition={
        reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 42, mass: 0.7 }
      }
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const toggleRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<number | null>(null);
  const [menuPath, setMenuPath] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const currentId = primaryNav.find((item) => isCurrentPath(pathname, item.href))?.id ?? null;
  const indicatorId = hovered ?? openMenu ?? currentId;

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  const activeItem = primaryNav.find((item) => item.id === openMenu && item.groups?.length);

  function clearCloseTimer() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openDesktopMenu(id: string) {
    if (!isDesktop()) return;
    clearCloseTimer();
    setOpenMenu(id);
  }

  function scheduleDesktopClose() {
    if (!isDesktop()) return;
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  }

  function closeMenus() {
    clearCloseTimer();
    setMobileOpen(false);
    setOpenMenu(null);
  }

  function toggleMenu(id: string) {
    clearCloseTimer();
    setOpenMenu((current) => (current === id ? null : id));
  }

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    setReady(true);
  }, []);

  const live = ready && !reduce;

  useEffect(() => {
    if (!mobileOpen) return;
    menuButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu || mobileOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const id = openMenu;
      setOpenMenu(null);
      if (id) toggleRefs.current[id]?.focus();
    }

    function onPointerDown(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  return (
    <motion.header
      className="site-header sticky top-0 z-40 border-b border-line bg-white min-[1440px]:bg-white/95 min-[1440px]:backdrop-blur-md"
      ref={headerRef}
      initial={live ? { opacity: 0, y: -8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: live ? 0.4 : 0, ease }}
    >
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Container className="relative flex min-h-[4.5rem] items-center gap-4">
        <Link href="/" className="logo-link shrink-0 transition-opacity hover:opacity-80 min-[1440px]:flex-1" aria-label="ARKCA Corporate, home">
          <Image
            src={asset("/brand/logo.webp")}
            alt=""
            width={290}
            height={83}
            priority
            className="h-8 w-auto min-[1440px]:h-9"
          />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle ml-auto inline-flex size-11 items-center justify-center rounded-xl text-brand min-[1440px]:hidden"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMobileOpen((open) => !open);
            setOpenMenu(null);
          }}
        >
          <MenuIcon open={mobileOpen} />
          <span className="visually-hidden">{mobileOpen ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          id="primary-navigation"
          className={cn(
            "primary-nav",
            mobileOpen ? "is-open" : "",
            "max-[1439px]:fixed max-[1439px]:inset-x-0 max-[1439px]:bottom-0 max-[1439px]:top-[4.5rem] max-[1439px]:overflow-y-auto max-[1439px]:bg-white max-[1439px]:px-5 max-[1439px]:pb-8 max-[1439px]:pt-4",
            !mobileOpen && "max-[1439px]:hidden",
            "min-[1440px]:flex min-[1440px]:min-w-0 min-[1440px]:items-center min-[1440px]:justify-center",
          )}
          aria-label="Primary"
        >
          <ul className="flex flex-col min-[1440px]:flex-row min-[1440px]:flex-nowrap min-[1440px]:items-center min-[1440px]:gap-0">
            {primaryNav.map((item) => {
              const current = isCurrentPath(pathname, item.href);
              const hasMenu = Boolean(item.groups?.length);
              const expanded = openMenu === item.id;

              if (!hasMenu) {
                return (
                  <li
                    key={item.id}
                    className={cn(navItemClass, item.id === "contact" && "min-[1440px]:hidden")}
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(navLinkClass, current && "max-[1439px]:bg-soft-2")}
                      aria-current={current ? "page" : undefined}
                      onClick={closeMenus}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(item.id)}
                      onBlur={() => setHovered(null)}
                    >
                      {item.label}
                    </Link>
                    {indicatorId === item.id ? <NavIndicator reduce={reduce} /> : null}
                  </li>
                );
              }

              return (
                <li
                  key={item.id}
                  className={cn("nav-item has-menu", navItemClass, expanded && "is-open")}
                  onMouseEnter={() => {
                    setHovered(item.id);
                    openDesktopMenu(item.id);
                  }}
                  onMouseLeave={() => {
                    setHovered(null);
                    scheduleDesktopClose();
                  }}
                >
                  <div className="flex items-center justify-between gap-0.5 min-[1440px]:justify-start">
                    <Link
                      href={item.href}
                      className={cn(
                        navLinkClass,
                        (current || expanded) && "max-[1439px]:bg-soft-2",
                      )}
                      aria-current={current ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className={cn(
                        "inline-flex size-9 items-center justify-center rounded-lg text-[#0b0f0e] transition-colors max-[1439px]:hover:bg-soft-2 min-[1440px]:-ml-1.5 min-[1440px]:size-7 min-[1440px]:rounded-none",
                        expanded && "max-[1439px]:bg-soft-2",
                      )}
                      aria-expanded={expanded}
                      aria-controls={`${item.id}-menu`}
                      ref={(node) => {
                        toggleRefs.current[item.id] = node;
                      }}
                      onClick={() => toggleMenu(item.id)}
                    >
                      <span className="visually-hidden">
                        {expanded ? `Hide ${item.label}` : `Show ${item.label}`}
                      </span>
                      <Chevron open={expanded} />
                    </button>
                  </div>
                  {indicatorId === item.id ? <NavIndicator reduce={reduce} trail /> : null}
                  <div
                    id={`${item.id}-menu`}
                    className="submenu submenu--mobile min-[1440px]:hidden"
                    hidden={!expanded}
                  >
                    <MegaMenu item={item} onNavigate={closeMenus} variant="mobile" />
                  </div>
                </li>
              );
            })}
          </ul>

          <Button asChild size="lg" className="mt-4 w-full min-[1440px]:hidden">
            <a href={consultationHref}>Book a Consultation</a>
          </Button>
        </nav>

        <div className="hidden shrink-0 items-center justify-end gap-2 min-[1440px]:flex min-[1440px]:flex-1">
          <Link
            href="/contact-us/"
            className="inline-flex h-10 items-center rounded-[4px] border border-[#0b0f0e] bg-white px-4 text-[14px] font-semibold !text-[#0b0f0e] no-underline transition-colors hover:bg-soft"
          >
            Contact
          </Link>
          <a
            href={consultationHref}
            className="inline-flex h-10 items-center rounded-[4px] bg-brand px-4 text-[14px] font-semibold !text-white no-underline transition-colors hover:bg-brand-deep"
          >
            Book a Consultation
          </a>
        </div>
      </Container>

      {activeItem && !mobileOpen ? (
        <div
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center pt-3 min-[1440px]:flex"
          onMouseEnter={() => openDesktopMenu(activeItem.id)}
          onMouseLeave={scheduleDesktopClose}
        >
          <div className="pointer-events-auto">
            <MegaMenu item={activeItem} onNavigate={closeMenus} variant="desktop" />
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
