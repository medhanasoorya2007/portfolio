import { motion } from 'framer-motion';
import './SectionTitle.css';

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={`section-title section-title--${align}`}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {eyebrow && (
        <motion.span variants={item} className="eyebrow">
          {eyebrow}
        </motion.span>
      )}

      <motion.h2 variants={item} className="section-title__heading">
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p variants={item} className="section-title__subtitle">
          {subtitle}
        </motion.p>
      )}

      <motion.span
        variants={item}
        className="section-title__rule"
        aria-hidden="true"
      />
    </motion.div>
  );
}
