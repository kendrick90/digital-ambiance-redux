'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

const capabilities = [
  {
    title: 'DESIGN',
    frontImage: '/images/DESIGN.png',
    backImage: '/images/DESIGN-back.png',
  },
  {
    title: 'BUILD',
    frontImage: '/images/BUILD.png',
    backImage: '/images/BUILD-back.png',
  },
  {
    title: 'CODE',
    frontImage: '/images/CODE.png',
    backImage: '/images/CODE-back.png',
  },
];

const processPhases = [
  {
    name: 'THINK',
    color: '#2516db',
    steps: [
      {
        number: 1,
        items: ['Kick Off Meeting', 'Client Brief', 'Creative R&D'],
      },
      {
        number: 2,
        items: ['Identifying Design Tools', 'Mockups', 'Technical Design', 'Content Development', 'User Experience'],
      },
    ],
  },
  {
    name: 'CREATE',
    color: '#b638f6',
    steps: [
      {
        number: 3,
        items: ['AV Pacing Doc', 'Control System Design', 'Electrical Engineering', 'Mechanical Engineering'],
      },
      {
        number: 4,
        items: ['Content Production', 'Systems Finalization', 'Interactive Design', 'Fabrication'],
      },
    ],
  },
  {
    name: 'DELIVER',
    color: '#f76a0c',
    steps: [
      {
        number: 5,
        items: ['On-Site Installation', 'Final Post-Production', 'Show Direction', 'AV Integration', 'Quality Assurance', 'Staff Training'],
      },
      {
        number: 6,
        items: ['Support', 'Monitoring', 'Troubleshooting', 'Content Updates', 'System Updates', 'Ongoing Maintenance'],
      },
    ],
  },
];

const futuresThinkingSlides = [
  {
    title: 'Adaptive Environments',
    description: 'Spaces that respond to human presence and behavior in real-time, creating personalized experiences.',
  },
  {
    title: 'Sustainable Innovation',
    description: 'Integrating eco-conscious materials and energy-efficient technologies into immersive installations.',
  },
  {
    title: 'AI-Driven Experiences',
    description: 'Leveraging artificial intelligence to create dynamic, evolving narratives within physical spaces.',
  },
  {
    title: 'Biophilic Design',
    description: 'Connecting people with nature through technology, enhancing well-being and productivity.',
  },
];

const teamMembers = [
  {
    name: 'Robb Pope',
    role: 'Founder / Executive Director',
    image: '/images/team/Group-2.png',
    bio: '',
  },
  {
    name: 'Omer Yosef',
    role: 'Managing Partner / Creative Director',
    image: '/images/team/Omer-Headshot.jpg',
    bio: 'Omer is a UCLA trained artist and designer with expertise in new media and concept design, bringing creative vision to every project.',
  },
  {
    name: 'Santiago Tron',
    role: 'Senior Project Manager & Technical Designer',
    image: '/images/team/Santiago-Headshot.jpg',
    bio: '',
  },
  {
    name: 'Kari McCullough',
    role: 'Operations Manager',
    image: '/images/team/Kari-Headshot.png',
    bio: '',
  },
  {
    name: 'Kendrick Feller',
    role: 'Creative Technology Lead',
    image: '/images/team/Kendrick-Headshot.png',
    bio: '',
  },
  {
    name: 'Matthew Wygal',
    role: 'Systems Engineer',
    image: '/images/team/Matt-Headshot.png',
    bio: '',
  },
  {
    name: 'Ege Dogan',
    role: 'Computational Design Lead',
    image: '/images/team/Ege-Headshot.jpg',
    bio: '',
  },
  {
    name: 'Rihn Hong',
    role: 'Mechanical Engineer',
    image: '/images/team/rihn-HEadshot.jpg',
    bio: '',
  },
  {
    name: 'Kyle Meredith',
    role: 'Lead Software Developer',
    image: '/images/team/Kyle-Headshot-1.jpg',
    bio: '',
  },
  {
    name: 'Eben Berg',
    role: 'Client Manager',
    image: '/images/team/Eben-Headshot.jpg',
    bio: '',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

// Flip Card Component
function FlipCard({ capability }: { capability: typeof capabilities[0] }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative w-full aspect-[3/4] cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <Image
            src={capability.frontImage}
            alt={capability.title}
            fill
            className="object-cover"
          />
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <Image
            src={capability.backImage}
            alt={`${capability.title} details`}
            fill
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function StudioPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % futuresThinkingSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + futuresThinkingSlides.length) % futuresThinkingSlides.length);
  };

  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2516db]/10 via-transparent to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-10 max-w-5xl mx-auto text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.2em] uppercase mb-12"
          >
            OUR STUDIO
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed max-w-4xl mx-auto"
          >
            Digital Ambiance is a design-build studio that transforms spaces into immersive experiences by blending architecture, technology, and storytelling. We craft bespoke installations that captivate, inspire, and redefine relationships between people and the built environment.
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* Our Capabilities Section */}
      <section className="relative bg-[#050508] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase">
              OUR CAPABILITIES
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          >
            {capabilities.map((capability) => (
              <motion.div key={capability.title} variants={itemVariants}>
                <FlipCard capability={capability} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="relative bg-[#0a0a0c] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase mb-12">
              OUR MISSION
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed max-w-5xl mx-auto">
              At Digital Ambiance, we are on a mission to shape the future of experiential design—where technology, architecture, and sustainability converge to create environments that don't just exist, but actively engage, adapt, and inspire.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="relative bg-[#050508] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase">
              OUR PROCESS
            </h2>
          </motion.div>

          <div className="space-y-16">
            {processPhases.map((phase, phaseIndex) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: phaseIndex * 0.1 }}
                className="relative"
              >
                {/* Phase Header */}
                <div className="flex items-center gap-6 mb-8">
                  <h3
                    className="text-2xl md:text-4xl font-light tracking-[0.2em]"
                    style={{ color: phase.color }}
                  >
                    {phase.name}
                  </h3>
                  <div
                    className="flex-1 h-px"
                    style={{ background: `linear-gradient(to right, ${phase.color}, transparent)` }}
                  />
                </div>

                {/* Phase Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {phase.steps.map((step) => (
                    <div
                      key={step.number}
                      className="relative p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
                    >
                      <div
                        className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
                        style={{ backgroundColor: phase.color }}
                      />
                      <div className="flex items-start gap-4">
                        <span
                          className="text-4xl md:text-5xl font-light"
                          style={{ color: phase.color }}
                        >
                          {step.number}
                        </span>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {step.items.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1.5 text-sm font-light text-gray-300 bg-white/5 rounded-full border border-white/10 hover:border-white/20 transition-colors duration-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Futures Thinking Section */}
      <section className="relative bg-[#0a0a0c] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase">
              FUTURES THINKING
            </h2>
          </motion.div>

          {/* Slider */}
          <div className="relative">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="text-center px-8 md:px-16"
                >
                  <h3 className="text-2xl md:text-4xl font-light mb-6 bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] bg-clip-text text-transparent">
                    {futuresThinkingSlides[currentSlide].title}
                  </h3>
                  <p className="text-lg md:text-xl font-light text-gray-400 max-w-3xl mx-auto">
                    {futuresThinkingSlides[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-8 mt-12">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full border border-white/20 hover:border-[#b638f6] hover:bg-[#b638f6]/10 transition-all duration-300"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex gap-3">
                {futuresThinkingSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-[#b638f6] w-8'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-3 rounded-full border border-white/20 hover:border-[#b638f6] hover:bg-[#b638f6]/10 transition-all duration-300"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="relative bg-[#050508] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-[0.2em] uppercase">
              OUR TEAM
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="group text-center"
              >
                <div className="relative w-full aspect-square mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-[#2516db]/20 to-[#b638f6]/20 border border-white/10 group-hover:border-[#b638f6]/50 transition-all duration-500">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Hover overlay with bio */}
                  {member.bio && (
                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-4">
                      <p className="text-xs font-light text-gray-300 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-light mb-1 group-hover:text-[#b638f6] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-xs font-light tracking-[0.05em] uppercase text-gray-500">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </main>
  );
}
