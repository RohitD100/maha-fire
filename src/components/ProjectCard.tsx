"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

interface Project {
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.12,
      }}
      whileHover={{ y: -8 }}
    >
      <div className="project-image">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="image-overlay" />

        <span className="project-number">{project.number}</span>

        <span className="image-arrow">
          <ArrowUpRight size={22} />
        </span>
      </div>

      <div className="project-info">
        <span className="project-category">
          <span className="category-line" />
          {project.category}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <Link
          href={`/contact?service=${encodeURIComponent(project.title)}`}
          className="project-link"
        >
          Send Enquiry <ArrowRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}