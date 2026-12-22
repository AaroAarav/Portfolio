import { useMemo } from 'react';
import { profile } from './data/profile';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => profile.navSections.map((section) => section.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="min-h-screen flex flex-col">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="flex-1">
          <Hero />
          <Projects />
          <Experience />
          <About />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
