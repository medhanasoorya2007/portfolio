import { motion } from "framer-motion";
import "./SectionTitle.css";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  return (
    <motion.div
      className={`section-title section-title--${align}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}

      <h2 className="section-title__heading">{title}</h2>

      {subtitle && (
        <p className="section-title__subtitle">{subtitle}</p>
      )}

      <span className="section-title__rule" aria-hidden="true" />
    </motion.div>
  );
}