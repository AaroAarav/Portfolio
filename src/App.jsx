import { useCallback, useMemo, useState } from 'react';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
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
  const [expandedProjects, setExpandedProjects] = useState({});
  const sectionIds = useMemo(() => profile.navSections.map((section) => section.id), []);
  const activeSection = useActiveSection(sectionIds);

  const toggleProject = useCallback((projectId) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  }, []);

  const openRoomBotSimulator = useCallback(() => {
    setExpandedProjects((prev) => ({ ...prev, roombot: true }));
    const el = document.getElementById('project-roombot');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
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
            <Hero onOpenRoomBot={openRoomBotSimulator} />
            <Projects
              expandedProjects={expandedProjects}
              onToggleProject={toggleProject}
            />
            <Experience />
            <About />
            <Contact />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
