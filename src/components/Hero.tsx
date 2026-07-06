import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Linkedin, Instagram, Github } from 'lucide-react';

const BehanceIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    className={`${className} fill-current`}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
  </svg>
);


interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const [typedTitle, setTypedTitle] = useState('');
  const fullName = 'G Hemachandran';

  // Custom typing effect for name
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedTitle(fullName.slice(0, index + 1));
      index++;
      if (index >= fullName.length) {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex flex-col justify-center overflow-hidden text-white"
    >
      {/* Background image with subtle breathing animation */}
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        src="/bg_image.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />


      {/* Content Container — pushed to far left */}
      <div className="relative z-10 w-full pl-4 md:pl-10 lg:pl-16 flex flex-col items-start text-left">

        {/* Creative Freelancer Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-red-950/40 backdrop-blur-sm border border-red-400/40 rounded-full px-5 py-2 inline-flex items-center gap-2.5 shadow-sm mb-6 select-none"
        >
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse shrink-0" />
          <span className="text-[10px] md:text-xs tracking-[0.2em] text-red-200 font-bold uppercase" style={{ fontFamily: "'Space Mono', monospace" }}>
            Creative Freelancer
          </span>
        </motion.div>

        {/* Main Heading */}
        <div className="mb-2">
          <h1 className="text-4xl min-[360px]:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '-0.01em' }}>
            <span className="text-white/90">Hello, I'm</span><br />
            <span className="relative inline-block" style={{ color: '#ffc5c5', textShadow: '0 0 40px rgba(220,50,50,0.8), 0 0 80px rgba(220,50,50,0.3)', fontFamily: "'Cormorant Garamond', serif" }}>
              {typedTitle}
            </span>
          </h1>
        </div>

        {/* Subtitle / Role */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="-mt-5 text-base md:text-lg lg:text-2xl font-bold tracking-wide leading-relaxed"
          style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}
        >
          Digital Marketer • Video Editor • UI/UX Designer • Graphic Designer
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mt-4 max-w-md text-sm md:text-base leading-relaxed"
          style={{ color: 'rgba(255,220,220,0.80)', fontFamily: "'Lora', Georgia, serif", fontWeight: 400, letterSpacing: '0.02em' }}
        >
          Creativity. Strategy. Impactful Digital Experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0 }}
          className="mt-8 flex flex-row items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollToSection('projects')}
            className="px-7 py-3.5 text-white font-medium text-xs tracking-widest uppercase transition-shadow duration-300 shadow-lg hover:shadow-red-900/50 rounded-sm cursor-pointer flex items-center gap-2 outline-none"
            style={{ background: 'linear-gradient(135deg, #dc2626, #991b1b)' }}
          >
            Explore My Work <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(220,38,38,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleScrollToSection('contact')}
            className="px-7 py-3.5 bg-transparent font-medium text-xs tracking-widest uppercase transition-colors duration-300 rounded-sm cursor-pointer flex items-center gap-2 outline-none"
            style={{ border: '2px solid rgba(248,113,113,0.7)', color: '#fca5a5' }}
          >
            Contact Me <Mail className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>

        {/* Minimalist social icon links right below CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="mt-8 flex items-center justify-start gap-4"
        >
          <a
            href="https://www.linkedin.com/in/hemachandran03"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 active:scale-95"
            style={{ border: '1px solid rgba(248,113,113,0.4)', color: '#fca5a5', background: 'rgba(127,29,29,0.25)' }}
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4 transition-transform group-hover:scale-110" />
          </a>
          <a
            href="https://github.com/hemachandranchandran7-maker"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 active:scale-95"
            style={{ border: '1px solid rgba(248,113,113,0.4)', color: '#fca5a5', background: 'rgba(127,29,29,0.25)' }}
            aria-label="GitHub"
          >
            <Github className="w-4 h-4 transition-transform group-hover:scale-110" />
          </a>
          <a
            href="https://www.behance.net/hemachandran03"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 active:scale-95"
            style={{ border: '1px solid rgba(248,113,113,0.4)', color: '#fca5a5', background: 'rgba(127,29,29,0.25)' }}
            aria-label="Behance"
          >
            <BehanceIcon className="w-4.5 h-4.5 transition-transform group-hover:scale-110" />
          </a>
          <a
            href="https://www.instagram.com/pixro_lab"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group hover:scale-110 active:scale-95"
            style={{ border: '1px solid rgba(248,113,113,0.4)', color: '#fca5a5', background: 'rgba(127,29,29,0.25)' }}
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
          </a>
        </motion.div>
      </div>

    </section>
  );
}
