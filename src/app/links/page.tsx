import type { Metadata } from "next";

export const metadata: Metadata = { title: "Links" };

const LINKS = [
  { label: "An essay worth reading", href: "#", note: "Lorem ipsum dolor sit amet." },
  { label: "A great talk", href: "#", note: "Consectetur adipiscing elit." },
  { label: "A useful tool", href: "#", note: "Sed do eiusmod tempor incididunt." },
  { label: "A beautiful website", href: "#" },
];

export default function Links() {
  return (
    <>
      <p>Things on the internet I keep coming back to.</p>

      <ul>
        {LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
            {link.note ? `. ${link.note}` : null}
          </li>
        ))}
      </ul>
    </>
  );
}
