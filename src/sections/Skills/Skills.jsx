import { motion } from 'framer-motion';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';
import SkillCarousel from './SkillCarousel.jsx';
import { skills, marqueeTech } from '../../data/skillsInfo.js';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="skills__bg" aria-hidden="true" />

      <div className="container skills__head">
        <SectionTitle
          eyebrow="Skills"
          title="The toolkit behind the work"
          subtitle="Technologies I reach for daily — refined through real projects, not just tutorials."
        />
      </div>

      <motion.div
        className="skills__carousel-wrap"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <SkillCarousel skills={skills} />
      </motion.div>

      <div className="skills__marquee" aria-hidden="true">
        <div className="skills__marquee-track">
          {[...marqueeTech, ...marqueeTech].map((t, i) => (
            <span className="skills__marquee-item" key={`${t}-${i}`}>
              {t}
              <span className="skills__marquee-dot">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="skills__wordmark" aria-hidden="true">
        SKILLS
      </div>
    </section>
  );
}
