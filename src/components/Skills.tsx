import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Video, 
  Compass, 
  PenTool, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  LineChart, 
  Search, 
  Mail, 
  Scissors, 
  Image, 
  Palette, 
  Layout,
  Share2,
  Workflow,
  Target,
  Megaphone
} from 'lucide-react';

const skillCards = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    icon: TrendingUp,
    color: 'from-amber-500/20 to-gold-500/20 border-gold-500/30',
    activeBorder: 'border-gold-400',
    glowColor: 'bg-gold-500/10',
    accentColor: 'text-gold-400',
    skills: [
      'Social Media Marketing',
      'Content Strategy',
      'Meta Ads',
      'Google Ads',
      'SEO',
      'Email Marketing'
    ],
    tools: [
      { name: 'Google Ads', icon: Target },
      { name: 'Meta Ads Manager', icon: Megaphone },
      { name: 'Google Analytics', icon: LineChart },
      { name: 'Meta Business Suite', icon: Share2 },
      { name: 'Mailchimp', icon: Mail }
    ]
  },
  {
    id: 'video',
    title: 'Video Editing',
    icon: Video,
    color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30',
    activeBorder: 'border-blue-400',
    glowColor: 'bg-blue-500/10',
    accentColor: 'text-blue-400',
    skills: [
      'Motion Graphics',
      'Color Grading',
      'Audio Editing',
      'Visual Effects (VFX)',
      'Video Transitions',
      'Storytelling',
      'Short-form Video Editing',
      'Long-form Video Editing'
    ],
    tools: [
      { name: 'Adobe Premiere Pro', icon: Video },
      { name: 'Adobe After Effects', icon: Sparkles },
      { name: 'CapCut', icon: Scissors },
      { name: 'DaVinci Resolve', icon: Palette }
    ]
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    icon: Compass,
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
    activeBorder: 'border-emerald-400',
    glowColor: 'bg-emerald-500/10',
    accentColor: 'text-emerald-400',
    skills: [
      'Wireframing',
      'Interactive Prototyping',
      'Responsive Design',
      'User Flow Design',
      'High-Fidelity Design'
    ],
    tools: [
      { name: 'Figma', icon: Compass },
      { name: 'Adobe XD', icon: Layout },
      { name: 'Photoshop', icon: Image }
    ]
  },
  {
    id: 'graphic',
    title: 'Graphic Design',
    icon: PenTool,
    color: 'from-purple-500/20 to-fuchsia-500/20 border-purple-500/30',
    activeBorder: 'border-purple-400',
    glowColor: 'bg-purple-500/10',
    accentColor: 'text-purple-400',
    skills: [
      'Logo Design',
      'Brand Identity Design',
      'Typography',
      'Color Theory',
      'Layout Design',
      'Print Design',
      'Social Media Design',
      'Creative Visual Design'
    ],
    tools: [
      { name: 'Adobe Illustrator', icon: PenTool },
      { name: 'Photoshop', icon: Image },
      { name: 'Canva', icon: Palette }
    ]
  }
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const children = container.children;
    if (children.length === 0) return;

    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    let targetIndex = 0;

    // A threshold to handle boundaries more reliably at the end or start of the scroll view
    if (scrollLeft <= 15) {
      targetIndex = 0;
    } else if (scrollLeft >= maxScroll - 15) {
      targetIndex = children.length - 1;
    } else {
      const containerCenter = container.getBoundingClientRect().left + container.clientWidth / 2;
      let closestDistance = Infinity;
      let closestIndex = 0;

      for (let i = 0; i < children.length; i++) {
        const child = children[i] as HTMLElement;
        const childRect = child.getBoundingClientRect();
        const childCenter = childRect.left + childRect.width / 2;
        const distance = Math.abs(childCenter - containerCenter);
        
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      }
      targetIndex = closestIndex;
    }
    
    setActiveIndex((prev) => (prev !== targetIndex ? targetIndex : prev));
  };

  const scrollToCard = (index: number) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const children = container.children;
    const child = children[index] as HTMLElement;
    if (!child) return;

    const childOffsetLeft = child.offsetLeft;
    const childWidth = child.clientWidth;
    const containerWidth = container.clientWidth;

    // Mathematically accurate container centering calculation
    const targetScrollLeft = (childOffsetLeft - container.offsetLeft) - (containerWidth - childWidth) / 2;
    const maxScroll = container.scrollWidth - containerWidth;
    
    // Constrain scroll value to bounds
    const safeScrollLeft = Math.max(0, Math.min(maxScroll, targetScrollLeft));

    container.scrollTo({
      left: safeScrollLeft,
      behavior: 'smooth'
    });
    
    setActiveIndex(index);
  };

  const scrollLeft = () => {
    const nextIndex = Math.max(0, activeIndex - 1);
    scrollToCard(nextIndex);
  };

  const scrollRight = () => {
    const nextIndex = Math.min(skillCards.length - 1, activeIndex + 1);
    scrollToCard(nextIndex);
  };

  // Add listener for passive scroll performance and window resize
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('resize', handleScroll);
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const requestRef = useRef<number>();
  const directionRef = useRef<number>(1);

  // Fast continuous auto-scroll (Ping-Pong marquee)
  useEffect(() => {
    const animate = () => {
      if (containerRef.current && isAutoPlaying) {
        const container = containerRef.current;
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        // Move container continuously
        container.scrollLeft += 1.5 * directionRef.current;
        
        // Reverse direction at edges
        if (container.scrollLeft >= maxScroll - 1) {
          directionRef.current = -1;
        } else if (container.scrollLeft <= 1) {
          directionRef.current = 1;
        }
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isAutoPlaying]);

  return (
    <section id="skills" className="relative pt-8 pb-16 md:pt-10 md:pb-20 text-white overflow-hidden" style={{ background: '#0d0505' }}>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Decorative Orbs */}
      <div className="absolute top-[-5%] right-[-5%] w-[55vw] h-[55vw] rounded-full pointer-events-none" style={{ background: 'rgba(185,28,28,0.12)', filter: 'blur(100px)' }} />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'rgba(185,28,28,0.10)', filter: 'blur(110px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'rgba(185,28,28,0.08)', filter: 'blur(120px)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
              My Skills
            </h2>
            <p className="mt-4 text-sm md:text-base text-beige-100/70 leading-relaxed">
              Combining technical knowledge, creative thinking, and modern tools to deliver high-quality digital solutions.
            </p>
          </motion.div>

          {/* Navigation Controls */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mt-4"
          >
            <button
              onClick={scrollLeft}
              disabled={activeIndex === 0}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                activeIndex === 0 
                  ? 'border-white/10 text-white/25 cursor-not-allowed' 
                  : 'border-white/20 text-white hover:bg-white/10 hover:border-white/40 cursor-pointer'
              }`}
              aria-label="Previous card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              disabled={activeIndex === skillCards.length - 1}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                activeIndex === skillCards.length - 1 
                  ? 'border-white/10 text-white/25 cursor-not-allowed' 
                  : 'border-white/20 text-white hover:bg-white/10 hover:border-white/40 cursor-pointer'
              }`}
              aria-label="Next card"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Horizontal Scroll Window */}
        <div 
          className="relative -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          onTouchStart={() => setIsAutoPlaying(false)}
          onTouchEnd={() => setIsAutoPlaying(true)}
        >
          <div 
            ref={containerRef}
            className="flex gap-4 md:gap-8 overflow-x-auto py-6 no-scrollbar cursor-grab active:cursor-grabbing"
            style={{ scrollPaddingLeft: '1rem', scrollPaddingRight: '1rem' }}
          >
            {skillCards.map((card, idx) => {
              const IconComp = card.icon;
              const isActive = idx === activeIndex;

              return (
                <div
                  key={card.id}
                  className="snap-center shrink-0"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.02 : 0.95,
                      opacity: isActive ? 1 : 0.6,
                      y: isActive ? -10 : 0,
                    }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className={`w-[270px] min-[360px]:w-[310px] sm:w-[360px] md:w-[440px] rounded-2xl p-5 sm:p-8 bg-gradient-to-br ${card.color} backdrop-blur-md border ${
                      isActive ? card.activeBorder : 'border-white/10'
                    } shadow-2xl transition-all duration-500 relative overflow-hidden flex flex-col justify-between h-[450px] sm:h-[480px] text-left`}
                  >
                    {/* Inner glowing element */}
                    <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full ${card.glowColor} blur-2xl transition-all duration-500 ${
                      isActive ? 'opacity-100 scale-110' : 'opacity-70'
                    }`} />

                    <div>
                      {/* Card Header */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border transition-all duration-500 shadow-md ${
                          isActive ? 'scale-110 border-white/40' : 'border-white/20'
                        }`}>
                          <IconComp className={`w-6 h-6 transition-transform duration-500 ${card.accentColor} ${isActive ? 'scale-110' : ''}`} />
                        </div>
                        <div>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                            {card.title}
                          </h3>
                        </div>
                      </div>

                      {/* Skills list */}
                      <div className="mb-6">
                        <h4 className="font-mono text-[10px] tracking-wider text-white/40 uppercase font-bold mb-3">
                          Core Capabilities
                        </h4>
                        <ul className="grid grid-cols-2 gap-3">
                          {card.skills.map((skill, sIdx) => (
                            <motion.li 
                              key={sIdx} 
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: sIdx * 0.1 }}
                              whileHover={{ x: 5 }}
                              className="flex items-start gap-2 text-[10px] min-[360px]:text-xs sm:text-sm text-beige-100/90 font-medium leading-tight cursor-default"
                            >
                              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 transition-colors group-hover:border-white/30">
                                <Check className={`w-2 h-2 sm:w-2.5 sm:h-2.5 ${card.accentColor}`} />
                              </span>
                              <span>{skill}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tools section */}
                    <div className="border-t border-white/10 pt-5 mt-auto">
                      <h4 className="font-mono text-[10px] tracking-wider text-white/40 uppercase font-bold mb-4">
                        Industry Tools & Stack
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {card.tools.map((tool, tIdx) => {
                          const ToolIcon = tool.icon;
                          return (
                            <motion.div
                              key={tool.name}
                              animate={isActive ? {
                                y: [0, -4, 0],
                                transition: {
                                  duration: 3,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: tIdx * 0.25,
                                }
                              } : { y: 0 }}
                              className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold text-white/90 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                            >
                              <ToolIcon className={`w-3.5 h-3.5 ${card.accentColor}`} />
                              <span>{tool.name}</span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {skillCards.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                activeIndex === idx 
                  ? 'w-8' 
                  : 'w-2.5 hover:opacity-60'
              }`}
              style={{ background: activeIndex === idx ? '#dc2626' : 'rgba(220,38,38,0.25)' }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
