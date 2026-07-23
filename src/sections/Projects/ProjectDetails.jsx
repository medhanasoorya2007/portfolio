import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaTimes,
    FaGithub,
    FaExternalLinkAlt,
    FaCheckCircle,
} from "react-icons/fa";

export default function ProjectDetails({
    project,
    closeModal,
}) {
    // Close using ESC
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                closeModal();
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [closeModal]);

    return (
        <AnimatePresence>
            <motion.div
                className="project-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
            >
                <motion.div
                    className="project-modal__card"
                    initial={{
                        opacity: 0,
                        scale: 0.9,
                        y: 40,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.9,
                        y: 40,
                    }}
                    transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close */}
                    <button
                        className="project-modal__close"
                        onClick={closeModal}
                    >
                        <FaTimes />
                    </button>
                    {/* Image */}
                    <div className="project-modal__image">
                        <img
                            src={project.image}
                            alt={project.title}
                        />
                    </div>
                    {/* Content */}
                    <div className="project-modal__content">
                        <h2 className="project-modal__title">
                            {project.title}
                        </h2>
                        <p className="project-modal__description">
                            {project.description}
                        </p>
                        {/* Features */}
                        <div className="project-modal__section">
                            <h4>Key Features</h4>
                            <ul className="project-modal__features">
                                {project.features.map((feature) => (
                                    <li key={feature}>
                                        <FaCheckCircle />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/* Technologies */}
                        <div className="project-modal__section">
                            <h4>Tech Stack</h4>
                            <div className="project-modal__tech">
                                {project.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="chip"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                        {/* Buttons */}
                        <div className="project-modal__actions">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                            >
                                <FaGithub />
                                Source Code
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
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}