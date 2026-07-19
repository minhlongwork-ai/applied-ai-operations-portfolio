"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/content/site-content";

export default function LocalizedNotFound() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/vi") ? "vi" : "en";
  const content = siteContent[locale].notFound;

  return (
    <main id="main-content" className="page-container not-found">
      <div>
        <h1>404</h1>
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <Link className="button button-primary" href={`/${locale}`}>
          {content.action}
        </Link>
      </div>
    </main>
  );
}
