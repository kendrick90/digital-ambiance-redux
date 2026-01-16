'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

interface JobListing {
  id: string;
  title: string;
  postedDate: string;
  description: string;
}

const jobListings: JobListing[] = [
  {
    id: 'sales-bd',
    title: 'Sales & Business Development',
    postedDate: 'November 9, 2024',
    description:
      'We seek a dynamic Sales and Business Development Lead to expand into new sectors. The ideal candidate understands the design industry and has a proven track record in relationship-building, sales, and business growth. You will identify new clients, form strategic partnerships, and drive revenue through innovative design solutions.',
  },
];

function JobCard({ job }: { job: JobListing }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border border-white/10 rounded-lg overflow-hidden bg-white/[0.02] hover:border-white/20 transition-colors duration-300"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 md:p-8 flex items-center justify-between text-left cursor-pointer"
      >
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-light text-white mb-2">
            {job.title}
          </h3>
          <p className="text-sm font-light text-gray-500">
            Posted {job.postedDate}
          </p>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="ml-4 flex-shrink-0"
        >
          <svg
            className="w-6 h-6 text-[#b638f6]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8 border-t border-white/5">
              <p className="text-gray-400 font-light leading-relaxed pt-6">
                {job.description}
              </p>
              <motion.a
                href="mailto:careers@digitalambiance.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 text-sm font-light tracking-[0.1em] uppercase bg-gradient-to-r from-[#2516db] to-[#b638f6] text-white rounded-full hover:opacity-90 transition-opacity duration-300"
              >
                <span>Apply Now</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CareersPage() {
  const scrollToPositions = () => {
    const positionsSection = document.getElementById('positions');
    if (positionsSection) {
      positionsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/careers/team.jpg"
            alt="Digital Ambiance Team"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/70 via-[#0a0a0c]/50 to-[#0a0a0c]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] mb-8">
              JOIN OUR{' '}
              <span className="bg-gradient-to-r from-[#b638f6] to-[#2516db] bg-clip-text text-transparent">
                TEAM
              </span>
            </h1>
            <p className="text-lg md:text-xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
              We're a team of dreamers, builders, and creators redefining how
              people experience space. Join us in pushing the boundaries of
              experiential design.
            </p>
            <motion.button
              onClick={scrollToPositions}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-4 text-sm font-light tracking-[0.15em] uppercase border border-white/30 text-white rounded-full hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <span>EXPLORE OPEN POSITIONS</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-[#050508] border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-xs font-light tracking-[0.3em] uppercase text-[#b638f6] mb-4">
              Our Culture
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] mb-8">
              Who We Are
            </h2>
            <p className="text-lg md:text-xl font-light text-gray-400 leading-relaxed">
              Digital Ambiance, founded by artist engineers, creates innovative
              physical/digital installations. Our culture fosters creative
              agency, valuing artistic expression, problem-solving, and
              individuality. We're a community driven by a passion for public
              art, working flexible schedules, mostly remote, with in-office
              meetings as needed. Time off is granted with mutual project
              commitment. We collaborate, work hard for each other, and seek
              artists who thrive on unique challenges—not cogs in a machine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Career Opportunities Section */}
      <section
        id="positions"
        className="py-20 md:py-32 px-6 md:px-12 border-t border-white/5"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-light tracking-[0.3em] uppercase text-[#f76a0c] mb-4">
              Open Positions
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em]">
              Career Opportunities
            </h2>
          </motion.div>

          <div className="space-y-4">
            {jobListings.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-[#050508] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] mb-6">
              Ready to build something{' '}
              <span className="bg-gradient-to-r from-[#b638f6] via-[#f76a0c] to-[#2516db] bg-clip-text text-transparent">
                together
              </span>
              ?
            </h2>
            <p className="text-lg md:text-xl font-light text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Let's start a project.
            </p>
            <Link href="/contact">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-10 py-4 text-sm font-light tracking-[0.15em] uppercase bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] text-white rounded-full hover:opacity-90 transition-opacity duration-300 cursor-pointer"
              >
                <span>GET IN TOUCH</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
