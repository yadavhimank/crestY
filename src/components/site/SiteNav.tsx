"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons";

const SITE_PAGES = [
  { id: "home",     label: "Home",        href: "/" },
  { id: "services", label: "Services",    href: "/services" },
  { id: "work",     label: "Work",        href: "/work" },
  { id: "how",      label: "How we work", href: "/how-we-work" },
  { id: "about",    label: "About",       href: "/about" },
];

function pathnameToActive(pathname: string): string {
  if (pathname === "/")                     return "home";
  if (pathname.startsWith("/services"))    return "services";
  if (pathname.startsWith("/work"))        return "work";
  if (pathname.startsWith("/how-we-work")) return "how";
  if (pathname.startsWith("/about"))       return "about";
  if (pathname.startsWith("/contact"))     return "contact";
  return "home";
}

export function SiteNav() {
  const pathname = usePathname();
  const active = pathnameToActive(pathname);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const close = () => setDrawerOpen(false);

  return (
    <>
      <div style={{ position: "sticky", top: 12, zIndex: 40, padding: "12px 12px 0" }}>
        <nav
          aria-label="Primary"
          className="glass"
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24,
            padding: "8px 8px 8px 20px", maxWidth: 1280, margin: "0 auto", borderRadius: 999,
          }}
        >
          <Link href="/" aria-label="Mettle home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "var(--m-ink)", whiteSpace: "nowrap", flexShrink: 0 }}>
            <Icon name="mark" size={22} />
            <span style={{ fontSize: 17, fontWeight: 650, letterSpacing: "-0.02em" }}>Mettle</span>
          </Link>

          <ul className="hidden md:flex" style={{ gap: 4, listStyle: "none", padding: 0, margin: 0 }}>
            {SITE_PAGES.map((p) => (
              <li key={p.id}>
                <Link
                  href={p.href}
                  aria-current={p.id === active ? "page" : undefined}
                  className="nav-link"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block" style={{ flexShrink: 0 }}>
            <Link href="/contact" className="m-btn m-btn-primary">
              Start a conversation <Icon name="arrowUpRight" size={14} />
            </Link>
          </div>

          <div className="md:hidden"><button
            className="m-btn m-btn-ghost"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
            aria-expanded={drawerOpen}
            style={{ padding: 0, width: 44, borderRadius: 999 }}
          >
            <Icon name="menu" size={22} />
          </button></div>
        </nav>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        style={{
          position: "fixed", inset: 0, zIndex: 50, background: "var(--m-bg)",
          display: "flex", flexDirection: "column",
          transform: drawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 280ms var(--ease-out-fine), visibility 0s linear " + (drawerOpen ? "0s" : "280ms"),
          visibility: drawerOpen ? "visible" : "hidden",
          overflowY: "auto",
        }}
      >
        <button onClick={close} aria-label="Close navigation" className="m-btn m-btn-ghost"
          style={{ position: "absolute", top: 16, right: 16, padding: 0, width: 44 }}>
          <Icon name="cross" size={20} />
        </button>
        <ul style={{ listStyle: "none", margin: 0, padding: "96px 24px 0", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          {SITE_PAGES.map((p) => (
            <li key={p.id}>
              <Link href={p.href} onClick={close} aria-current={p.id === active ? "page" : undefined}
                className="m-display"
                style={{ fontSize: 36, textDecoration: "none", display: "block", padding: "10px 0",
                  color: p.id === active ? "var(--m-ink)" : "var(--m-ink-3)" }}>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ padding: 24 }}>
          <Link href="/contact" className="m-btn m-btn-primary" onClick={close} style={{ width: "100%" }}>
            Start a conversation <Icon name="arrowUpRight" size={14} />
          </Link>
        </div>
      </div>
    </>
  );
}
