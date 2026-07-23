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
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub />
            </motion.a>

            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaExternalLinkAlt />
            </motion.a>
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

          <motion.ul 
            className="project-card__features"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {project.features.map((feature) => (
              <motion.li 
                key={feature}
                variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
              >
                <FaCheckCircle />
                <span>{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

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

            <motion.button
              className="btn btn-ghost project-card__read"
              onClick={() => setOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Read More
              <FaArrowRight />
            </motion.button>

            <div className="project-card__actions">

              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub />
                Code
              </motion.a>

              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaExternalLinkAlt />
                Live Demo
              </motion.a>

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