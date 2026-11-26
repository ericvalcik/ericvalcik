import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

const PROJECTS = [
  { name: "Project One", year: 2026, href: "#", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { name: "Project Two", year: 2025, href: "#", description: "Sed do eiusmod tempor incididunt ut labore et dolore." },
  { name: "Project Three", year: 2024, href: "#", description: "Ut enim ad minim veniam, quis nostrud exercitation." },
];

export default function Projects() {
  return (
    <>
      <p>Things I&apos;ve built or am working on.</p>

      <ul>
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <b>
              <a href={project.href}>{project.name}</a>
            </b>{" "}
            ({project.year}). {project.description}
          </li>
        ))}
      </ul>
    </>
  );
}
