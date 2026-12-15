import { useEffect } from 'react';

import { About } from './sections/About';
import { Connect } from './sections/Connect';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';

/** Fades `.reveal` elements in as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function App() {
  useReveal();

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <About />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
