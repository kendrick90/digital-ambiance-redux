'use client';

import { motion } from 'framer-motion';
import Overlay from '@/components/ui/Overlay';
import Navbar from '@/components/ui/Navbar';
import ProjectsGrid from '@/components/ui/ProjectsGrid';
import Footer from '@/components/ui/Footer';

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      {/* 1. Waves Background */}
      <div className="fixed inset-0 z-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-transparent to-[#0a0a0c] z-10" />
        {/* Animated waves image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/images/DA_BannerWaves-1280x219.png"
            alt=""
            className="w-full h-auto min-h-full object-cover opacity-40"
            style={{ filter: 'hue-rotate(20deg) saturate(1.2)' }}
          />
        </motion.div>
        {/* Gradient accents */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2516db]/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#b638f6]/15 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#f76a0c]/10 rounded-full blur-[100px]" />
      </div>

      {/* 2. Floating UI Layer */}
      <div className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar />
        </div>

        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center px-6">
          <Overlay />
        </section>

        {/* Featured Projects Section */}
        <section className="glass-dark border-t border-white/5 relative pointer-events-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16 md:mb-24"
            >
              <p className="text-xs font-light tracking-[0.3em] uppercase text-[#b638f6] mb-4">
                Portfolio
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em]">
                Proudly Presenting Our Most Recent{' '}
                <span className="bg-gradient-to-r from-[#b638f6] to-[#2516db] bg-clip-text text-transparent">
                  Accomplishments
                </span>
              </h2>
            </motion.div>
            <ProjectsGrid />
          </div>
        </section>

        {/* About Section */}
        <section className="bg-[#0a0a0c] border-t border-white/5 relative pointer-events-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-xs font-light tracking-[0.3em] uppercase text-[#b638f6] mb-4">
                  Our Approach
                </p>
                <h2 className="text-3xl md:text-4xl font-light tracking-[-0.02em] mb-6">
                  We are a full service design/build agency
                </h2>
                <p className="text-gray-400 font-light leading-relaxed mb-8">
                  Helping our partners bring vibrancy and life to their projects from conception to installation.
                  We transform spaces into immersive experiences by blending architecture, technology, and storytelling.
                </p>
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <p className="text-2xl md:text-3xl font-light text-[#b638f6] mb-2">Design</p>
                    <p className="text-xs text-gray-500 font-light">UX/UI, Visual Narrative, System Engineering</p>
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-light text-[#b638f6] mb-2">Build</p>
                    <p className="text-xs text-gray-500 font-light">Custom Hardware, Electronics, Integration</p>
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-light text-[#b638f6] mb-2">Code</p>
                    <p className="text-xs text-gray-500 font-light">Interactive Systems, Branded Content</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative aspect-square rounded-lg overflow-hidden flex items-center justify-center"
              >
                <img
                  src="/images/Diagram-2-DA-3_00000.png"
                  alt="Design/Build/Code diagram"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="bg-[#050508] border-t border-white/5 relative pointer-events-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <p className="text-xs font-light tracking-[0.3em] uppercase text-gray-500 mb-4">
                Partnerships
              </p>
              <h2 className="text-2xl md:text-3xl font-light tracking-[-0.02em] mb-16">
                Collaborating with our partners to craft{' '}
                <span className="text-[#b638f6]">exceptional experiences</span>
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center opacity-60 hover:opacity-80 transition-opacity">
                {[
                  { src: '/images/partners/DA_Logos_1-1.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_2.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_3.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_4.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_5.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_6.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_7.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_8.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_9.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_10.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_11.png', alt: 'Partner Logo' },
                  { src: '/images/partners/DA_Logos_12.png', alt: 'Partner Logo' },
                ].map((partner, index) => (
                  <img
                    key={index}
                    src={partner.src}
                    alt={partner.alt}
                    className="h-8 md:h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <div className="pointer-events-auto">
          <Footer />
        </div>
      </div>
    </main>
  );
}
