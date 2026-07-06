import React from 'react';
import { motion } from 'motion/react';
import { services } from '../data';
import { Megaphone, Compass, Video, PenTool, CheckCircle, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (id: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  // Dynamic Lucide icon lookup map
  const iconMap: Record<string, React.ComponentType<any>> = {
    Megaphone,
    Compass,
    Video,
    PenTool,
  };

  return (
    <section id="services" className="relative pt-12 pb-8 md:pt-16 md:pb-10" style={{ background: '#0d0505' }}>
      
      {/* Red ambient glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[0%] left-[-5%] w-[70vw] h-[70vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.22), transparent)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-[0%] right-[-10%] w-[60vw] h-[60vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.18), transparent)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-8 md:mb-10"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: '#ef4444' }}>
            WHAT I OFFER
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            My Services
          </h2>
          <p className="mt-4 text-sm md:text-base max-w-xl" style={{ color: '#d1d5db' }}>
            Delivering creative solutions that blend design, innovation, and strategy to help brands grow, connect, and leave a lasting impression.
          </p>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComp = iconMap[service.iconName] || Compass;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onClick={() => onSelectService(service.id)}
                className="relative group backdrop-blur-md p-6 rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col h-full text-left"
                style={{ background: '#1a0a0a', border: '1px solid rgba(220,38,38,0.35)' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.5)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.18)'}
              >
                {/* Corner number */}
                <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center" style={{ borderBottom: '1px solid rgba(220,38,38,0.2)', borderLeft: '1px solid rgba(220,38,38,0.2)', borderBottomLeftRadius: '8px' }}>
                  <span className="font-mono text-[9px] font-semibold" style={{ color: '#ef4444' }}>
                    {`0${index + 1}`}
                  </span>
                </div>

                <div className="relative z-10 flex flex-col flex-grow justify-between text-left">
                  <div className="flex flex-col items-start text-left w-full">
                    {/* Icon bubble */}
                    <motion.div 
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-md transition-all duration-500 shrink-0" 
                      style={{ background: 'rgba(185,28,28,0.2)', border: '1px solid rgba(220,38,38,0.4)' }}
                      whileHover={{ rotate: [0, -15, 15, -15, 0], scale: 1.15, transition: { duration: 0.5 } }}
                    >
                      <IconComp className="w-5 h-5" style={{ color: '#f87171' }} />
                    </motion.div>

                    {/* Title */}
                    <h3 className="font-serif text-lg md:text-xl font-bold mb-2 tracking-wide text-left text-white group-hover:text-red-400 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs md:text-sm leading-relaxed mb-3 text-left min-h-0 md:min-h-[64px] lg:min-h-[48px]" style={{ color: '#d1d5db' }}>
                      {service.description}
                    </p>
                  </div>

                  {/* Bullets & Action */}
                  <div className="flex flex-col flex-grow justify-between mt-auto w-full text-left">
                    <ul className="space-y-1.5 mb-4 pt-3 text-left" style={{ borderTop: '1px solid rgba(220,38,38,0.15)' }}>
                      {service.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-[11px] md:text-xs text-left" style={{ color: '#d1d5db' }}>
                          <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#ef4444' }} />
                          <span className="leading-tight text-left">{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action */}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest font-bold uppercase transition-colors duration-300 mt-auto pt-2 text-left" style={{ color: '#ef4444' }}>
                      View Service Details <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
