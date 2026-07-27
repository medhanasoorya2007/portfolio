import { motion } from 'framer-motion';
import './About.css';
import { personalInfo } from '../../data/personalInfo.js';
import { marqueeTech } from '../../data/skillsInfo.js';
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx';

const whatIBuild = [
  'Full Stack Web Applications',
  'REST APIs',
  'Responsive User Interfaces',
  'AI/ML Solutions',
  'Scalable Backend Systems',
  'Problem Solving',
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionTitle eyebrow="About" title="About Me" />
        <div className="about__layout">
          {/* Left Column */}
          <motion.div
            className="about__left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="about__stats-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {personalInfo.stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="about__stat-item"
                  variants={statVariants}
                >
                  <div className="about__stat-value">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="about__stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            <div className="about__divider"></div>

            <motion.div
              className="about__education-card"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="about__edu-title">
                {personalInfo.about.education.degree}
              </h4>
              <h5 className="about__edu-degree">
                {personalInfo.about.education.school}
              </h5>
              <p className="about__edu-period">
                {personalInfo.about.education.period}
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="about__right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="about__title">
              Building scalable software with MERN and AI/ML.
            </h2>

            <p className="about__description">
              I build modern web applications with the MERN Stack and explore
              AI/ML to create intelligent, scalable solutions. I enjoy
              transforming ideas into clean, efficient software with a strong
              focus on performance, usability, and continuous learning.
            </p>

            <div className="about__what-i-build">
              <h3 className="about__section-subtitle">What I Build</h3>
              <motion.ul
                className="about__build-list"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                {whatIBuild.map((item, idx) => (
                  <motion.li key={idx} variants={statVariants}>
                    <span className="about__check">✓</span> {item}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <div className="about__technologies">
              <h3 className="about__section-subtitle">Technologies</h3>
              <div className="about__tech-chips">
                {marqueeTech.map((tech) => (
                  <motion.span
                    key={tech}
                    className="about__chip"
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
