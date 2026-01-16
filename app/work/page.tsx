'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

const projects = [
  {
    id: 1,
    title: 'Usona Institute',
    location: 'Madison, WI',
    year: '2024',
    image: '/images/projects/Usona-Thumbnail.jpg',
  },
  {
    id: 2,
    title: 'Strata at Mesa City Hall',
    location: 'Mesa, AZ',
    year: '2025',
    image: '/images/projects/Strata-Thumbnail.jpg',
  },
  {
    id: 3,
    title: 'The Wind Creek Candelabrum',
    location: 'Chicago, IL',
    year: '2024',
    image: '/images/projects/Wind-Creek-Thumbnail.jpg',
  },
  {
    id: 4,
    title: 'Grace Light',
    location: 'San Francisco, CA',
    year: 'Ongoing',
    image: '/images/projects/Grace-Thumbnail.jpg',
  },
  {
    id: 5,
    title: 'The Fenton Wall',
    location: 'Raleigh, NC',
    year: '2023',
    image: '/images/projects/Fenton-Thumbnail.jpg',
  },
  {
    id: 6,
    title: 'Stairways to the Stars',
    location: 'Moskito Island, British Virgin Islands',
    year: '2020',
    image: '/images/projects/Staircase-Thumbnail.jpg',
  },
  {
    id: 7,
    title: 'The Luminescent Canopy',
    location: 'Sunnyvale, CA',
    year: '2019',
    image: '/images/projects/Uber-Lobby-1-2-scaled-1-1920x668.jpg',
  },
  {
    id: 8,
    title: 'Cultivation Wall',
    location: 'Kansas City, MO',
    year: '2023',
    image: '/images/projects/Cultivation-Thumnail.jpg',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

export default function WorkPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      {/* Background gradient effect */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2516db]/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#b638f6]/15 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#f76a0c]/10 rounded-full blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs font-light tracking-[0.3em] uppercase text-[#b638f6] mb-4">
                Portfolio
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] mb-6">
                OUR WORK
              </h1>
              <p className="text-gray-400 font-light leading-relaxed max-w-3xl text-lg md:text-xl mb-6">
                Discover our innovative projects that seamlessly blend art, technology and architecture.
                From concept to creation, each lighting project is a testament to our passion
                for transforming spaces into captivating experiences.
              </p>
              <p className="text-gray-400 font-light leading-relaxed max-w-3xl text-base">
                <Link
                  href="https://digitalambiance.my.canva.site/capabilities2025"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b638f6] hover:text-[#d75cff] underline underline-offset-4 transition-colors duration-300"
                >
                  Download our 2025 Capabilities Deck here.
                </Link>
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-6 md:px-12 pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className="group relative"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white/[0.02] backdrop-blur-sm border border-white/[0.05] hover:border-white/[0.15] transition-all duration-500">
                    {/* Project Image */}
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Dark overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

                    {/* Gradient accent on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2516db]/30 via-[#b638f6]/20 to-[#f76a0c]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                      {/* Year badge */}
                      <div className="absolute top-6 right-6 z-10">
                        <span className={`text-xs font-light tracking-[0.15em] uppercase px-3 py-1 rounded-full border ${
                          project.year === 'Ongoing'
                            ? 'text-[#f76a0c] border-[#f76a0c]/30 bg-[#f76a0c]/10'
                            : 'text-gray-300 border-white/20 bg-black/30'
                        }`}>
                          {project.year}
                        </span>
                      </div>

                      {/* Project info */}
                      <div className="transform group-hover:translate-y-0 transition-transform duration-500 z-10">
                        <h3 className="text-xl md:text-2xl font-light tracking-[-0.01em] mb-2 text-white transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm font-light text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                          {project.location}
                        </p>
                      </div>

                      {/* Hover arrow indicator */}
                      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-500 z-10">
                        <svg
                          className="w-5 h-5 text-[#b638f6]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Bottom gradient line on hover */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
