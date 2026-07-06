import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 backdrop-blur-md border-b border-red-900/30 shadow-sm'
            : 'py-6 bg-transparent'
        }`}
        style={isScrolled ? { background: 'rgba(20,4,4,0.75)' } : {}}
      >
        <div className="w-full pl-4 md:pl-10 lg:pl-16 pr-6 md:pr-10 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('projects')}
            className="group flex items-center gap-3 cursor-pointer text-left"
          >
            {/* GH Initials Box */}
            <div className="w-9 h-9 flex items-center justify-center rounded-md shrink-0 bg-red-950/50 border border-red-400/30 group-hover:border-red-400/80 group-hover:bg-red-900/40 transition-all duration-300">
              <span className="font-serif text-sm font-semibold text-red-200 group-hover:text-white transition-colors duration-300">
                GH
              </span>
            </div>
            {/* Full Name */}
            <span className="font-serif text-[10px] min-[360px]:text-xs md:text-sm font-semibold tracking-[0.15em] min-[360px]:tracking-[0.25em] uppercase whitespace-nowrap text-red-200/90 group-hover:text-white transition-colors duration-300">
              G Hemachandran
            </span>
          </button>

          {/* Desktop Navigation - Elegant Floating Capsule / Pill Bar from Reference Image */}
          <div className="hidden lg:flex items-center gap-4">
            <nav className="flex items-center">
              <div className="rounded-full p-1 flex items-center gap-0.5 shadow-md backdrop-blur-md bg-red-950/40 border border-red-700/30">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`relative px-4.5 py-1.5 text-xs md:text-[13px] font-medium tracking-wide rounded-full cursor-pointer transition-colors duration-300 ${
                        isActive 
                          ? 'text-white font-semibold' 
                          : 'text-red-200/80 hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activePill"
                          className="absolute inset-0 rounded-full z-0 bg-red-700/60 border border-red-400/40"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* Mobile Menu Button - Premium Animated Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full backdrop-blur-xs transition-all duration-300 cursor-pointer z-50 relative group outline-none"
            style={{ background: 'rgba(127,29,29,0.4)', border: '1px solid rgba(248,113,113,0.35)', color: '#fca5a5' }}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-3 flex flex-col justify-between items-center relative">
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block absolute top-0"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block absolute top-1.5"
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block absolute top-3"
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu - Capsule & Sidebar Hybrid */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-ocean-950/40 backdrop-blur-xs z-40 lg:hidden"
            />

            {/* Slide-out Sidebar Drawer from the right */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-[280px] sm:w-[320px] backdrop-blur-xl z-40 lg:hidden shadow-2xl border-l p-6 pt-24 flex flex-col justify-between overflow-y-auto"
              style={{ background: 'rgba(13,5,5,0.98)', borderColor: 'rgba(220,38,38,0.2)' }}
            >
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1.5 border-b pb-4" style={{ borderColor: 'rgba(220,38,38,0.2)' }}>
                  <span className="font-serif text-sm font-extrabold text-white">
                    G HEMACHANDRAN
                  </span>
                </div>

                <nav className="flex flex-col gap-1.5">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => handleNavClick(item.id)}
                        className={`px-4 py-3 text-sm font-semibold tracking-wide rounded-lg cursor-pointer text-left transition-all duration-200 flex items-center justify-between ${
                          isActive 
                            ? 'font-bold border-l-4 text-white' 
                            : 'hover:text-white transition-colors duration-300'
                        }`}
                        style={isActive ? { background: 'rgba(220,38,38,0.15)', borderColor: '#ef4444' } : { color: '#d1d5db' }}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[9px]" style={{ color: isActive ? '#fca5a5' : '#9ca3af' }}>
                          {`0${idx + 1}`}
                        </span>
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t flex flex-col gap-2" style={{ borderColor: 'rgba(220,38,38,0.2)' }}>
                <p className="font-mono text-[9px] tracking-widest uppercase font-bold" style={{ color: '#ef4444' }}>
                  Direct connection
                </p>
                <a
                  href="mailto:hemez.chandran@gmail.com"
                  className="font-sans text-xs font-semibold transition-colors break-words outline-none"
                  style={{ color: '#d1d5db' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#d1d5db'}
                >
                  hemez.chandran@gmail.com
                </a>
                <a
                  href="tel:+916381904633"
                  className="font-sans text-xs font-semibold transition-colors break-words outline-none mt-1"
                  style={{ color: '#d1d5db' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#d1d5db'}
                >
                  +91 63819 04633
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

