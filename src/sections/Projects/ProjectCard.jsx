import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import ProjectDetails from "./ProjectDetails";

export default function ProjectCard({
  project,
  index,
  setPreview,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.article
        className="project-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
          delay: index * 0.08,
        }}
        whileHover={{ y: -8 }}
        onMouseEnter={() => setPreview(project.image)}
        onMouseLeave={() => setPreview(null)}
      >
        {/* Image */}
        <div className="project-card__media">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="project-card__img"
          />

          <div className="project-card__overlay" />

          <div className="project-card__links">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <FaGithub />
            </a>

            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              <FaExternalLinkAlt />
            </a>
          </div>
        </div>

        {/* Body */}
        <div className="project-card__body">

          <div className="project-card__head">
            <h3 className="project-card__title">
              {project.title}
            </h3>

            <span className="project-card__number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="project-card__description">
            {project.description}
          </p>

          <ul className="project-card__features">
            {project.features.map((feature) => (
              <li key={feature}>
                <FaCheckCircle />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="project-card__tech">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="chip"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="project-card__footer">

            <button
              className="btn btn-ghost project-card__read"
              onClick={() => setOpen(true)}
            >
              Read More
              <FaArrowRight />
            </button>

            <div className="project-card__actions">

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <FaGithub />
                Code
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

            </div>

          </div>

        </div>
      </motion.article>

      {open && (
        <ProjectDetails
          project={project}
          closeModal={() => setOpen(false)}
        />
      )}
    </>
  );
}