import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">

        <Reveal>
          <div className="section-heading">
            <div className="section-eyebrow">
              <span /> WHAT WE DO
            </div>

            <h2>
              Our Projects.
              <br />
              <span className="gradient-text">
                Your Protection.
              </span>
            </h2>

            <p>
              Discover a range of professional fire protection
              solutions and systems designed to safeguard lives,
              infrastructure and valuable assets.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <Reveal>
          <div className="projects-bottom">
            <span>Have a project in mind?</span>
            <a href="/contact">
              Let&#39;s discuss your requirements →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}