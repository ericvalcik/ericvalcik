import type { Metadata } from "next";

export const metadata: Metadata = { title: "Bookshelf" };

type Book = { title: string; subtitle?: string; author: string; href: string; highlight?: boolean };

const BOOKS: Book[] = [
  { title: "The Example Book", subtitle: "A Subtitle About Things", author: "Jane Doe", href: "#", highlight: true },
  { title: "Lorem Ipsum", author: "John Smith", href: "#" },
  { title: "Dolor Sit Amet", subtitle: "Notes on Consectetur", author: "Ada Example", href: "#" },
  { title: "Placeholder Volume", author: "Alan Sample", href: "#", highlight: true },
  { title: "Another Good Read", author: "Grace Test", href: "#" },
];

export default function Bookshelf() {
  return (
    <>
      <h1>Bookshelf</h1>

      <p>
        Books I&apos;ve read and would recommend. Particularly good ones are in{" "}
        <b>bold</b>. (Dummy list for now.)
      </p>

      <ul>
        {BOOKS.map((book) => (
          <li key={book.title}>
            <a href={book.href}>
              {book.highlight ? <b>{book.title}</b> : book.title}
            </a>
            {book.subtitle ? `: ${book.subtitle}` : null} by {book.author}
          </li>
        ))}
      </ul>

      <p>
        Recommendations welcome: <a href="mailto:hello@example.com">email me</a>.
      </p>
    </>
  );
}
