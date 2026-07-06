import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [dots, setDots] = useState(0);

  const roles = [
    "Digital Marketer",
    "Video Editor",
    "UI/UX Designer",
    "Graphic Designer"
  ];

  const [roleIdx, setRoleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect sequence
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const activeRole = roles[roleIdx];
    
    if (!isDeleting) {
      if (currentText !== activeRole) {
        // Continue typing
        timer = setTimeout(() => {
          setCurrentText(activeRole.slice(0, currentText.length + 1));
        }, 85);
      } else {
        // Word is fully typed
        if (roleIdx === roles.length - 1) {
          // It's the final role! Hold for a moment then finish the preloader
          timer = setTimeout(() => {
            onComplete();
          }, 1600);
        } else {
          // Pause before deleting
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 1200);
        }
      }
    } else {
      if (currentText !== "") {
        // Backspacing
        timer = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, 40);
      } else {
        // Fully deleted, move to the next role
        setIsDeleting(false);
        setRoleIdx((prev) => prev + 1);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIdx, onComplete]);

  // Dot bouncing/cycling animation helper
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev + 1) % 4);
    }, 450);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } 
      }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center text-white selection:bg-red-500/20"
      style={{ background: '#0a0a0a' }}
    >
      {/* Premium Luxury Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft elegant radial glowing mesh in the center */}
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] sm:w-[50vw] sm:h-[50vw] rounded-full blur-[120px]" style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.1), transparent)' }} />
        {/* Subtle grid texture */}
        <div className="absolute inset-0 opacity-35" style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '4rem 4rem' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Profile Photo Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ 
            scale: 1, 
            transition: { 
              type: 'spring',
              stiffness: 110,
              damping: 15,
              delay: 0.2 
            }
          }}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(220,38,38,0.2)] flex items-center justify-center mb-8 relative border border-red-500/30 bg-[#1a1a1a]"
        >
          {/* Subtle highlight inner border */}
          <div className="absolute inset-0 rounded-[2rem] border border-white/10 pointer-events-none z-10" />
          
          <motion.img 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            src="/photo_front.jpeg" 
            alt="Hemachandran" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Name - Matches the requested name "Hemachandran G" */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-2.5"
        >
          Hemachandran G
        </motion.h2>

        {/* Profession Tagline - Typing Effect */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="font-mono text-sm sm:text-base tracking-wider font-bold uppercase opacity-90 mb-8 min-h-[1.5rem]"
          style={{ color: '#ef4444' }}
        >
          <span className="text-white/70 font-medium">I'm a </span>
          <span>{currentText}</span>
          <span className="animate-pulse ml-1 inline-block w-[2px] h-3.5 sm:h-4 align-middle" style={{ background: '#ef4444' }} />
        </motion.p>

        {/* Three Animated Loader Dots - matches the screenshot styled beautifully */}
        <div className="flex items-center justify-center gap-2">
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              initial={{ scale: 0.7, opacity: 0.3 }}
              animate={{
                scale: dots === index ? 1.3 : 0.85,
                opacity: dots === index ? 1 : 0.4,
              }}
              transition={{ duration: 0.3 }}
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
              style={{ background: '#ef4444' }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
