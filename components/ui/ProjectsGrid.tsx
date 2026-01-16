'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  location: string;
  year: string;
  image: string;
  slug: string;
}

// Real Digital Ambiance projects
const projects: Project[] = [
  {
    id: 1,
    title: 'Usona Institute',
    location: 'Madison, WI',
    year: '2024',
    image: '/images/projects/Usona-Thumbnail.jpg',
    slug: 'usona-institute',
  },
  {
    id: 2,
    title: 'Strata at Mesa City Hall',
    location: 'Mesa, AZ',
    year: '2025',
    image: '/images/projects/Strata-Thumbnail.jpg',
    slug: 'strata-mesa-city-hall',
  },
  {
    id: 3,
    title: 'The Wind Creek Candelabrum',
    location: 'Chicago, IL',
    year: '2024',
    image: '/images/projects/Wind-Creek-Thumbnail.jpg',
    slug: 'wind-creek-candelabrum',
  },
  {
    id: 4,
    title: 'Grace Light',
    location: 'San Francisco, CA',
    year: 'Ongoing',
    image: '/images/projects/Grace-Thumbnail.jpg',
    slug: 'grace-light',
  },
  {
    id: 5,
    title: 'The Fenton Wall',
    location: 'Raleigh, NC',
    year: '2023',
    image: '/images/projects/Fenton-Thumbnail.jpg',
    slug: 'fenton-wall',
  },
  {
    id: 6,
    title: 'Stairways to the Stars',
    location: 'Moskito Island, British Virgin Islands',
    year: '2020',
    image: '/images/projects/Staircase-Thumbnail.jpg',
    slug: 'stairways-to-the-stars',
  },
  {
    id: 7,
    title: 'The Luminescent Canopy',
    location: 'Sunnyvale, CA',
    year: '2019',
    image: '/images/projects/Uber-Lobby-1-2-scaled-1-1920x668.jpg',
    slug: 'luminescent-canopy',
  },
  {
    id: 8,
    title: 'Cultivation Wall',
    location: 'Kansas City, MO',
    year: '2023',
    image: '/images/projects/Cultivation-Thumnail.jpg',
    slug: 'cultivation-wall',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateX = (mouseY / (rect.height / 2)) * -6;
    const rotateY = (mouseX / (rect.width / 2)) * 6;

    setTransform({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-transform duration-200 ease-out"
    >
      <Link href={`/work/${project.slug}`} className="block w-full h-full">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${project.image})` }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Accent line */}
        <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#b638f6] to-[#2516db] group-hover:w-full transition-all duration-500" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="space-y-3">
            <h3 className="text-xl md:text-2xl font-light tracking-tight text-white">
              {project.title}
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-xs font-light tracking-[0.1em] text-gray-400">
                {project.location}
              </span>
              <span className="text-xs font-light tracking-wider text-[#b638f6]">
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Hover border effect */}
        <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-lg transition-all duration-500" />
      </Link>
    </motion.div>
  );
}

export default function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
