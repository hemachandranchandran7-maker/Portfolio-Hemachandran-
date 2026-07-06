import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, Compass, Video, PenTool, CheckCircle, X, ArrowUpRight } from 'lucide-react';
import { services } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import { ProjectItem } from './types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [figmaEmbedProject, setFigmaEmbedProject] = useState<ProjectItem | null>(null);
  const [activeProjectCategory, setActiveProjectCategory] = useState<string | null>(null);

  // Prevent background scrolling and interaction when modal is open
  useEffect(() => {
    if (selectedService || figmaEmbedProject) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('services-modal-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('services-modal-open');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('services-modal-open');
    };
  }, [selectedService, figmaEmbedProject]);

  // Prevent background scrolling while preloader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  // Set up smart scroll spying to highlight navbar items dynamically while scrolling
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'projects', 'skills', 'experience', 'education', 'contact'];
    
    const handleScrollSpy = () => {
      // Check if scrolled near the bottom of the page (to handle the Contact section correctly)
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      // Find the current active section based on proximity to the viewport top
      for (let i = sections.length - 1; i >= 0; i--) {
        const id = sections[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // 120px offset to account for the navbar height and small margins
          if (rect.top <= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    // Run immediately on mount to set correct active section
    handleScrollSpy();

    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
    };
  }, []);

  // Smooth scroll helper for navigating to different portfolio sections
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Calculate top position with offset for the floating Navbar height
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-beige-50 overflow-x-hidden selection:bg-gold-300/30">
      {/* Luxury Red Custom Cursor (Desktop only) */}
      <CustomCursor />
      {/* High-quality Preloader Overlay with exit animation */}
      <AnimatePresence>
        {loading && (
          <Preloader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Premium Ambient Grid Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(#e0d5c8_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-25" />

      {/* Luxury Floating Glassmorphism Navbar */}
      {!activeProjectCategory && (
        <div>
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
        </div>
      )}

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        {!activeProjectCategory && (
          <>
            {/* Page 1: Hero Landing */}
            <Hero onExplore={() => handleNavigate('about')} />

            {/* Page 2: About G Hemachandran */}
            <About />

            {/* Page 3: Professional Services */}
            <Services onSelectService={setSelectedService} />
          </>
        )}

        {/* Page 5: Project Showcase Layout */}
        <Projects onViewFigmaPrototype={setFigmaEmbedProject} activeCategory={activeProjectCategory} setActiveCategory={setActiveProjectCategory} />

        {!activeProjectCategory && (
          <>
            {/* Page 4: Technical & Marketing Skills */}
            <Skills />

            {/* Page 4.5: Work Experience */}
            <Experience />

            {/* Page 4.6: Educational Background */}
            <Education />

            {/* Page 6: Contact & Footer */}
            <Contact />
          </>
        )}
      </main>

      {/* Detailed Modal Overlay on Card Selection */}
      <AnimatePresence>
        {selectedService && (() => {
          const currentObj = services.find((s) => s.id === selectedService);
          if (!currentObj) return null;
          
          // Dynamic Lucide icon lookup map
          const iconMap: Record<string, React.ComponentType<any>> = {
            Megaphone,
            Compass,
            Video,
            PenTool,
          };
          const IconComp = iconMap[currentObj.iconName] || Compass;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-[#0c141c] flex items-center justify-center p-4 sm:p-6"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="bg-beige-50 max-w-2xl w-full rounded-sm border border-gold-400/30 shadow-2xl overflow-y-auto max-h-[90vh] relative p-6 sm:p-8 flex flex-col items-start text-left"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 text-ocean-950 hover:text-gold-500 transition-colors z-10 cursor-pointer outline-none"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 pr-8 text-left w-full">
                  <div className="w-12 h-12 rounded-full bg-ocean-950 text-beige-50 flex items-center justify-center shadow-md shrink-0">
                    <IconComp className="w-5.5 h-5.5" />
                  </div>
                  <div className="text-left w-full">
                    <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-extrabold text-ocean-950 tracking-wide text-left">{currentObj.title}</h3>
                  </div>
                </div>

                <p className="text-ocean-800 text-xs sm:text-sm leading-relaxed mb-6 border-b border-beige-200 pb-6 opacity-95 text-left w-full">
                  {currentObj.description}
                </p>

                <h4 className="font-mono text-[10px] tracking-widest text-ocean-950 uppercase font-bold mb-4 text-left w-full">
                  Core Deliverables & Solutions:
                </h4>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-left w-full">
                  {currentObj.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 bg-white p-4 rounded-xs border border-beige-200/60 shadow-2xs text-left w-full">
                      <CheckCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                      <span className="font-sans text-xs sm:text-sm text-ocean-800 font-medium text-left leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex justify-center border-t border-red-500/20 pt-6 w-full">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-8 py-3 bg-red-600 text-white font-semibold text-xs tracking-widest uppercase hover:bg-red-500 transition-colors duration-300 rounded-xs cursor-pointer text-center"
                  >
                    Let's Work Together
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Figma Interactive Embed Modal */}
      <AnimatePresence>
        {figmaEmbedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] backdrop-blur-md flex flex-col items-center justify-center p-2 sm:p-4 md:p-6"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={() => setFigmaEmbedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="border rounded-2xl shadow-2xl w-full h-full max-h-[92vh] max-w-6xl flex flex-col overflow-hidden relative"
              style={{ background: '#141414', borderColor: 'rgba(220,38,38,0.3)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b" style={{ background: '#1a1a1a', borderColor: 'rgba(220,38,38,0.1)' }}>
                <div className="flex flex-col text-left">
                  <h3 className="font-serif text-base sm:text-xl font-bold text-white tracking-wide">
                    {figmaEmbedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Direct open link button */}
                  <a
                    href={figmaEmbedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 shadow-md text-white hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #dc2626, #991b1b)' }}
                    title="Open directly in a new tab if embed doesn't load"
                  >
                    Open Link <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {/* Close button */}
                  <button
                    onClick={() => setFigmaEmbedProject(null)}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.8)' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'}
                    aria-label="Close interactive modal"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Main Embed Content Iframe */}
              <div className="flex-1 w-full relative min-h-0" style={{ background: '#0a0a0a' }}>
                <iframe
                  className="relative z-10 w-full h-full border-0 shadow-inner"
                  src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaEmbedProject.link || '')}`}
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
