import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { Category } from "@/store/types";

export const SITE_PAGES = [
  { to: "/", label: "Home" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/ethnic-wear", label: "Ethnic Wear" },
  { to: "/western-wear", label: "Western Wear" },
  { to: "/dress-materials", label: "Dress Materials" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export type SitePath = (typeof SITE_PAGES)[number]["to"];

/** Link to one of the public pages from a stored path; unknown paths go to New Arrivals. */
export function PageLink({
  path,
  className,
  children,
}: {
  path: string;
  className?: string;
  children: ReactNode;
}) {
  const page = SITE_PAGES.find((p) => p.to === path);
  const to: SitePath = page ? page.to : "/new-arrivals";
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

/** Opens the page a category belongs to, filtered to that category. */
export function CategoryLink({
  category,
  className,
  children,
}: {
  category: Category;
  className?: string;
  children: ReactNode;
}) {
  const isPageCategory = ["ethnic-wear", "western-wear", "dress-materials"].includes(category.id);
  const search = isPageCategory ? {} : { category: category.id };
  if (category.group === "western") {
    return (
      <Link to="/western-wear" search={search} className={className}>
        {children}
      </Link>
    );
  }
  if (category.group === "materials") {
    return (
      <Link to="/dress-materials" search={search} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/ethnic-wear" search={search} className={className}>
      {children}
    </Link>
  );
}
