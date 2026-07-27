import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProjectCard from './ProjectCard';
import { projects } from '../../data/projectsInfo';

import './Projects.css';

export default function Projects() {
  const [preview, setPreview] = useState(null);

  // Mouse follower
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
    mass: 0.4,
  });

  const springY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
    mass: 0.4,
  });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX + 24);
    mouseY.set(e.clientY + 24);
  };

  return (
    <section
      id="projects"
      className="section projects"
      onMouseMove={handleMouseMove}
    >
      <div className="container">
        <SectionTitle
          eyebrow="Projects"
          title="Projects I've Built"
          subtitle="A collection of full-stack applications and software projects showcasing my journey in web development and AI/ML."
        />

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              setPreview={setPreview}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
