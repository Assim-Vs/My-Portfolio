"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  demo?: string;
  github?: string;
  index: number;
};

export default function ProjectCard({
  title,
  description,
  tech,
  demo,
  github,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-700 mb-4 line-clamp-2">{description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700"
          >
            {t}
          </span>
        ))}
      </div>
      
      <div className="flex gap-3 items-center">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Demo
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
        )}
      </div>
    </motion.article>
  );
}


