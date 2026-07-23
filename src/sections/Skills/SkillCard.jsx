import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import './Skills.css';

export default function SkillCard({ skill, index, isDragging }) {

  // Motion value used to animate the progress bar
  const progress = useMotionValue(0);

  // Convert the motion value into a CSS width percentage
  const width = useTransform(progress, (v) => `${v}%`);

  // Animate the progress bar when the component loads
  useEffect(() => {
    const controls = animate(progress, skill.level, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15,
    });

    // Stop the animation when the component unmounts
    return () => controls.stop();
  }, [progress, skill.level]);

  // Store the icon component in a variable
  const Icon = skill.icon;

  return (
    // Main Skill Card
    <motion.div
      className="skill-card"
      whileHover={isDragging ? undefined : { rotate: 10, scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >

      {/* Top Section (Icon + Card Number) */}
      <div className="skill-card__top">

        {/* Skill Icon */}
        <motion.div
          className="skill-card__icon"
          style={{ '--skill-color': skill.color }}
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          <Icon />
        </motion.div>

        {/* Skill Number */}
        <span className="skill-card__index">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Skill Name */}
      <h3 className="skill-card__name">
        {skill.name}
      </h3>

      {/* Progress Bar */}
      <div className="skill-card__progress">
        <motion.div
          className="skill-card__progress-fill"
          style={{ width }}
        />
      </div>

    </motion.div>
  );
}