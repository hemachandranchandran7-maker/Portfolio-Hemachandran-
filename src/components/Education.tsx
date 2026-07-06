import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';

export default function Education() {
  const educations = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Sri Manakula Vinayagar Engineering College, Puducherry, India',
      period: '2024 - 2026',
      details: 'Specializing in advanced software paradigms, digital applications, system architectures, and engineering concepts.',
    },
    {
      degree: 'Bachelor of Commerce (Cooperative Management)',
      institution: 'Rajiv Gandhi Arts and Science College, Puducherry, India',
      period: '2021 - 2024',
      details: 'Studied financial management, organizational cooperative administration, business analysis, and information systems.',
    },
    {
      degree: 'Class XII (Higher Secondary)',
      institution: 'Mutharaiyar Higher Secondary School, Puducherry, India',
      period: '2020 - 2021',
      details: 'Graduated with a focus on analytical thinking, science stream fundamentals, and extracurricular designs.',
    },
    {
      degree: 'Class X (Secondary School)',
      institution: 'Mutharaiyar Higher Secondary School, Puducherry, India',
      period: '2018 - 2019',
      details: 'Completed general education curriculum with strong scholastic standing and primary interests in computational tools.',
    }
  ];

  return (
    <section id="education" className="relative pt-16 pb-8" style={{ background: '#0d0505' }}>
      {/* Red ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[70vw] h-[70vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.22), transparent)', filter: 'blur(90px)' }} />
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
            QUALIFICATIONS
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white">
            Education
          </h2>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Education Timeline */}
        <div className="relative ml-2 sm:ml-4 md:ml-8 pl-4 sm:pl-8 md:pl-12 space-y-8" style={{ borderLeft: '1px solid rgba(220,38,38,0.3)' }}>
          {educations.map((edu, idx) => (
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
                <GraduationCap className="w-3.5 h-3.5" style={{ color: '#f87171' }} />
              </div>

              {/* Card */}
              <div className="backdrop-blur-md p-5 md:p-6 rounded-xl transition-all duration-300 text-left" style={{ background: '#1a0a0a', border: '1px solid rgba(220,38,38,0.35)' }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-sm font-semibold" style={{ color: '#d1d5db' }}>
                      <BookOpen className="w-4 h-4" style={{ color: '#ef4444' }} />
                      {edu.institution}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold self-start md:self-center whitespace-nowrap shrink-0" style={{ background: 'rgba(185,28,28,0.15)', border: '1px solid rgba(220,38,38,0.3)', color: '#f87171' }}>
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
