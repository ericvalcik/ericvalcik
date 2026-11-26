import Link from "next/link";

export const SITE_NAME = "Eric Valcik";

export const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/bookshelf", label: "Bookshelf" },
  { href: "/links", label: "Links" },
  { href: "/projects", label: "Projects" },
  { href: "/questions", label: "Questions" },
  { href: "/writing", label: "Writing" },
] as const;

export function Menu() {
  return (
    <div id="menu">
      <span className="title">{SITE_NAME}</span>
      <ul>
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
