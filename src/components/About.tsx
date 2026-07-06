import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function About() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // High quality professional portrait of a smart creative entrepreneur
  const profileImageUrl = "/image_abt.jpeg";

  return (
    <section id="about" className="relative pt-16 pb-8 md:pt-20 md:pb-12 overflow-hidden" style={{ background: '#0d0505' }}>
      {/* Red ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[70vw] h-[70vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.25), transparent)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-[-10%] left-[5%] w-[60vw] h-[60vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.20), transparent)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-10 md:mb-12"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: '#ef4444' }}>
            ABOUT ME
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[400px] aspect-square">
              {/* Red outer frame */}
              <div className="absolute -inset-2 sm:-inset-4 border rounded-sm z-0 pointer-events-none" style={{ borderColor: 'rgba(220,38,38,0.25)' }} />
              {/* Red offset accent box */}
              <div className="absolute inset-0 rounded-sm -rotate-3 scale-[0.98] z-0" style={{ background: 'rgba(185,28,28,0.15)' }} />
              {/* Core Image Container */}
              <div
                className="relative w-full h-full rounded-sm overflow-hidden shadow-xl cursor-pointer z-10 group"
                style={{ border: '1px solid rgba(220,38,38,0.3)' }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsClicked(!isClicked)}
              >
                <img
                  src={profileImageUrl}
                  alt="G Hemachandran Portfolio Headshot"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-top transition-all duration-1000 ease-out ${
                    (isHovered || isClicked) ? 'grayscale-0 scale-105 contrast-105 saturate-110' : 'grayscale contrast-110 saturate-50'
                  }`}
                />
                {/* Dark red cinematic vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4 leading-tight text-center lg:text-left text-white">
              Hello, I'm Hemachandran.
            </h3>
            
            <div className="space-y-6 text-sm md:text-base leading-relaxed opacity-90 text-justify max-w-2xl mx-auto lg:mx-0" style={{ color: '#d1d5db' }}>
              <p>
                A <strong style={{ color: '#f87171' }}>Digital Marketer</strong>, <strong style={{ color: '#f87171' }}>Video Editor</strong>, <strong style={{ color: '#f87171' }}>UI/UX Designer</strong>, <strong style={{ color: '#f87171' }}>Graphic Designer</strong>, and passionate about turning ideas into creative, impactful, and user-focused digital experiences. I believe great design is more than just aesthetics—it is about solving problems, telling stories, and creating meaningful connections between brands and their audiences.
              </p>
              <p>
                I transform ideas into visually compelling digital experiences through Graphic Design, UI/UX Design, Video Editing, and Digital Marketing. My passion lies in creating designs that are not only visually stunning but also meaningful, engaging, and purpose-driven. From building memorable brand identities and eye-catching logos to designing impactful social media creatives, intuitive user interfaces, and high-quality video content, I focus on delivering creative solutions that capture attention and communicate effectively. Every project is approached with creativity, strategic thinking, and attention to detail, ensuring that each design reflects the brand's vision and leaves a lasting impression. My goal is to create work that inspires confidence, builds a strong brand presence, and delivers real value to every client.
              </p>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
