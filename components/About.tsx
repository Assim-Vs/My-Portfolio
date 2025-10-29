import { ReactNode } from "react";

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" id="about">
      <h2 className="text-3xl font-semibold tracking-tight mb-4">About Me</h2>
      <p className="text-wight-700 leading-relaxed">
         Hi, I’m Assim, a passionate Computer Science graduate with a strong interest in Python development and modern web technologies.
         I love building clean, efficient, and user-friendly applications that solve real-world problems.
         I enjoy learning new tools and frameworks, experimenting with code, and continuously improving my skills.
         My main focus right now is on Next.js, React, and backend development with Python.
         When I’m not coding, I like exploring new tech ideas, contributing to open-source projects, and expanding my knowledge in software engineering.
       </p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-sm">
        {[
          "Python",
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind",
          "Framer Motion",
        ].map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-black/10 bg-white/70 px-3 py-2 text-gray-800"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}


