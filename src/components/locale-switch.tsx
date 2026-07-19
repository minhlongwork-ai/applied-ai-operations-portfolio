"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type LocaleSwitchProps = {
  locale: "en" | "vi";
  label: string;
};

export function LocaleSwitch({ locale, label }: LocaleSwitchProps) {
  const pathname = usePathname();
  const nextLocale = locale === "en" ? "vi" : "en";
  const segments = pathname.split("/");
  segments[1] = nextLocale;
  const href = segments.join("/") || `/${nextLocale}`;

  return (
    <Link
      className="locale-switch"
      data-testid="locale-switch"
      href={href}
      hrefLang={nextLocale}
      lang={nextLocale}
      aria-label={label}
    >
      {nextLocale.toUpperCase()}
    </Link>
  );
}
