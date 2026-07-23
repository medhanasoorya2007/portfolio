import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";
import { personalInfo, profileImage } from "../../data/personalInfo.js";
import "./Hero.css";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero__bg">
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">

        {/* Left Content */}
        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={item} className="hero__available">
            <span className="hero__available-dot" />
            Available for full-time roles
          </motion.span>

          <motion.p variants={item} className="hero__greeting">
            {personalInfo.greeting}
          </motion.p>

          <motion.h1 variants={item} className="hero__name">
            {personalInfo.name}
          </motion.h1>

          <motion.p variants={item} className="hero__role">
            {personalInfo.role}
          </motion.p>

          <motion.p variants={item} className="hero__intro">
            {personalInfo.heroIntro}
          </motion.p>

          <motion.div variants={item} className="hero__actions">
            <motion.button
              className="btn btn-primary hero__btn"
              onClick={() => go("projects")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
              <FaArrowRight />
            </motion.button>

            <motion.button
              className="btn btn-ghost hero__btn"
              onClick={() => go("contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
              <FaEnvelope />
            </motion.button>
          </motion.div>

          <motion.div variants={item} className="hero__socials">
            {personalInfo.socials.map(({ id, url, icon: Icon, label }) => (
              <motion.a
                key={id}
                href={url}
                target={url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="hero__social"
                aria-label={label}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="hero__image-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero__image__container"
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <div className="hero__image__glow" />

            <img
              src={profileImage}
              alt={`${personalInfo.name} — ${personalInfo.role}`}
              className="hero__image"
            />
          </motion.div>

          {personalInfo.stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className={`hero__stat hero__stat-${index + 1}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 1 + index * 0.2,
              }}
            >
              <span className="stat__number">
                {stat.value}
                {stat.suffix}
              </span>

              <span className="stat__label">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.button
        className="hero__scroll"
        onClick={() => go("about")}
        aria-label="Scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span></span>
        <span></span>
      </motion.button>
    </section>
  );
}