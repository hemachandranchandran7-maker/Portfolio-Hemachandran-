import { Service, Skill, ProjectPlaceholder } from './types';

export const services: Service[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Helping brands grow their online presence through strategic and effective digital marketing',
    iconName: 'Megaphone',
    bullets: [
      'Social Media Marketing',
      'Content Strategy',
      'Meta Ads',
      'Google Ads',
      'SEO',
      'Email Marketing'
    ],
    color: 'from-amber-500/10 to-amber-600/10 border-amber-500/20 shadow-amber-500/5'
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Creating engaging video content that captures attention and brings stories to life.',
    iconName: 'Video',
    bullets: [
      'Promotional Video Editing',
      'Instagram Reels & Shorts',
      'YouTube Video Editing',
      'Motion Graphics',
      'Transitions & Visual Effects',
      'Color Correction & Color Grading',
      'Audio Enhancement'
    ],
    color: 'from-emerald-600/10 to-emerald-800/10 border-emerald-600/20 shadow-emerald-600/5'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Designing intuitive, user-friendly interfaces that deliver seamless digital experiences.',
    iconName: 'Compass',
    bullets: [
      'Website UI Design',
      'Mobile App UI Design',
      'Landing Page Design',
      'High-Fidelity UI Design',
      'Wireframing & User Flow',
      'Interactive Figma Prototyping',
      'Responsive Design',
      'User-Centered Design'
    ],
    color: 'from-ocean-600/10 to-ocean-800/10 border-ocean-600/20 shadow-ocean-600/5'
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Crafting creative visuals that strengthen brands and leave a lasting impression.',
    iconName: 'PenTool',
    bullets: [
      'Logo Design',
      'Social Media Post Design',
      'Banner & Poster Design',
      'Brochure & Flyer Design',
      'Digital Advertisement Creatives',
      'Marketing Collateral Design',
      'Thumbnail Design',
      'Print & Digital Layout Design',
      'Creative Visual Design'
    ],
    color: 'from-gold-500/10 to-gold-500/20 border-gold-500/30 shadow-gold-500/10'
  }
];

export const skills: Skill[] = [
  // Marketing
  { name: 'Meta & Google PPC Campaigns', category: 'marketing', level: 95, tags: ['Ads', 'ROAS', 'Analytics'] },
  { name: 'SEO & Content Optimization', category: 'marketing', level: 90, tags: ['Google Console', 'Semrush'] },
  { name: 'Conversion Rate Optimization (CRO)', category: 'marketing', level: 88, tags: ['A/B Testing', 'Funnels'] },
  { name: 'Email Automation & CRM Strategy', category: 'marketing', level: 86, tags: ['Klaviyo', 'HubSpot'] },
  
  // UI Design
  { name: 'Figma Prototyping & Layouts', category: 'design', level: 98, tags: ['Master Components', 'Auto-Layout'] },
  { name: 'Interactive Design & Micro-interactions', category: 'design', level: 90, tags: ['motion/react', 'Lottie'] },
  { name: 'Design System Engineering', category: 'design', level: 94, tags: ['Tokenization', 'Tailwind'] },
  { name: 'Responsive Web Architecture', category: 'design', level: 92, tags: ['Mobile-first', 'Grid'] },

  // Video
  { name: 'Premiere Pro Cinematic Editing', category: 'video', level: 96, tags: ['Pacing', 'Multi-Cam', 'Sound'] },
  { name: 'After Effects Motion Graphics', category: 'video', level: 88, tags: ['Keyframes', 'VFX', '3D Tracker'] },
  { name: 'Color Grading (DaVinci Resolve)', category: 'video', level: 90, tags: ['LUTs', 'Color Space', 'Scopes'] },
  { name: 'High-Retention TikTok / Reel Pacing', category: 'video', level: 95, tags: ['Hooks', 'Captions', 'SFX'] },

  // Logo
  { name: 'Geometric Grid Systems', category: 'logo', level: 92, tags: ['Golden Ratio', 'Symmetry'] },
  { name: 'Typography & Custom Lettering', category: 'logo', level: 88, tags: ['Glyphs', 'Ligatures'] },
  { name: 'Corporate Brand Identity Guidelines', category: 'logo', level: 95, tags: ['Mockups', 'Brand Books'] },
  { name: 'Vector Art (Adobe Illustrator)', category: 'logo', level: 96, tags: ['Pen Tool', 'Pathfinder'] }
];

export const projectPlaceholders: ProjectPlaceholder[] = [
  { id: 'proj-1', category: 'Digital Marketing', aspect: 'aspect-video' },
  { id: 'proj-2', category: 'UI Design', aspect: 'aspect-[4/3]' },
  { id: 'proj-3', category: 'Video Editor', aspect: 'aspect-video' },
  { id: 'proj-4', category: 'Logo Designer', aspect: 'aspect-[4/3]' },
  { id: 'proj-5', category: 'UI Design', aspect: 'aspect-video' },
  { id: 'proj-6', category: 'Digital Marketing', aspect: 'aspect-[4/3]' }
];
