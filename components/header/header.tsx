"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/context/locale-context";
import "./header.css";

type MenuLinksProps = {
  items: { href: string; label: string }[];
  ctaHref: string;
  ctaLabel: string;
  activeHref: string;
  onNavigate: () => void;
};

const MenuLinks = ({
  items,
  ctaHref,
  ctaLabel,
  activeHref,
  onNavigate,
}: MenuLinksProps): React.ReactElement => (
  <ul>
    {items.map((item) => (
      <li key={item.href}>
        <a
          href={item.href}
          className={activeHref === item.href ? "on" : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </a>
      </li>
    ))}
    <li>
      <a className="cta" href={ctaHref} onClick={onNavigate}>
        {ctaLabel}
      </a>
    </li>
  </ul>
);

export const Header = (): React.ReactElement => {
  const { dictionary } = useLocale();
  const { brand, nav } = dictionary;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  const headerClassName = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    menuOpen ? "is-menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const menuProps: MenuLinksProps = {
    items: nav.items,
    ctaHref: "#contact",
    ctaLabel: nav.cta,
    activeHref,
    onNavigate: closeMenu,
  };

  return (
    <header className={headerClassName}>
      <a
        className="logo"
        href="#home"
        aria-label={`${brand.name} home`}
        onClick={closeMenu}
      >
        {brand.shortName}
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={nav.menuAria}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className="desktop-nav" aria-label={nav.ariaLabel}>
        <MenuLinks {...menuProps} />
      </nav>

      {portalReady
        ? createPortal(
            <nav
              id="site-menu"
              className={`mobile-nav${menuOpen ? " is-open" : ""}`}
              aria-label={nav.ariaLabel}
              aria-hidden={!menuOpen}
            >
              <MenuLinks {...menuProps} />
            </nav>,
            document.body
          )
        : null}
    </header>
  );
};
