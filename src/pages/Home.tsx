import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Skills from '../sections/Skills';
import About from '../sections/About';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';

function Home() {
  const { hash, key } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const section = document.getElementById(
          hash.substring(1)
        );

        section?.scrollIntoView({
          behavior: prefersReducedMotion ? 'instant' : 'smooth',
          block: 'start',
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'instant',
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Experience />

        <Projects />

        <Skills />

        <About />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;
