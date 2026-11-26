import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <Image src="/erix.png" alt="erix" width={100} height={100} priority />

      <p>
        I live in Lorem Ipsum and mainly work on <a href="#">Example Co</a>,
        which builds dolor sit amet. Previously I studied at{" "}
        <a href="#">Some University</a>.
      </p>

      <p>
        Email: <a href="mailto:hello@example.com">hello@example.com</a>.
      </p>

      <p>Things I&apos;m interested in:</p>

      <ul>
        <li>
          <b>Software.</b> Consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </li>
        <li>
          <b>Design.</b> Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris. Why do <a href="#">some interfaces</a> feel so much
          better than others?
        </li>
        <li>
          <b>Books and ideas.</b> Duis aute irure dolor in reprehenderit in
          voluptate velit esse cillum dolore eu fugiat nulla pariatur. See the{" "}
          <a href="/bookshelf">bookshelf</a>.
        </li>
      </ul>

      <h3>Elsewhere</h3>

      <p className="notop">
        <a href="#">username</a> on GitHub; <a href="#">username</a> on X.
      </p>

      <h3>Interviews</h3>

      <p className="notop">A few conversations from the past few years:</p>

      <ul>
        <li>
          Interviews: <a href="#">Jane Doe</a> (2025),{" "}
          <a href="#">John Smith</a> (2024).
        </li>
      </ul>
    </>
  );
}
