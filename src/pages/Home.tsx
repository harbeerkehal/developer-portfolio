import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Skills from '../sections/Skills';


function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const section = document.getElementById(
        hash.substring(1)
      );

      section?.scrollIntoView({
        behavior: 'instant',
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);
  
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Experience />

        <Projects />

        <Skills />

        <section
          id="about"
          className="section section-dark"
        >
          <div className="container">
            <p className="mono-label">
              05 / About
            </p>

            <hr
              className="divider"
              style={{ margin: '24px 0 40px' }}
            />

            <h2>About Me.</h2>
          </div>
        </section>

        <section
          id="contact"
          className="section section-light"
        >
          <div className="container">
            <p className="mono-label">
              06 / Contact
            </p>

            <hr
              className="divider"
              style={{ margin: '24px 0 40px' }}
            />

            <h2>Let's Work Together.</h2>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
