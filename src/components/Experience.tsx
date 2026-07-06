import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Building2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Digital Marketing Intern',
      company: 'Scode Software Solutions',
      location: 'Cuddalore, India',
      period: 'Nov 2025 - April 2026',
      description: 'Worked as a Digital Marketing Intern handling digital content creation, social media management, client pages, and creative marketing solutions.',
      bullets: [
        'Managed social media marketing activities and client pages.',
        'Created engaging content for digital platforms.',
        'Handled content writing and content strategy.',
        'Edited promotional videos and marketing videos.',
        'Designed posters and creative social media assets.',
        'Planned and scheduled social media posts.',
        'Coordinated with clients and managed their digital presence.'
      ]
    }
  ];

  return (
    <section id="experience" className="relative pt-16 pb-8" style={{ background: '#0d0505' }}>
      {/* Red ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[0%] right-[-5%] w-[70vw] h-[70vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.22), transparent)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-[0%] left-[-10%] w-[60vw] h-[60vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.18), transparent)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: '#ef4444' }}>
            MY JOURNEY
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white">
            Work Experience
          </h2>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative ml-2 sm:ml-4 md:ml-8 pl-4 sm:pl-8 md:pl-12 space-y-8" style={{ borderLeft: '1px solid rgba(220,38,38,0.3)' }}>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[29px] sm:-left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110" style={{ background: '#1a0505', border: '2px solid #dc2626' }}>
                <Briefcase className="w-3 h-3" style={{ color: '#f87171' }} />
              </div>

              {/* Card */}
              <div className="backdrop-blur-md p-5 md:p-6 rounded-xl transition-all duration-300" style={{ background: '#1a0a0a', border: '1px solid rgba(220,38,38,0.35)' }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm font-medium" style={{ color: '#d1d5db' }}>
                      <span className="flex items-center gap-1.5">
                        <Building2 className="w-4 h-4" style={{ color: '#ef4444' }} />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5" style={{ color: '#d1d5db' }}>
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold self-start md:self-center whitespace-nowrap shrink-0" style={{ background: 'rgba(185,28,28,0.15)', border: '1px solid rgba(220,38,38,0.3)', color: '#f87171' }}>
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: '#d1d5db' }}>
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm leading-relaxed text-left" style={{ color: '#d1d5db' }}>
                      <span className="mt-1.5 shrink-0" style={{ color: '#ef4444' }}>•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
