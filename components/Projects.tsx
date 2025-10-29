import ProjectCard from "./ProjectCard";

type Project = {
  title: string;
  description: string;
  tech: string[];
  demo?: string;
  github?: string;
  image?: string;
};

const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "Personal site built with Next.js App Router, TypeScript, and Framer Motion animations.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/your-github-username/my-portfolio",
  },
  {
    title: "Python Utilities",
    description: "Handy CLI tools for automation and productivity tasks.",
    tech: ["Python", "CLI"],
  },
  {
    title: "UI Experiments",
    description: "Creative micro‑interactions and animations using modern web technologies.",
    tech: ["React", "Framer Motion"],
    demo: "https://example.com",
  },
];

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" id="projects">
      <h2 className="text-3xl font-semibold tracking-tight mb-8">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, index) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            description={p.description}
            tech={p.tech}
            demo={p.demo}
            github={p.github}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
