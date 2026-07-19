"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { LocaleSwitch } from "./locale-switch";
import { ThemeToggle } from "./theme-toggle";

type HeaderLabels = {
  work: string;
  capabilities: string;
  journey: string;
  about: string;
  contact: string;
  openMenu: string;
  closeMenu: string;
  switchLanguage: string;
  lightTheme: string;
  darkTheme: string;
  home: string;
  primaryNavigation: string;
  mobileNavigation: string;
};

type SiteHeaderProps = {
  locale: "en" | "vi";
  labels: HeaderLabels;
};

export function SiteHeader({ locale, labels }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const home = `/${locale}`;
  const links = [
    [labels.work, `${home}#work`],
    [labels.capabilities, `${home}#capabilities`],
    [labels.journey, `${home}#journey`],
    [labels.about, `${home}#about`],
    [labels.contact, `${home}#contact`],
  ] as const;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="wordmark" href={home} aria-label={`Le Minh Long, ${labels.home}`}>
          Le Minh Long
        </Link>

        <nav className="desktop-nav" aria-label={labels.primaryNavigation}>
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LocaleSwitch locale={locale} label={labels.switchLanguage} />
          <ThemeToggle lightLabel={labels.lightTheme} darkLabel={labels.darkTheme} />
          <button
            type="button"
            className="menu-button"
            data-testid="mobile-menu-toggle"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden size={19} /> : <List aria-hidden size={19} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-panel"
        data-open={open}
        aria-label={labels.mobileNavigation}
      >
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
