import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import Hero from './sections/Hero/Hero.jsx';
import About from './sections/About/About.jsx';
import Skills from './sections/Skills/Skills.jsx';
import Projects from './sections/Projects/Projects.jsx';
import Contact from './sections/Contact/Contact.jsx';
export default function App() {

  return (
    <>

      <AnimatePresence>

        <Navbar />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </motion.main>

        <Footer />
      </AnimatePresence>
    </>
  );
}
