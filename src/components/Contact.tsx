import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Instagram, Github, ArrowUp, MapPin } from 'lucide-react';

const BehanceIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    className={`${className} fill-current`}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
  </svg>
);

export default function Contact() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialCards = [
    {
      name: 'LinkedIn Network',
      title: 'Connect on LinkedIn',
      value: 'linkedin.com/in/hemachandran03',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/hemachandran03',
      glowColor: 'group-hover:bg-[#0077B5] group-hover:border-[#0077B5] group-hover:text-white',
      borderColor: 'hover:border-[#0077B5]',
    },
    {
      name: 'Instagram Profile',
      title: 'Follow on Instagram',
      value: 'instagram.com/pixro_lab',
      icon: Instagram,
      href: 'https://www.instagram.com/pixro_lab',
      glowColor: 'group-hover:bg-gradient-to-tr group-hover:from-[#f09433] group-hover:via-[#dc2743] group-hover:to-[#bc1888] group-hover:border-transparent group-hover:text-white',
      borderColor: 'hover:border-[#dc2743]',
    },
    {
      name: 'Behance Portfolio',
      title: 'View on Behance',
      value: 'behance.net/hemachandran03',
      icon: BehanceIcon,
      href: 'https://www.behance.net/hemachandran03',
      glowColor: 'group-hover:bg-[#053eff] group-hover:border-[#053eff] group-hover:text-white',
      borderColor: 'hover:border-[#053eff]',
    },
    {
      name: 'GitHub Profile',
      title: 'Explore on GitHub',
      value: 'github.com/hemachandranchandran7-maker',
      icon: Github,
      href: 'https://github.com/hemachandranchandran7-maker',
      glowColor: 'group-hover:bg-black group-hover:border-black group-hover:text-white',
      borderColor: 'hover:border-white/40',
    }
  ];
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="relative pt-16 pb-12" style={{ background: '#0d0505' }}>
      
      {/* Red Ambient Gradient */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[70vw] h-[70vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.22), transparent)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-[0%] right-[-10%] w-[65vw] h-[65vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.18), transparent)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-8 md:mb-10"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: '#ef4444' }}>
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Contact Me
          </h2>
          <p className="mt-4 text-sm md:text-base max-w-xl" style={{ color: '#d1d5db' }}>
            Ready to transform your ideas into reality? Let's collaborate and build impactful digital solutions together.
          </p>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Unified Contact Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 max-w-3xl mx-auto mb-10"
          style={{ background: '#1a0a0a', border: '1px solid rgba(220,38,38,0.35)' }}
        >
          
          {/* Top section: Primary Contact Information */}
          <div className="mb-6">
            <h3 className="font-mono text-[10px] tracking-widest font-extrabold uppercase mb-6 text-center" style={{ color: '#ef4444' }}>
              Direct Contact
            </h3>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* Email Contact Item */}
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:hemez.chandran@gmail.com"
                className="flex flex-col items-center p-4 rounded-xl transition-all duration-300 group"
                style={{ background: '#200d0d', border: '1px solid rgba(220,38,38,0.2)' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.4)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.1)'}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-sm" style={{ background: 'rgba(185,28,28,0.2)', border: '1px solid rgba(220,38,38,0.4)' }}>
                  <Mail className="w-5 h-5" style={{ color: '#f87171' }} />
                </div>
                <span className="font-mono text-[9px] tracking-widest uppercase font-bold mb-1" style={{ color: '#d1d5db' }}>
                  Email Address
                </span>
                <span className="font-serif text-base font-bold text-white">
                  Send an Email
                </span>
                <span className="text-xs mt-1" style={{ color: '#d1d5db', fontFamily: "'Lora', Georgia, serif" }}>hemez.chandran@gmail.com</span>
              </motion.a>

              {/* Phone Contact Item */}
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="tel:+916381904633"
                className="flex flex-col items-center p-4 rounded-xl transition-all duration-300 group"
                style={{ background: '#200d0d', border: '1px solid rgba(220,38,38,0.2)' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.4)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.1)'}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-sm" style={{ background: 'rgba(185,28,28,0.2)', border: '1px solid rgba(220,38,38,0.4)' }}>
                  <Phone className="w-5 h-5" style={{ color: '#f87171' }} />
                </div>
                <span className="font-mono text-[9px] tracking-widest uppercase font-bold mb-1" style={{ color: '#d1d5db' }}>
                  Phone Connection
                </span>
                <span className="font-serif text-base font-bold text-white">
                  Call Me
                </span>
                <span className="text-xs mt-1" style={{ color: '#d1d5db', fontFamily: "'Lora', Georgia, serif" }}>+91 63819 04633</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Divider with Center Text */}
          <div className="relative flex py-4 items-center mb-6">
            <div className="flex-grow" style={{ borderTop: '1px solid rgba(220,38,38,0.15)' }}></div>
            <span className="flex-shrink mx-4 font-mono text-[10px] tracking-widest font-extrabold uppercase" style={{ color: '#ef4444' }}>
              Social Channels
            </span>
            <div className="flex-grow" style={{ borderTop: '1px solid rgba(220,38,38,0.15)' }}></div>
          </div>

          {/* Social Channels Large Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {socialCards.map((social) => {
              const IconComp = social.icon;
              return (
                <motion.a
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 group border border-white/5 bg-[#1a1a1a] ${social.borderColor}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 shadow-sm border border-white/10 bg-white/5 ${social.glowColor}`}>
                    <IconComp className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-mono text-[9px] tracking-widest uppercase font-bold mb-1" style={{ color: '#d1d5db' }}>
                    {social.name}
                  </span>
                  <span className="font-serif text-base font-bold text-white">
                    {social.title}
                  </span>
                  <span className="text-xs mt-1" style={{ color: '#d1d5db', fontFamily: "'Lora', Georgia, serif" }}>
                    {social.value}
                  </span>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Location Block */}
          <div className="mt-8 inline-flex items-center gap-3 px-5 py-2.5 rounded-full mx-auto" style={{ background: 'rgba(185,28,28,0.1)', border: '1px solid rgba(220,38,38,0.2)' }}>
            <MapPin className="w-4 h-4" style={{ color: '#f87171' }} />
            <span className="font-sans text-xs font-semibold text-white">Pondicherry, Tamil Nadu, India</span>
          </div>

        </motion.div>

        {/* Global Footer & Signature */}
        <footer className="mt-24 pt-16 text-left w-full" style={{ borderTop: '1px solid rgba(220,38,38,0.2)' }}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-16">
            {/* Column 1: Brand & Slogan */}
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-md shadow-2xs shrink-0" style={{ background: '#141414', border: '1px solid rgba(220,38,38,0.4)' }}>
                  <span className="font-serif text-sm font-extrabold text-white">GH</span>
                </div>
                <span className="font-serif text-lg font-extrabold tracking-wider text-white whitespace-nowrap">
                  G HEMACHANDRAN
                </span>
              </div>
              <p className="font-serif text-xs sm:text-sm leading-relaxed max-w-sm mt-1" style={{ color: '#d1d5db' }}>
                Creativity. Strategy. Impactful Digital Experiences. Transforming ambitious visions into polished, premium digital realities with flawless execution.
              </p>
            </div>

            {/* Column 2: Quick Navigation */}
            <div className="md:col-span-2 flex flex-col items-start gap-3">
              <span className="font-mono text-[9px] tracking-widest font-extrabold uppercase mb-1" style={{ color: '#ef4444' }}>
                Navigation
              </span>
              <ul className="flex flex-col items-start gap-2.5 text-xs font-sans font-semibold" style={{ color: '#d1d5db' }}>
                {['hero', 'about', 'services', 'projects'].map((id) => (
                  <li key={id}>
                    <button
                      onClick={() => handleScrollToSection(id)}
                      className="hover:text-red-400 transition-colors cursor-pointer capitalize outline-none"
                    >
                      {id === 'hero' ? 'Home' : id}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Portfolio Areas */}
            <div className="md:col-span-2 flex flex-col items-start gap-3">
              <span className="font-mono text-[9px] tracking-widest font-extrabold uppercase mb-1" style={{ color: '#ef4444' }}>
                Sections
              </span>
              <ul className="flex flex-col items-start gap-2.5 text-xs font-sans font-semibold" style={{ color: '#d1d5db' }}>
                {['skills', 'experience', 'education', 'contact'].map((id) => (
                  <li key={id}>
                    <button
                      onClick={() => handleScrollToSection(id)}
                      className="hover:text-red-400 transition-colors cursor-pointer capitalize outline-none"
                    >
                      {id}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Direct Connect */}
            <div className="md:col-span-3 flex flex-col items-start gap-3">
              <span className="font-mono text-[9px] tracking-widest font-extrabold uppercase mb-1" style={{ color: '#ef4444' }}>
                Direct Connection
              </span>
              <div className="flex flex-col items-start gap-3.5 text-xs font-sans font-semibold" style={{ color: '#d1d5db' }}>
                <a
                  href="mailto:hemez.chandran@gmail.com"
                  className="hover:text-red-400 transition-colors flex items-center gap-2.5 outline-none"
                >
                  <Mail className="w-4 h-4 shrink-0" style={{ color: '#f87171' }} />
                  hemez.chandran@gmail.com
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0" style={{ color: '#f87171' }} />
                  Pondicherry, Tamil Nadu, India
                </div>
              </div>
            </div>
          </div>

          {/* Bottom copyright row */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left" style={{ borderTop: '1px solid rgba(220,38,38,0.15)' }}>
            <div className="flex flex-col gap-3 items-center sm:items-start">
              <p className="font-mono text-[9px] tracking-widest uppercase font-bold" style={{ color: '#d1d5db' }}>
                © 2026 G HEMACHANDRAN. ALL RIGHTS RESERVED.
              </p>
              {/* Premium Social Media Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/hemachandran03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xs group text-gray-400 hover:text-white border border-white/10 bg-white/5 hover:bg-[#0077B5] hover:border-[#0077B5]"
                  aria-label="LinkedIn"
                  title="Connect on LinkedIn"
                >
                  <Linkedin className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>
                <a
                  href="https://github.com/hemachandranchandran7-maker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xs group text-gray-400 hover:text-white border border-white/10 bg-white/5 hover:bg-black hover:border-black"
                  aria-label="GitHub"
                  title="Explore on GitHub"
                >
                  <Github className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>
                <a
                  href="https://www.behance.net/hemachandran03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xs group text-gray-400 hover:text-white border border-white/10 bg-white/5 hover:bg-[#053eff] hover:border-[#053eff]"
                  aria-label="Behance"
                  title="View on Behance"
                >
                  <BehanceIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>
                <a
                  href="https://www.instagram.com/pixro_lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xs group text-gray-400 hover:text-white border border-white/10 bg-white/5 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent"
                  aria-label="Instagram"
                  title="Follow on Instagram"
                >
                  <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
                </a>
              </div>
            </div>

            <button
              onClick={handleScrollTop}
              className="group flex items-center gap-1.5 font-mono text-[10px] tracking-widest font-bold uppercase transition-colors cursor-pointer outline-none"
              style={{ color: '#ef4444' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#f87171'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#ef4444'}
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </footer>

      </div>
    </section>
  );
}
