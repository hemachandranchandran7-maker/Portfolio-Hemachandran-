import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectPlaceholders } from '../data';
import { 
  Layers, 
  ArrowUpRight, 
  Check, 
  ArrowLeft,
  Megaphone,
  Video,
  Compass,
  PenTool,
  ChevronLeft,
  ChevronRight,
  X,
  TrendingUp,
  Monitor,
  Smartphone,
  Cpu
} from 'lucide-react';

import { ProjectItem } from '../types';

const categories = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Driving meaningful brand growth with strategic marketing, targeted campaigns, and data-driven digital solutions.',
    icon: Megaphone,
    stage: 'STAGE 01',
    accentColor: 'text-amber-500',
    bgColor: 'bg-amber-500',
    glowColor: 'from-amber-500/20 to-orange-600/20 border-amber-500/30',
    gradient: 'from-amber-600 via-orange-600 to-amber-950',
    subText: 'GROWTH • CAMPAIGNS • PPC',
    tags: ['Google Ads', 'Meta PPC', 'SEO Optimizers', 'CRO Funnels']
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Creating compelling visual stories through cinematic editing, motion graphics, and engaging digital content.',
    icon: Video,
    stage: 'STAGE 02',
    accentColor: 'text-blue-400',
    bgColor: 'bg-blue-500',
    glowColor: 'from-blue-500/20 to-indigo-600/20 border-blue-500/30',
    gradient: 'from-blue-600 via-indigo-700 to-slate-950',
    subText: 'TIMELINE • PACING • grading',
    tags: ['Cinematic Pacing', 'Reels & Shorts', 'LUT Grading', 'Audio Enhancers']
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Designing intuitive interfaces and seamless user experiences that balance creativity with functionality.',
    icon: Compass,
    stage: 'STAGE 03',
    accentColor: 'text-emerald-400',
    bgColor: 'bg-emerald-500',
    glowColor: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30',
    gradient: 'from-emerald-600 via-teal-700 to-zinc-950',
    subText: 'FIGMA • WIREFRAMES • SAAS',
    tags: ['Figma Native', 'SaaS Dashboards', 'Responsive Grid', 'UX User Flows']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Crafting memorable visual identities through logos, branding, posters, and creative digital experiences.',
    icon: PenTool,
    stage: 'STAGE 04',
    accentColor: 'text-purple-400',
    bgColor: 'bg-purple-500',
    glowColor: 'from-purple-500/20 to-fuchsia-600/20 border-purple-500/30',
    gradient: 'from-purple-600 via-fuchsia-700 to-neutral-950',
    subText: 'LOGOS • BRANDS • TYPO',
    tags: ['Logo Systems', 'Swiss Typography', 'Posters & Flier', 'Identity Guides']
  }
];

const projectsData: Record<string, ProjectItem[]> = {
  'digital-marketing': [
    {
      id: 'dm-1',
      title: 'Hiring Story Campaign',
      sub: 'SOCIAL MEDIA MARKETING',
      description: 'Designed and created a Hiring story post for Scode Software Solutions, Cuddalore. Made an eye-catching "We Are Hiring" story using Canva, edited it, and posted on Instagram — which raised the story views to 115K.',
      client: 'Scode Software Solutions, Cuddalore',
      results: '115K views raised on Instagram',
      skills: ['Story Design', 'Content Creation', 'Canva Editing', 'Instagram Posting'],
      aspect: 'aspect-video',
      tools: ['Canva', 'Instagram Stories', 'Instagram Insights', 'Meta Business Suite'],
      image: '/project/digital markeing/dm_hiring_story.jpeg'
    },
    {
      id: 'dm-2',
      title: 'Game & Quiz Story Posts',
      sub: 'SOCIAL MEDIA MARKETING',
      description: 'Designed and created an interactive Game story post for Scode Software Solutions, Cuddalore. Built a fun, engaging game-style story using Canva, edited it, and posted on Instagram — which raised the story views to 20.7K.',
      client: 'Scode Software Solutions, Cuddalore',
      results: '20.7K views raised on Instagram',
      skills: ['Story Design', 'Content Creation', 'Canva Editing', 'Instagram Posting'],
      aspect: 'aspect-[4/3]',
      tools: ['Canva', 'Instagram Stories', 'Instagram Insights', 'Meta Business Suite'],
      image: '/project/digital markeing/dm_game_story.jpeg'
    },
    {
      id: 'dm-3',
      title: 'Game Story Post',
      sub: 'SOCIAL MEDIA MARKETING',
      description: 'Designed and created another engaging Game story post on Instagram for Scode Software Solutions, Cuddalore. Built fun, interactive game-style story content using Canva, edited it, and posted on Instagram — which raised the story views.',
      client: 'Scode Software Solutions, Cuddalore',
      results: 'Raised story views through game story content',
      skills: ['Story Design', 'Content Creation', 'Canva Editing', 'Instagram Posting'],
      aspect: 'aspect-video',
      tools: ['Canva', 'Instagram Stories', 'Instagram Insights', 'Meta Business Suite'],
      image: '/project/digital markeing/WhatsApp Image 2026-06-28 at 7.19.02 PM.jpeg'
    },
    {
      id: 'dm-4',
      title: 'SMM Story Views Growth',
      sub: 'SOCIAL MEDIA MARKETING',
      description: 'Managed the complete Instagram story workflow for Scode Software Solutions, Cuddalore. Designed and edited various story types — hiring announcements, games, and brand stories using Canva — and posted them on Instagram, leading to a consistent and measurable raise in views and overall online presence.',
      client: 'Scode Software Solutions, Cuddalore',
      results: 'Consistent raise in story views & overall online presence',
      skills: ['Story Design', 'Content Creation', 'Canva Editing', 'Instagram Posting'],
      aspect: 'aspect-[4/3]',
      tools: ['Canva', 'Instagram Stories', 'Instagram Insights', 'Meta Business Suite'],
      image: '/project/digital markeing/WhatsApp Image 2026-06-28 at 7.20.34 PM.jpeg'
    },
    {
      id: 'dm-5',
      title: 'SMM Video & Podcast Content',
      sub: 'SOCIAL MEDIA MARKETING',
      description: 'Created and edited SMM video content for Scode Software Solutions, Cuddalore and posted it on Instagram, which helped raise views and overall engagement. Along with that, I also worked on podcast promotion by creating and posting promotional content on social media to increase reach and attract more listeners.',
      client: 'Scode Software Solutions, Cuddalore',
      results: 'Raised views & engagement through SMM video and podcast content',
      skills: ['Video Editing', 'SMM Content', 'Podcast Promotion', 'Instagram Posting'],
      aspect: 'aspect-[4/3]',
      tools: ['CapCut', 'Instagram', 'Canva', 'Meta Business Suite'],
      image: '/project/digital markeing/content.jpeg'
    }
  ],
  'video-editing': [
    {
      id: 've-1',
      title: 'Cinematic Promo Video - Part 1',
      description: 'The shoot for this video was done by me. A high-quality promotional video created for Scode Software Solutions, Cuddalore, featuring smooth transitions and a clean scene cut to capture viewer attention.',
      aspect: 'aspect-video',
      tools: ['Premiere Pro'],
      image: '/project/vedio editing/promo_1.jpeg'
    },
    {
      id: 've-2',
      title: 'Interactive Game Content',
      description: 'The shoot for this video was done by me. Clean professional cuts and professional sound design applied to enhance the overall cinematic aesthetic.',
      aspect: 'aspect-video',
      tools: ['Adobe After Effects'],
      image: '/project/vedio editing/promo_2.jpeg'
    },
    {
      id: 've-3',
      title: 'Social Media Reels - Part 1',
      description: 'The shoot for this reel was done by me. These are Fun Friday reels — a trendy and fast-paced video segment designed specifically for Instagram Reels engagement.',
      aspect: 'aspect-[4/3]',
      tools: ['CapCut'],
      image: '/project/vedio editing/reels_1.jpeg'
    },
    {
      id: 've-4',
      title: 'Social Media Reels - Part 2',
      description: 'The shoot for this reel was done by me. Fun office environment captured and optimized with trendy effects for social media.',
      aspect: 'aspect-[4/3]',
      tools: ['Premiere Pro'],
      image: '/project/vedio editing/reels_2.jpeg'
    },
    {
      id: 've-5',
      title: 'Color Graded Video',
      description: 'The shoot for this video was done by me. A visually striking video edit focusing on advanced color grading, lighting enhancement, and setting the perfect mood, produced for Scode Software Solutions, Cuddalore.',
      aspect: 'aspect-video',
      tools: ['DaVinci Resolve', 'Premiere Pro'],
      image: '/project/vedio editing/WhatsApp Image 2026-06-28 at 7.19.02 PM.jpeg'
    },
    {
      id: 've-6',
      title: 'Creative Social Ads',
      description: 'The shoot for this video was done by me. Eye-catching video advertisements created for Scode Software Solutions, Cuddalore social media campaigns, using bright visuals and motion graphics.',
      aspect: 'aspect-[4/3]',
      tools: ['Adobe After Effects', 'Premiere Pro'],
      image: '/project/vedio editing/WhatsApp Image 2026-06-28 at 7.20.34 PM.jpeg'
    }
  ],
  'ui-ux-design': [
    {
      id: 'uiux-1',
      title: 'Food App',
      sub: 'MOBILE DISCOVERY & ORDERING',
      description: 'A modern food delivery app designed for fast ordering and a seamless user experience.',
      aspect: 'aspect-video',
      tools: ['Figma', 'UI Design', 'Wireframing', 'Prototyping', 'User Flow'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80',
      link: 'https://www.figma.com/design/1xRqIcoskI3paR70kgI9cX/Untitled?t=E0gmhzNBJJmjPZxE-1'
    },
    {
      id: 'uiux-2',
      title: 'Travel App',
      sub: 'ITINERARY & MAP CO-PILOT',
      description: 'A seamless travel experience for discovering destinations and planning journeys.',
      aspect: 'aspect-[4/3]',
      tools: ['Figma', 'UI Design', 'Wireframing', 'User Flow', 'Prototyping'],
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=500&q=80',
      link: 'https://www.figma.com/design/FD5UtJKw8K44qZhWx26zP1/Untitled?node-id=0-1&t=2SNUrltAtFHUs575-1'
    },
    {
      id: 'uiux-3',
      title: 'Weather App',
      sub: 'MINIMALIST METEOROLOGY HUD',
      description: 'A minimal weather interface designed for clarity, speed, and usability.',
      aspect: 'aspect-video',
      tools: ['Figma', 'UI Design', 'Visual Design', 'Prototyping', 'Responsive Design'],
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=500&q=80',
      link: 'https://www.figma.com/design/xpiJiBrcG4xsnNllJ2R96j/Untitled?t=F8HvPzX7iacNIzSS-1'
    },
    {
      id: 'uiux-4',
      title: "Lay's Animated Landing Page",
      sub: 'PROMOTIONAL MOTION GRAPHIC',
      description: 'A visually engaging landing page featuring smooth animations and modern interactions.',
      aspect: 'aspect-[4/3]',
      tools: ['Figma', 'Landing Page Design', 'Animation', 'Visual Design', 'Prototyping'],
      image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80',
      link: 'https://www.figma.com/design/FkWySWUjWOHNNF3SI5oesH/Sign-up-cuate--1-?node-id=0-1&t=2NkSssbKUwrbnHgT-1'
    }
  ],
  'graphic-design': [
    {
      id: 'gd-logos',
      title: 'Logo Design',
      sub: 'BRAND IDENTITIES',
      description: 'A collection of luxurious and modern logos crafted to establish premium brand presence.',
      aspect: 'aspect-square',
      image: '/project/graphic/LOGO/Luxurious Emblem Logo for Zorvique.jpg',
      galleryItems: [
        {
          image: '/project/graphic/LOGO/Luxurious Emblem Logo for Zorvique.jpg',
          title: 'Zorvique Emblem Logo',
          description: 'A premium and highly detailed emblem logo designed for Zorvique.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/LOGO/Zorvique Mascot Logo.jpg',
          title: 'Zorvique Mascot Logo',
          description: 'A bold and energetic mascot logo designed for the Zorvique brand.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/LOGO/Zorvique Minimal Logo.jpg',
          title: 'Zorvique Minimal Logo',
          description: 'A clean and modern minimal logo design for Zorvique.',
          tools: ['Figma']
        },
        {
          image: '/project/graphic/LOGO/Voyntra Travel Emblem.jpg',
          title: 'Voyntra Emblem Logo',
          description: 'A professional emblem logo designed for Voyntra Travel.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/Voyntra Travel/Voyntra Travel Icon.png',
          title: 'Voyntra Travel App Icon',
          description: 'A clear and simple app icon designed for Voyntra Travel.',
          tools: ['Figma']
        },
        {
          image: '/project/graphic/ZyntraGo Travels desgin/ZyntraGo Travels logo.png',
          title: 'ZyntraGo Main Logo',
          description: 'The main logo designed for ZyntraGo Travels, using bright and adventurous colors.',
          tools: ['Adobe Illustrator']
        }
      ]
    },
    {
      id: 'gd-posters',
      title: 'Banner & Poster Design',
      sub: 'PROMOTIONAL CREATIVES',
      description: 'High-impact digital posters and banners focusing on strong visual hierarchy and action-driven typography.',
      aspect: 'aspect-[4/3]',
      image: '/project/graphic/POSTER/HEMEZZ DIGITAL POSTER.png',
      galleryItems: [
        {
          image: '/project/graphic/POSTER/HEMEZZ DIGITAL POSTER.png',
          title: 'Hemezz Digital Poster',
          description: 'A bright and modern digital poster designed to grab attention.',
          tools: ['Photoshop', 'Canva', 'Adobe Illustrator']
        },
        {
          image: '/project/graphic/POSTER/Fitness Offer Poster.png',
          title: 'Fitness Offer Poster',
          description: 'A bold promotional poster designed to drive gym memberships.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/POSTER/PowerFit Gym Promotional Poster with Strong Athlete.png',
          title: 'PowerFit Gym Poster',
          description: 'An action-packed promotional poster designed for PowerFit Gym.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/POSTER/Orivelle Dining- insta poster.jpg',
          title: 'Orivelle Dining Poster',
          description: 'An elegant promotional poster designed for Orivelle Dining.',
          tools: ['Photoshop', 'Canva', 'Adobe Illustrator']
        },
        {
          image: '/project/graphic/Caffelune/Energetic Promo Poster with Coffee Elements.jpg',
          title: 'Caffelune Promo Poster',
          description: 'A vibrant promotional poster designed to highlight a premium coffee brand.',
          tools: ['Photoshop', 'Canva']
        }
      ]
    },
    {
      id: 'gd-thumbnails',
      title: 'Thumbnail Design',
      sub: 'YOUTUBE & VIDEO ASSETS',
      description: 'Click-through-rate optimized YouTube thumbnails featuring high-contrast text and emotive subjects.',
      aspect: 'aspect-video',
      image: '/project/graphic/Thumbnail/AI MOVIE.png',
      galleryItems: [
        {
          image: '/project/graphic/Thumbnail/AI MOVIE.png',
          title: 'AI Movie Thumbnail',
          description: 'An eye-catching YouTube thumbnail designed with bold colors and futuristic themes.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/Thumbnail/AI VS HUMAN.png',
          title: 'AI vs Human Thumbnail',
          description: 'An engaging thumbnail design comparing AI and humans to build curiosity.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/Thumbnail/90 days tranformation.png',
          title: '90 Days Transformation Thumbnail',
          description: 'A high-performing YouTube thumbnail focused on dramatic before and after results.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/Thumbnail/LAPTOP SELL.png',
          title: 'Laptop Sale Thumbnail',
          description: 'A clean product thumbnail highlighting value and clear promotional text.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/Thumbnail/Relentless Study Marathon.jpg',
          title: 'Study Marathon Thumbnail',
          description: 'An atmospheric thumbnail designed with dark, moody colors to grab attention.',
          tools: ['Photoshop', 'Canva']
        }
      ]
    },
    {
      id: 'gd-social',
      title: 'Social Media Post Design',
      sub: 'DIGITAL CAMPAIGNS',
      description: 'Highly-convertible Instagram and social media layouts designed to elevate brand identity and drive engagement.',
      aspect: 'aspect-square',
      image: '/project/graphic/Voyntra Travel/Instagram Post - VOYNTRA.png',
      galleryItems: [
        {
          image: '/project/graphic/Voyntra Travel/Instagram Post - VOYNTRA.png',
          title: 'Voyntra Social Campaign',
          description: 'An engaging social media post designed for Voyntra Travel to inspire travel.',
          tools: ['Photoshop', 'Canva', 'Adobe Illustrator']
        },
        {
          image: '/project/graphic/POSTER/House For Sale Instagram Post.jpg',
          title: 'Real Estate Social Post',
          description: 'A clean and professional real estate social media post to drive inquiries.',
          tools: ['Figma', 'Canva']
        },
        {
          image: '/project/graphic/Caffelune/Instagram Post - NEXORA (1).jpg',
          title: 'Caffelune Campaign I',
          description: 'A beautiful Instagram post designed to match the Caffelune brand aesthetic.',
          tools: ['Adobe Illustrator', 'Canva']
        },
        {
          image: '/project/graphic/Caffelune/Instagram Post - NEXORA.jpg',
          title: 'Caffelune Campaign II',
          description: 'A warm and inviting social media post focused on highlighting product quality.',
          tools: ['Photoshop', 'Canva']
        },
        {
          image: '/project/graphic/ZyntraGo Travels desgin/ZyntraGo Travels instagram poster.jpg',
          title: 'ZyntraGo Instagram Poster',
          description: 'A striking promotional poster designed for Instagram to drive travel bookings.',
          tools: ['Photoshop', 'Canva', 'Adobe Illustrator']
        },
        {
          image: '/project/graphic/ZyntraGo Travels desgin/more_gwr_video_mvp.mp4',
          title: 'ZyntraGo Promotional Video',
          description: 'A dynamic motion graphic video created to highlight travel destinations and drive bookings.',
          tools: ['After Effects', 'Premiere Pro']
        }
      ]
    },
    {
      id: 'gd-print',
      title: 'Print & Digital Layout Design',
      sub: 'MENUS & PAGES',
      description: 'Elegant menu cards and web layouts utilizing minimalist grids and appetizing typography.',
      aspect: 'aspect-[4/3]',
      image: '/project/graphic/VELQORA MENU CARD/VELQORA MENU.png',
      galleryItems: [
        {
          image: '/project/graphic/VELQORA MENU CARD/VELQORA MENU.png',
          title: 'Velqora Main Menu',
          description: 'The main dining menu for Velqora, featuring a clean and easy-to-read layout.',
          tools: ['Adobe Illustrator', 'Photoshop']
        },
        {
          image: '/project/graphic/VELQORA MENU CARD/Dinner Menu.jpg',
          title: 'Velqora Dinner Menu',
          description: 'A dark and luxurious evening menu design for Velqora.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/VELQORA MENU CARD/Velqora Menu Modern Minimalist Design (1).jpg',
          title: 'Velqora Minimalist Menu',
          description: 'A simple and modern minimalist menu design with a clean layout.',
          tools: ['Figma']
        },
        {
          image: '/project/graphic/Caffelune/Nexora Café Irresistible Menu Moments.jpg',
          title: 'Caffelune Menu Design',
          description: 'An elegant and easy-to-read dining menu created for Caffelune.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/ZyntraGo Travels desgin/ZyntraGo Travels  landing page.jpg',
          title: 'ZyntraGo Landing Page',
          description: 'A beautiful landing page design for ZyntraGo Travels with clear call-to-actions.',
          tools: ['Figma']
        }
      ]
    },
    {
      id: 'gd-marketing',
      title: 'Marketing Collateral',
      sub: 'STATIONERY & ASSETS',
      description: 'Professional physical and digital assets acting as unique marketing collateral for agencies.',
      aspect: 'aspect-[4/3]',
      image: '/project/graphic/Voyntra Travel/Voyntra Boarding Pass with Color Layers.png',
      galleryItems: [
        {
          image: '/project/graphic/Voyntra Travel/Voyntra Boarding Pass with Color Layers.png',
          title: 'Voyntra Boarding Pass',
          description: 'A custom-designed boarding pass used as unique marketing material for the agency.',
          tools: ['Adobe Illustrator']
        },
        {
          image: '/project/graphic/ZyntraGo Travels desgin/ZyntraGo Travels business card.png',
          title: 'ZyntraGo Business Card',
          description: 'A professional and modern business card design for ZyntraGo travel agents.',
          tools: ['Adobe Illustrator', 'Photoshop']
        }
      ]
    }
  ]
};

// Compact Interactive Visual Mockup Component
function ProjectThumbnail({ id }: { id: string }) {
  return (
    <div className="absolute inset-0 bg-slate-950 p-4 flex flex-col justify-between select-none overflow-hidden text-white/90">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:12px_12px] opacity-70" />
      <div className="flex justify-between items-center border-b border-white/5 pb-1 relative z-10">
        <span className="font-mono text-[8px] text-gold-400 tracking-wider">PROJECT_SLOT_{id.toUpperCase()}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      </div>

      {/* Visual content based on project categories */}
      <div className="flex-1 flex flex-col justify-center items-center relative z-10 py-1">
        {id.startsWith('dm') && (
          <div className="w-full h-10 flex items-end gap-1 px-2 border-b border-white/10 pb-1">
            {[30, 50, 40, 75, 60, 95].map((h, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-xs" style={{ height: `${h}%` }} />
            ))}
          </div>
        )}
        {id.startsWith('ve') && (
          <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400/50 flex items-center justify-center text-blue-400">
            <svg className="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        )}
        {id.startsWith('uiux') && (
          <div className="w-full bg-white/5 border border-white/10 rounded p-1.5 flex flex-col gap-1.5">
            <div className="flex justify-between items-center h-1 bg-white/10 rounded" />
            <div className="grid grid-cols-3 gap-1">
              <div className="h-4 bg-emerald-500/20 rounded-xs border border-emerald-500/30" />
              <div className="h-4 bg-white/5 rounded-xs" />
              <div className="h-4 bg-white/5 rounded-xs" />
            </div>
          </div>
        )}
        {id.startsWith('gd') && (
          <div className="w-10 h-10 rounded-full border border-dashed border-purple-500/40 flex items-center justify-center relative">
            <div className="w-6 h-6 border border-purple-400/60 rotate-45 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-purple-400" />
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-[7px] font-mono text-white/40 border-t border-white/5 pt-1 relative z-10">
        <span>ACTIVE_VIEW</span>
        <span>MOCK_DELIVERABLE</span>
      </div>
    </div>
  );
}

// Render dynamic visualizer inside category cover-art cards
function CardArtwork({ categoryId }: { categoryId: string }) {
  if (categoryId === 'digital-marketing') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-amber-600/90 via-orange-600/95 to-amber-950 p-6 flex flex-col justify-between overflow-hidden">
        {/* Background image for richer visual look */}
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" 
          alt="Digital Marketing Workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity hover:scale-105 transition-transform duration-700 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Abstract graphic element */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/10 flex items-center justify-center">
          <div className="w-36 h-36 rounded-full border border-dashed border-white/25 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Megaphone className="w-10 h-10 text-white animate-pulse" />
            </div>
          </div>
        </div>
        <div className="flex justify-between items-start relative z-10">
          <span className="font-mono text-[9px] tracking-widest text-amber-200">STAGE_01</span>
          <span className="font-mono text-[9px] bg-white/10 px-2 py-0.5 rounded-full text-white/95 backdrop-blur-md">PPC CONVERSIONS</span>
        </div>
        <div className="relative z-10">
          <h4 className="font-serif text-2xl font-bold text-white tracking-wide">Digital Marketing</h4>
        </div>
      </div>
    );
  }
  if (categoryId === 'video-editing') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 via-indigo-700/95 to-slate-950 p-6 flex flex-col justify-between overflow-hidden">
        {/* Background image for richer visual look */}
        <img 
          src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80" 
          alt="Video Editing suite"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity hover:scale-105 transition-transform duration-700 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-gradient-to-tr from-blue-500/20 to-indigo-500/10 blur-xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-l border-r border-white/10 flex flex-col justify-center gap-1.5 px-3">
          {[40, 70, 50, 90, 30].map((w, i) => (
            <div key={i} className="h-2 bg-white/10 rounded-sm" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex justify-between items-start relative z-10">
          <span className="font-mono text-[9px] tracking-widest text-blue-200">STAGE_02</span>
          <Video className="w-5 h-5 text-blue-300" />
        </div>
        <div className="relative z-10">
          <h4 className="font-serif text-2xl font-bold text-white tracking-wide">Video Editing</h4>
        </div>
      </div>
    );
  }
  if (categoryId === 'ui-ux-design') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/90 via-teal-700/95 to-zinc-950 p-6 flex flex-col justify-between overflow-hidden">
        {/* Background image for richer visual look */}
        <img 
          src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&q=80" 
          alt="UI/UX Wireframes on screen"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity hover:scale-105 transition-transform duration-700 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex justify-between items-center pb-2 border-b border-white/10">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            </div>
            <div className="w-12 h-1 bg-white/20 rounded-full" />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Compass className="w-10 h-10 text-emerald-300 animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="h-3 bg-white/10 rounded-xs" />
            <div className="h-3 bg-emerald-400/20 rounded-xs" />
            <div className="h-3 bg-white/10 rounded-xs" />
          </div>
        </div>
        <div className="flex justify-between items-start relative z-10">
          <span className="font-mono text-[9px] tracking-widest text-emerald-200">STAGE_03</span>
          <span className="font-mono text-[9px] tracking-wider text-white/70">UX DIAGRAMS</span>
        </div>
        <div className="relative z-10">
          <h4 className="font-serif text-2xl font-bold text-white tracking-wide">UI/UX Design</h4>
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-fuchsia-700/95 to-neutral-950 p-6 flex flex-col justify-between overflow-hidden">
      {/* Background image for richer visual look */}
      <img 
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" 
        alt="Graphic design abstract shapes"
        className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-overlay hover:scale-105 transition-transform duration-700 pointer-events-none"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-dashed border-purple-400/30 flex items-center justify-center">
        <div className="w-32 h-32 rounded-xl border border-purple-400/40 rotate-45 flex items-center justify-center bg-white/5">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-400/50 flex items-center justify-center -rotate-45">
            <PenTool className="w-6 h-6 text-white animate-bounce" />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-start relative z-10">
        <span className="font-mono text-[9px] tracking-widest text-purple-200">STAGE_04</span>
        <span className="font-mono text-[9px] text-purple-200 bg-white/10 px-2 py-0.5 rounded-full">IDENTITY SYSTEMS</span>
      </div>
      <div className="relative z-10">
        <h4 className="font-serif text-2xl font-bold text-white tracking-wide">Graphic Design</h4>
      </div>
    </div>
  );
}

export default function Projects({
  onViewFigmaPrototype,
  activeCategory,
  setActiveCategory
}: {
  onViewFigmaPrototype?: (proj: ProjectItem | null) => void;
  activeCategory: string | null;
  setActiveCategory: (category: string | null) => void;
} = {
  activeCategory: null,
  setActiveCategory: () => {}
}) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<{image: string, title: string, description: string, tools: string[]} | null>(null);
  const [graphicCategoryFilter, setGraphicCategoryFilter] = useState<string>('All');
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Carousel slider cover flow state indicators
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [activeScrollIndex, setActiveScrollIndex] = useState(0);
  const isProgrammaticScroll = useRef(false);

  // Reset activeScrollIndex when category changes
  useEffect(() => {
    setActiveScrollIndex(0);
    setGraphicCategoryFilter('All');
  }, [activeCategory]);
  
  useEffect(() => {
    if (selectedProject) {
      setGalleryIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (isProgrammaticScroll.current) return;

    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const maxIndex = (projectsData[activeCategory || ''] || []).length - 1;

    if (maxIndex <= 0) return;

    const maxScrollLeft = scrollWidth - clientWidth;
    if (maxScrollLeft <= 0) {
      setActiveScrollIndex(0);
      return;
    }

    if (window.innerWidth >= 768) {
      // Proportional mapping for desktop where snapping is disabled
      const p = Math.max(0, Math.min(scrollLeft / maxScrollLeft, 1));
      const index = Math.round(p * maxIndex);
      setActiveScrollIndex(Math.max(0, Math.min(index, maxIndex)));
    } else {
      // Card offset-based mapping for mobile where snapping is enabled
      const firstCard = container.children[0] as HTMLElement;
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320;
      const padding = window.innerWidth >= 640 ? 48 : 24;
      
      const viewportFocus = padding + (scrollLeft / maxScrollLeft) * (clientWidth - 2 * padding - cardWidth);
      const absoluteFocus = scrollLeft + viewportFocus;

      const cards = Array.from(container.children) as HTMLElement[];
      let minDistance = Infinity;
      let closestIndex = 0;

      cards.forEach((card, idx) => {
        const cardOffsetLeft = card.offsetLeft;
        const distance = Math.abs(cardOffsetLeft - absoluteFocus);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = idx;
        }
      });

      setActiveScrollIndex(Math.max(0, Math.min(closestIndex, maxIndex)));
    }
  };

  const scrollToIndex = (idx: number) => {
    const container = document.getElementById('projects-scroll-container');
    if (container) {
      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const maxIndex = (projectsData[activeCategory || ''] || []).length - 1;

      if (maxIndex <= 0) return;

      const maxScrollLeft = scrollWidth - clientWidth;
      if (maxScrollLeft <= 0) return;

      let targetScrollLeft = 0;

      if (window.innerWidth >= 768) {
        // Proportional scroll on desktop
        targetScrollLeft = (idx / maxIndex) * maxScrollLeft;
      } else {
        // Card offset scroll on mobile
        const cards = Array.from(container.children) as HTMLElement[];
        const card = cards[idx];
        if (card) {
          const containerRect = container.getBoundingClientRect();
          const cardRect = card.getBoundingClientRect();
          const cardOffsetLeft = cardRect.left - containerRect.left + container.scrollLeft;
          const padding = window.innerWidth >= 640 ? 48 : 24;
          targetScrollLeft = Math.max(0, cardOffsetLeft - padding);
        }
      }

      isProgrammaticScroll.current = true;
      setActiveScrollIndex(idx);
      
      container.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
      
      // Unlock programmatic scroll once transition is finished
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 800);
    }
  };

  // Detect mobile viewport sizing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Standard sliding autoplay transition ticker synced with play status
  useEffect(() => {
    if (activeCategory) return; // Freeze slide progression if reviewing details
    if (!isPlaying) return;

    const ticker = setInterval(() => {
      setCurrentIndex((idx) => (idx + 1) % categories.length);
    }, 2500);

    return () => clearInterval(ticker);
  }, [isPlaying, activeCategory]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % categories.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const getCardStyles = (idx: number) => {
    let diff = idx - currentIndex;
    // Handle circular index wrapping for exactly 4 cards
    if (diff < -1) diff += 4;
    if (diff > 2) diff -= 4;

    const isActive = diff === 0;
    const isLeft = diff === -1;
    const isRight = diff === 1;
    const isFar = diff === 2;

    const xOffset = isMobile ? 65 : 170;

    let x = 0;
    let scale = 1;
    let rotateY = 0;
    let zIndex = 30;
    let opacity = 1;

    if (isActive) {
      x = 0;
      scale = 1.0;
      rotateY = 0;
      zIndex = 35;
      opacity = 1;
    } else if (isLeft) {
      x = -xOffset;
      scale = 0.82;
      rotateY = isMobile ? 15 : 28;
      zIndex = 25;
      opacity = 0.75;
    } else if (isRight) {
      x = xOffset;
      scale = 0.82;
      rotateY = isMobile ? -15 : -28;
      zIndex = 25;
      opacity = 0.75;
    } else if (isFar) {
      // Place the opposite card directly in the center but behind the active card ("back 1 card")
      x = 0;
      scale = 0.65;
      rotateY = 0;
      zIndex = 10;
      opacity = 0.45;
    }

    return { x, scale, rotateY, zIndex, opacity, isActive };
  };

  const currentCategoryData = categories[currentIndex];

  return (
    <section id="projects" className="relative pt-12 pb-8 md:pt-16 md:pb-10" style={{ background: '#0d0505' }}>
      
      {/* Dynamic atmospheric color glow based on selected category's theme color */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategoryData.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] rounded-full blur-[100px]"
            style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.2), transparent)' }}
          />
        </AnimatePresence>
        <div className="absolute top-[-5%] right-[-5%] w-[50vw] h-[50vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.14), transparent)', filter: 'blur(100px)' }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full" style={{ background: 'radial-gradient(circle, rgba(185,28,28,0.12), transparent)', filter: 'blur(110px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header - KEEP EXACTLY AS REQUESTED */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-10 md:mb-12"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: '#ef4444' }}>MY WORK</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            My Projects
          </h2>
          <p className="mt-4 text-sm md:text-base max-w-xl" style={{ color: '#d1d5db' }}>
            A collection of creative projects and digital solutions designed to make an impact.
          </p>
          <div className="w-16 h-[2px] mt-6" style={{ background: '#dc2626' }} />
        </motion.div>

        {/* Categories Carousel / Project Showcase View */}
        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div
              key="carousel-area"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-full flex flex-col items-center"
            >
              
              {/* Interactive Category Selector Buttons */}
              <div className="flex flex-wrap justify-center gap-2.5 mb-6 z-20 max-w-3xl px-4">
                {categories.map((card, idx) => {
                  const isSelected = idx === currentIndex;
                  const IconComp = card.icon;
                  return (
                    <button
                      key={card.id}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setActiveCategory(card.id);
                      }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-350 font-mono text-[10px] sm:text-[11px] tracking-wider uppercase font-bold cursor-pointer select-none active:scale-95"
                      style={{
                        background: isSelected ? 'rgba(185,28,28,0.3)' : '#141414',
                        color: isSelected ? '#fff' : '#d1d5db',
                        borderColor: isSelected ? 'rgba(220,38,38,0.7)' : 'rgba(220,38,38,0.2)',
                        transform: isSelected ? 'scale(1.05)' : undefined
                      }}
                    >
                      <IconComp className={`w-3.5 h-3.5 ${isSelected ? 'text-red-400' : 'text-gray-500'}`} />
                      {card.title}
                    </button>
                  );
                })}
              </div>

              {/* Cover Flow 3D Stack Stage Container */}
              <div 
                className="relative w-full max-w-4xl h-[330px] sm:h-[410px] md:h-[450px] flex items-center justify-center select-none overflow-visible perspective-[1200px]"
              >
                {/* 3D Cover Flow Cards */}
                {categories.map((card, idx) => {
                  const styles = getCardStyles(idx);
                  return (
                    <motion.div
                      key={card.id}
                      style={{
                        zIndex: styles.zIndex,
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden',
                        willChange: 'transform, opacity',
                      }}
                      animate={{
                        x: styles.x,
                        scale: styles.scale,
                        rotateY: styles.rotateY,
                        opacity: styles.opacity,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 28,
                        mass: 0.4,
                      }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.4}
                      onDragEnd={(e, info) => {
                        if (info.offset.x < -50) {
                          handleNext();
                        } else if (info.offset.x > 50) {
                          handlePrev();
                        }
                      }}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setActiveCategory(card.id);
                      }}
                      className={`absolute w-[210px] h-[210px] min-[400px]:w-[250px] min-[400px]:h-[250px] sm:w-[320px] sm:h-[320px] md:w-[350px] md:h-[350px] rounded-2xl overflow-hidden shadow-2xl border ${
                        styles.isActive 
                          ? 'border-gold-400/60 shadow-gold-500/10 cursor-pointer' 
                          : 'border-white/10 shadow-black/40 cursor-pointer hover:border-white/30'
                      }`}
                    >
                      <CardArtwork categoryId={card.id} />

                      {/* Glassmorphic border glow highlight */}
                      {styles.isActive && (
                        <div className="absolute inset-0 border-[2px] border-white/20 rounded-2xl pointer-events-none" />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Navigation pagination indicators */}
              <div className="flex justify-center items-center gap-2 mt-6 z-20">
                {categories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentIndex(index);
                    }}
                    className="transition-all duration-300 cursor-pointer h-2 rounded-full"
                    style={{ width: index === currentIndex ? '24px' : '8px', background: index === currentIndex ? '#dc2626' : 'rgba(220,38,38,0.2)' }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Elegant Text Details for active cover */}
              <div className="mt-8 text-center max-w-xl px-4 flex flex-col items-center">
                <p className="font-serif text-base leading-relaxed italic pl-4 py-1" style={{ color: '#d1d5db', borderLeft: '2px solid rgba(220,38,38,0.4)' }}>
                  "{currentCategoryData.description}"
                </p>

                {/* Prominent Launch Showcase Button */}
                <div className="mt-6">
                  <button 
                    onClick={() => setActiveCategory(currentCategoryData.id)}
                    className="px-6 py-3 font-mono text-[11px] tracking-widest uppercase font-bold transition-all duration-300 rounded-xl shadow-md flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer text-white hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #dc2626, #991b1b)' }}
                  >
                    Launch Showcase <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="projects-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Back Button and Active Category Spec */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <button
                  onClick={() => {
                    // Lock the document height to prevent the browser from snapping the scrollbar
                    // when the large grid is removed from the DOM.
                    document.body.style.minHeight = `${document.documentElement.scrollHeight}px`;

                    // Switch back to the categories view first so the carousel DOM is rendered
                    setActiveCategory(null);

                    // After React updates the DOM, jump immediately to the Projects section
                    // (instant jump prevents briefly showing the Hero), then perform a
                    // smooth scroll to preserve the expected animation.
                    setTimeout(() => {
                      const el = document.getElementById('projects');
                      if (el) {
                        const offset = 80;
                        const elementPosition = el.getBoundingClientRect().top + window.scrollY;

                        // Instant jump to target to avoid flashing the top of the page
                        window.scrollTo({ top: elementPosition - offset, behavior: 'auto' });

                        // Then smooth-scroll (small delay lets the browser settle)
                        setTimeout(() => {
                          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
                        }, 10);
                      }

                      // Release the document height lock after the smooth scroll finishes
                      setTimeout(() => {
                        document.body.style.minHeight = '';
                      }, 1000);
                    }, 50);
                  }}
                  className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase transition-colors group self-start cursor-pointer"
                  style={{ color: '#ef4444' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#f87171'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#ef4444'}
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  Back to Categories
                </button>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="font-mono text-xs text-white uppercase tracking-widest font-bold">
                      Viewing: {categories.find(c => c.id === activeCategory)?.title}
                    </span>
                  </div>
                  {/* Premium Scroll Controls */}
                  <div className="flex items-center gap-1.5 border-l border-white/10 pl-4">
                    <button
                      onClick={() => {
                        if (activeScrollIndex > 0) {
                          scrollToIndex(activeScrollIndex - 1);
                        }
                      }}
                      className={`w-8 h-8 rounded-full border border-white/10 text-white flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-2xs ${
                        activeScrollIndex === 0 ? 'opacity-35 cursor-not-allowed' : 'hover:bg-red-600 hover:border-red-600'
                      }`}
                      style={{ background: '#1a1a1a' }}
                      title="Scroll Left"
                      disabled={activeScrollIndex === 0}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        const maxIndex = (projectsData[activeCategory] || []).length - 1;
                        if (activeScrollIndex < maxIndex) {
                          scrollToIndex(activeScrollIndex + 1);
                        }
                      }}
                      className={`w-8 h-8 rounded-full border border-white/10 text-white flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-2xs ${
                        activeScrollIndex === (projectsData[activeCategory] || []).length - 1 ? 'opacity-35 cursor-not-allowed' : 'hover:bg-red-600 hover:border-red-600'
                      }`}
                      style={{ background: '#1a1a1a' }}
                      title="Scroll Right"
                      disabled={activeScrollIndex === (projectsData[activeCategory] || []).length - 1}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Advanced Filter Tabs for Graphic Design */}
              {activeCategory === 'graphic-design' && (
                <div className="w-full flex justify-center mb-8 px-4 relative z-10">
                  <div className="flex flex-wrap justify-center gap-2 max-w-4xl">
                    {['All', 'Logo Design', 'Social Media Post Design', 'Banner & Poster Design', 'Print & Digital Layout Design', 'Thumbnail Design', 'Marketing Collateral'].map(filter => (
                      <button
                        key={filter}
                        onClick={() => setGraphicCategoryFilter(filter)}
                        className={`px-3 py-1.5 rounded-full font-mono text-[9px] uppercase tracking-wider transition-all duration-300 border ${
                          graphicCategoryFilter === filter 
                            ? 'bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]' 
                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
              )}


              {/* Individual projects list cards - Horizontal Scroll Track */}
              <div 
                id="projects-scroll-container"
                onScroll={handleScroll}
                className={`flex overflow-x-auto gap-6 pb-8 pt-6 snap-x snap-mandatory md:snap-none no-scrollbar scroll-smooth px-6 sm:px-12 md:px-16 scroll-pl-6 sm:scroll-pl-12 md:scroll-pl-16 md:scroll-pl-0 ${
                  (projectsData[activeCategory] || []).filter(proj => activeCategory !== 'graphic-design' || graphicCategoryFilter === 'All' || proj.title === graphicCategoryFilter).length === 1 ? 'md:justify-center' : ''
                }`}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <AnimatePresence mode="popLayout">
                {(projectsData[activeCategory] || [])
                  .filter(proj => activeCategory !== 'graphic-design' || graphicCategoryFilter === 'All' || proj.title === graphicCategoryFilter)
                  .map((proj, index) => {
                  const isHovered = index === activeScrollIndex;
                  return (
                    <motion.div
                      key={proj.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ 
                        opacity: isHovered ? 1 : 0.65, 
                        scale: isHovered ? 1.03 : 0.96,
                        y: isHovered ? -12 : 0
                      }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                      onClick={() => {
                        if (activeCategory === 'ui-ux-design' && proj.link) {
                          onViewFigmaPrototype?.(proj);
                        } else if (proj.link && !proj.gallery) {
                          window.open(proj.link, '_blank', 'noopener,noreferrer');
                        } else {
                          setSelectedProject(proj);
                        }
                      }}
                      className={`relative group border rounded-2xl p-4 flex flex-col justify-between min-h-[420px] transition-all duration-300 cursor-pointer overflow-hidden flex-none w-[280px] sm:w-[320px] md:w-[340px] snap-start md:snap-align-none ${
                        isHovered 
                          ? 'border-red-500 shadow-[0_12px_24px_rgba(220,38,38,0.15)] bg-gradient-to-b from-[#1a1a1a] to-[#111]' 
                          : 'border-white/10 shadow-md bg-[#141414]'
                      }`}
                    >
                      {/* Inner glowing element */}
                      <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full bg-red-500/10 blur-2xl transition-all duration-500 ${
                        isHovered ? 'opacity-100 scale-110' : 'opacity-0'
                      }`} />

                      <div>
                        {/* Visual Area Preview Screenshot */}
                        <div className={`relative w-full aspect-[4/3] bg-black rounded-xl overflow-hidden border border-white/10 shadow-inner flex flex-col items-center justify-center transition-transform duration-500 ${
                          isHovered ? 'scale-[1.01]' : 'group-hover:scale-[1.01]'
                        }`}>
                          {proj.image ? (
                            proj.image.endsWith('.mp4') ? (
                              <video
                                src={proj.image}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className={`absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-normal transition-transform duration-500 pointer-events-none ${
                                  isHovered ? 'scale-105' : 'scale-100'
                                }`}
                              />
                            ) : (
                              <img
                                src={proj.image}
                                alt={proj.title}
                                className={`absolute inset-0 w-full h-full object-cover opacity-85 mix-blend-normal transition-transform duration-500 pointer-events-none ${
                                  isHovered ? 'scale-105' : 'scale-100'
                                }`}
                                referrerPolicy="no-referrer"
                              />
                            )
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-black" />
                          )}

                          {/* Multiple Images Indicator */}
                          {proj.gallery && proj.gallery.length > 1 && (
                            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/20 text-white font-mono text-[9px] flex items-center gap-1 z-20">
                              <Layers className="w-3 h-3" />
                              {proj.gallery.length} Shots
                            </div>
                          )}

                          {/* Neon/cyberpunk color filter overlay to mimic the reference artwork vibes */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-75 z-10" />
                          
                          {/* Scanning scanlines / retro CRT effect to resemble the computer screen art */}
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[size:100%_4px,3px_100%] opacity-30 pointer-events-none" />
                        </div>

                        {/* Project Metadata details */}
                        <div className="mt-4">
                          {/* Subtitle and Green Dot Removed as requested */}
                          <h3 className={`font-serif text-base font-bold mt-2 tracking-wide transition-colors duration-300 line-clamp-1 ${
                            isHovered ? 'text-red-400' : 'text-white'
                          }`}>
                            {proj.title}
                          </h3>

                          {/* Space for project description */}
                          <p className={`mt-2 text-xs leading-relaxed italic border-l pl-2 line-clamp-3 min-h-[3.75rem] transition-colors duration-300 ${
                            isHovered ? 'border-red-500 text-gray-300' : 'border-white/20 text-gray-400'
                          }`}>
                            {proj.description}
                          </p>

                          {/* Space for Skill Tools Used */}
                          {proj.tools && proj.tools.length > 0 && (
                            <div className="mt-3.5">
                              <span className="font-mono text-[8px] tracking-wider text-gray-500 font-bold uppercase block mb-1.5">
                                SKILLS & TOOLS USED:
                              </span>
                              <div className="flex flex-wrap gap-1 items-start content-start">
                                {proj.tools.map((tool, idx) => (
                                  <span 
                                    key={idx} 
                                    className={`inline-flex items-center justify-center h-fit font-mono text-[8.5px] px-2 py-1 leading-none rounded-md border whitespace-nowrap transition-colors duration-300 ${
                                      isHovered 
                                        ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                                        : 'bg-white/5 text-gray-300 border-white/10'
                                    }`}
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer elements with a prominent View Details Button */}
                      <div className="mt-4 pt-3 border-t border-white/10">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (activeCategory === 'ui-ux-design' && proj.link) {
                              onViewFigmaPrototype?.(proj);
                            } else if (proj.link && !proj.gallery) {
                              window.open(proj.link, '_blank', 'noopener,noreferrer');
                            } else {
                              setSelectedProject(proj);
                            }
                          }}
                          className={`w-full py-2 font-mono text-[10px] tracking-widest uppercase font-bold transition-colors duration-300 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow-xs ${
                            isHovered 
                              ? 'bg-red-600 text-white hover:bg-red-500' 
                              : 'bg-[#1a1a1a] text-white border border-white/10 hover:bg-red-600'
                          }`}
                        >
                          {activeCategory === 'ui-ux-design' ? 'View Prototype' : (proj.galleryItems && proj.galleryItems.length > 0 ? 'View Gallery' : 'View Details')} <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
                </AnimatePresence>
              </div>

              {/* Premium Pagination Indicator Dots */}
              <div className="flex justify-center items-center gap-3 mt-4 mb-2">
                {(projectsData[activeCategory] || [])
                  .filter(proj => activeCategory !== 'graphic-design' || graphicCategoryFilter === 'All' || proj.title === graphicCategoryFilter)
                  .map((proj, idx) => {
                  const isActive = idx === activeScrollIndex;
                  return (
                    <button
                      key={proj.id}
                      onClick={() => scrollToIndex(idx)}
                      className="group relative py-2 px-1 focus:outline-none cursor-pointer"
                      title={proj.title}
                    >
                      {/* Interactive dot representation */}
                      <div className="relative flex items-center justify-center">
                        <motion.div
                          animate={{
                            width: isActive ? 24 : 8,
                            backgroundColor: isActive ? '#dc2626' : 'rgba(255, 255, 255, 0.2)',
                          }}
                          transition={{ duration: 0.3 }}
                          className={`h-2 rounded-full transition-colors duration-300 ${
                            isActive ? 'shadow-sm' : 'group-hover:bg-white/40'
                          }`}
                        />
                        {/* Orbiting halo ring around the active/hovered dot */}
                        <AnimatePresence>
                          {isActive && (
                            <motion.span
                              layoutId="activeDotOutline"
                              className="absolute -inset-1.5 rounded-full border border-red-500/40"
                              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                          )}
                        </AnimatePresence>
                      </div>
                      
                      {/* Hover tooltip of project title */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-black text-white font-mono text-[8px] uppercase tracking-wider rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 whitespace-nowrap z-30 shadow-md transform translate-y-1 group-hover:translate-y-0 border border-white/10">
                        {proj.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Immersive Gallery Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex flex-col md:flex-row overflow-hidden"
              // Black and red themed background
              style={{ background: 'radial-gradient(circle at 50% 50%, #1a0505 0%, #000000 100%)' }}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setSelectedGalleryItem(null);
                }}
                className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content Area */}
              <div className="flex-1 w-full h-full overflow-y-auto relative custom-scrollbar">
                
                {/* Fixed Top Header */}
                <div className="sticky top-0 left-0 w-full z-40 px-6 py-4 md:px-12 md:py-6 bg-gradient-to-b from-black/90 to-transparent flex flex-col pointer-events-none">
                  {/* Subtitle removed from header as requested */}
                  <h2 className="font-serif text-2xl md:text-4xl font-bold text-white tracking-wide drop-shadow-lg">
                    {selectedGalleryItem ? selectedGalleryItem.title : selectedProject.title}
                  </h2>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pb-24 pt-4 relative z-10 h-full flex flex-col">
                  
                  {selectedGalleryItem ? (
                    // 1. Single Item Split View (Artwork Details)
                    <div className="flex-1 flex flex-col md:flex-row gap-8 md:gap-12 items-stretch h-full">
                      <div className="w-full md:w-3/5 relative flex items-center justify-center min-h-[50vh] bg-black/40 border border-red-900/20 rounded-2xl p-6 backdrop-blur-sm">
                        {selectedGalleryItem.image.endsWith('.mp4') ? (
                          <video
                            src={selectedGalleryItem.image}
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="max-w-full max-h-[70vh] object-contain relative z-10 shadow-2xl rounded-lg"
                            style={{ filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.1))' }}
                          />
                        ) : (
                          <img
                            src={selectedGalleryItem.image}
                            className="max-w-full max-h-[70vh] object-contain relative z-10 shadow-2xl rounded-lg"
                            style={{ filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.1))' }}
                            alt={selectedGalleryItem.title}
                          />
                        )}
                      </div>
                      <div className="w-full md:w-2/5 flex flex-col justify-center bg-black/40 border border-red-900/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[80px] pointer-events-none" />
                        <h3 className="font-serif text-3xl font-bold text-white tracking-wide mb-6 relative z-10">
                          {selectedGalleryItem.title}
                        </h3>
                        <p className="text-base leading-relaxed text-gray-300 italic border-l-2 border-red-600/50 pl-4 mb-10 relative z-10">
                          {selectedGalleryItem.description}
                        </p>
                        <div className="mb-10 relative z-10">
                          <span className="font-mono text-[10px] tracking-[0.15em] text-gray-500 font-bold uppercase block mb-4">
                            SKILLS & TOOLS DEPLOYED:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {(selectedGalleryItem.tools || []).map((tool, idx) => (
                              <span 
                                key={idx} 
                                className="font-mono text-[10px] px-3 py-1.5 rounded-md border bg-red-950/20 text-red-300 border-red-500/20"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="mt-auto flex gap-4 relative z-10">
                          <button
                            onClick={() => setSelectedGalleryItem(null)}
                            className="flex-1 py-4 border border-white/10 hover:bg-white/5 text-white font-mono text-xs tracking-widest uppercase transition-colors rounded-sm cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4 mx-auto mb-1" />
                            Back
                          </button>
                          <button
                            onClick={() => {
                              setSelectedProject(null);
                              setSelectedGalleryItem(null);
                              setActiveCategory(null);
                              setTimeout(() => {
                                const el = document.getElementById('contact');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }, 300);
                            }}
                            className="flex-1 py-4 bg-red-600 text-white hover:bg-red-500 font-mono text-xs tracking-widest uppercase transition-colors rounded-sm cursor-pointer"
                          >
                            Inquire
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : selectedProject.galleryItems && selectedProject.galleryItems.length > 0 ? (
                    // 2. Grid View of All Items in Category
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full mt-4">
                      {selectedProject.galleryItems.map((item, idx) => (
                        <div key={idx} className="group relative flex flex-col bg-[#141414] border border-white/10 hover:border-red-500/30 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_10px_30px_rgba(220,38,38,0.1)] hover:-translate-y-1">
                          
                          {/* Image Container */}
                          <div className="aspect-[4/3] bg-black relative overflow-hidden p-0">
                            {item.image.endsWith('.mp4') ? (
                              <video
                                src={item.image}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                              />
                            ) : (
                              <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent pointer-events-none" />
                          </div>
                          
                          {/* Details Container */}
                          <div className="p-6 flex flex-col flex-1 relative z-10 bg-[#141414]">
                            <div className="flex flex-col flex-1">
                              {/* Subtitle Removed as requested */}
                              <h3 className="font-serif text-xl font-bold text-white mb-3 tracking-wide transition-colors duration-300 group-hover:text-red-400">
                                {item.title}
                              </h3>
                              
                              <p className="text-xs leading-relaxed italic border-l-2 pl-3 line-clamp-3 mb-6 transition-colors duration-300 border-red-900/50 text-gray-400 group-hover:border-red-500 group-hover:text-gray-300">
                                {item.description}
                              </p>

                              <div className="mt-auto">
                                <span className="font-mono text-[9px] tracking-[0.15em] text-gray-500 font-bold uppercase block mb-2">
                                  SKILLS & TOOLS USED:
                                </span>
                                <div className="flex flex-wrap gap-1.5 items-start">
                                  {(item.tools || []).map((tool, tIdx) => (
                                    <span 
                                      key={tIdx} 
                                      className="inline-flex items-center justify-center font-mono text-[9px] px-2.5 py-1 rounded-md border whitespace-nowrap transition-colors duration-300 bg-red-950/20 text-red-400 border-red-500/20 group-hover:bg-red-900/30 group-hover:border-red-500/40"
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-6 pt-4 border-t border-white/5">
                              <button
                                onClick={() => setSelectedGalleryItem(item)}
                                className="w-full py-3 bg-red-600 text-white hover:bg-red-500 font-mono text-[10px] tracking-widest uppercase font-bold transition-all duration-300 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95 hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                              >
                                View Details <ArrowUpRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    // 3. Fallback for Single Image Projects
                    <div className="flex-1 flex flex-col md:flex-row gap-8 md:gap-12 items-center bg-black/40 border border-red-900/20 rounded-2xl p-6 md:p-10 backdrop-blur-sm">
                      <div className="w-full md:w-3/5 relative flex items-center justify-center min-h-[50vh]">
                        {selectedProject.image.endsWith('.mp4') ? (
                          <video
                            src={selectedProject.image}
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="max-w-full max-h-[80vh] object-contain relative z-10 shadow-2xl rounded-lg"
                            style={{ filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.1))' }}
                          />
                        ) : (
                          <img
                            src={selectedProject.image}
                            className="max-w-full max-h-[80vh] object-contain relative z-10 shadow-2xl rounded-lg"
                            style={{ filter: 'drop-shadow(0 0 20px rgba(220,38,38,0.1))' }}
                            alt={selectedProject.title}
                          />
                        )}
                      </div>
                      <div className="w-full md:w-2/5 flex flex-col justify-center">
                        <p className="text-base leading-relaxed text-gray-300 italic border-l-2 border-red-600/50 pl-4 mb-8">
                          {selectedProject.description}
                        </p>
                        <div className="mb-8">
                          <span className="font-mono text-[10px] tracking-[0.15em] text-gray-500 font-bold uppercase block mb-3">
                            SKILLS & TOOLS DEPLOYED:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {(selectedProject.tools || []).map((tool, idx) => (
                              <span 
                                key={idx} 
                                className="font-mono text-[10px] px-3 py-1.5 rounded-md border bg-red-950/20 text-red-300 border-red-500/20"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>



      </div>
    </section>
  );
}
