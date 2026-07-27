import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';
import { personalInfo } from '../../data/personalInfo.js';
import './Footer.css';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="footer">
      <motion.div
        className="container footer__inner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark">DS</span>
            <div>
              <p className="footer__name">{personalInfo.name}</p>
              <p className="footer__role">{personalInfo.role}</p>
            </div>
          </div>
        </div>

        <div className="footer__mid">
          <div className="footer__socials">
            {personalInfo.socials.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target={
                    social.url.startsWith('mailto:') ? undefined : '_blank'
                  }
                  rel="noopener noreferrer"
                  className="footer__social"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Built with React,
            Framer Motion & care.
          </p>
          <p className="footer__hint">Designed & developed from scratch</p>
        </div>
      </motion.div>

      <div className="footer__wordmark" aria-hidden="true">
        <span>SOORYA</span>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            className="footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ y: -3 }}
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
