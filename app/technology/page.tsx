'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const partners = [
  {
    name: 'Advatek',
    logo: '/images/technology/1-advatek.png',
    description: 'LED Control Hardware',
  },
  {
    name: 'Madrix',
    logo: '/images/technology/2-madrix.jpg',
    description: 'Professional LED Lighting',
  },
  {
    name: 'TouchDesigner',
    logo: '/images/technology/3-touch-designer.jpg',
    description: 'Visual Development Platform',
  },
];

export default function TechnologyPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0c] text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/technology/Our-Technology-Hero.jpg"
            alt="Our Technology"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/70 via-[#0a0a0c]/50 to-[#0a0a0c]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2516db]/20 via-transparent to-[#b638f6]/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs font-light tracking-[0.4em] uppercase text-[#b638f6] mb-6"
            >
              Innovation & Design
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[-0.02em] mb-8"
            >
              OUR{' '}
              <span className="bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] bg-clip-text text-transparent">
                TECHNOLOGY
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed max-w-4xl mx-auto"
            >
              At the heart of our studio is a relentless pursuit of innovation through unique, cutting-edge technology. We harness creative design to craft installations that defy convention. Each project is a fusion of art and bleeding-edge technology, setting new standards in immersive experiences.
            </motion.p>
          </motion.div>
        </div>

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

      {/* Holographic Displays Section */}
      <section className="relative bg-[#050508] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs font-light tracking-[0.3em] uppercase text-[#2516db] mb-4">
                Holographic Displays
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] mb-6">
                Redefining{' '}
                <span className="bg-gradient-to-r from-[#2516db] to-[#b638f6] bg-clip-text text-transparent">
                  3D Visuals
                </span>
              </h2>
              <p className="text-gray-400 font-light leading-relaxed text-lg mb-8">
                Digital Ambiance is helping to define the budding field of volumetric displays and visual effects. We're bringing 3D content into the physical world with high-definition, 3-dimensional pixel arrays, transparent LED film, and other holographic technologies. We have developed a custom software stack and content creation workflows to make the integration of this technology straightforward, modular, and rapidly deployable.
              </p>
              <div className="flex flex-wrap gap-4">
                {['3D Pixel Arrays', 'Transparent LED', 'Volumetric Displays', 'Custom Software'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-xs font-light tracking-wider uppercase border border-[#2516db]/30 text-[#2516db] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                    <Image
                      src="/images/technology/7-Hammer-Factory-Brooklyn-NY-Volumetrics-Museum.jpeg"
                      alt="Volumetric Display"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent" />
                  </div>
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src="/images/technology/6-Teleportals-IBIZA-Mirror-Mask.jpg"
                      alt="Holographic Installation"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src="/images/technology/1-Usona-Institute-Luminosity-1-scaled.jpg"
                      alt="3D Pixel Array"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent" />
                  </div>
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                    <Image
                      src="/images/technology/2-ArtWeek-Origins-CDMX-1-scaled.jpg"
                      alt="LED Technology"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent" />
                  </div>
                </div>
              </div>
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#2516db]/20 rounded-full blur-[100px]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Atmospherics Section */}
      <section className="relative bg-[#0a0a0c] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Images First on Desktop (reverse order) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                <Image
                  src="/images/technology/2-ceiling.jpg"
                  alt="Atmospheric Ceiling Tiles"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/40 via-transparent to-[#0a0a0c]/40" />
              </div>
              {/* Floating accent images */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute -bottom-8 -right-8 w-48 h-48 rounded-xl overflow-hidden border-4 border-[#0a0a0c] shadow-2xl"
              >
                <Image
                  src="/images/technology/5-ceiling.jpg"
                  alt="Dynamic Lighting"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -top-6 -left-6 w-36 h-36 rounded-xl overflow-hidden border-4 border-[#0a0a0c] shadow-2xl"
              >
                <Image
                  src="/images/technology/3-light-wall.jpg"
                  alt="Wall Panel"
                  fill
                  className="object-cover"
                />
              </motion.div>
              {/* Decorative glow */}
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#b638f6]/20 rounded-full blur-[100px]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <p className="text-xs font-light tracking-[0.3em] uppercase text-[#b638f6] mb-4">
                Atmospherics
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] mb-6">
                Light in{' '}
                <span className="bg-gradient-to-r from-[#b638f6] to-[#f76a0c] bg-clip-text text-transparent">
                  Motion
                </span>
              </h2>
              <p className="text-gray-400 font-light leading-relaxed text-lg mb-8">
                Dynamic ceiling tiles and wall panels designed to integrate seamlessly into the built environment. Easy to install and simple to program, Atmospherics is an ecosystem of hardware and software designed to bring bespoke animated lighting effects into architecture. It's not lighting, it's not video. It's dynamic visual effects that are applied like wallpaper.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Seamless Integration', icon: '01' },
                  { label: 'Easy Installation', icon: '02' },
                  { label: 'Simple Programming', icon: '03' },
                  { label: 'Bespoke Effects', icon: '04' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="text-2xl font-light text-[#b638f6]/60">{item.icon}</span>
                    <span className="text-sm text-gray-400 font-light">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lightpath Section */}
      <section className="relative bg-[#050508] border-t border-white/5 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-light tracking-[0.3em] uppercase text-[#f76a0c] mb-4">
              Lightpath
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] mb-6 max-w-4xl mx-auto">
              Our signature platform for controlling{' '}
              <span className="bg-gradient-to-r from-[#f76a0c] to-[#2516db] bg-clip-text text-transparent">
                Dynamic Architecture
              </span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-lg max-w-4xl mx-auto">
              When it comes to controlling bespoke installations of dynamic lighting, video, and interactive elements, there are few solutions built from the ground up with architectural clients in mind. Digital Ambiance Lightpath sets out to offer a low-cost of entry, scalable SAS solution to this problem. We put the control of your atmosphere back into the hands of those who need it most, with online access to content selection, light patterns, scheduling, and more.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                title: 'Content Selection',
                description: 'Browse and select from a library of curated content',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                title: 'Light Patterns',
                description: 'Program custom light patterns and sequences',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
              },
              {
                title: 'Scheduling',
                description: 'Automate your atmosphere with smart scheduling',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                title: 'Online Access',
                description: 'Control from anywhere with cloud connectivity',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#f76a0c]/30 transition-all duration-500"
              >
                <div className="text-[#f76a0c] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-light mb-3 group-hover:text-[#f76a0c] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  {feature.description}
                </p>
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#f76a0c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pixel Control Section */}
      <section className="relative bg-[#0a0a0c] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-xs font-light tracking-[0.3em] uppercase text-[#2516db] mb-4">
              Pixel Control
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] mb-6">
              Representing a wide range of{' '}
              <span className="bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] bg-clip-text text-transparent">
                Powerful Solutions
              </span>
            </h2>
            <p className="text-gray-400 font-light leading-relaxed text-lg max-w-3xl mx-auto">
              Digital Ambiance was born of the pixel. We have developed relationships with some of the industry's leading solutions for advanced dynamic lighting and visuals. These partners and tools allow us to produce the unique work that we're known for.
            </p>
          </motion.div>

          {/* Partner Logos */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative"
              >
                <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden">
                  {/* Partner Logo */}
                  <div className="relative w-full h-32 mb-6 rounded-lg overflow-hidden bg-white/5">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain p-4 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h3 className="text-2xl font-light tracking-wide text-white mb-2 group-hover:text-[#b638f6] transition-colors duration-300">
                    {partner.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-light">
                    {partner.description}
                  </p>
                  {/* Decorative gradient line */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b638f6]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              '/images/technology/1-Pixels.jpg',
              '/images/technology/3-LED-Pulse-Components.png',
              '/images/technology/4-MEDubai-LedPulse-Tribute.png',
              '/images/technology/5-ArtWeek-Origins-CDMX.jpg',
            ].map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={image}
                  alt={`Pixel Technology ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-b from-[#0a0a0c] to-[#050508] border-t border-white/5 px-6 md:px-12 py-24 md:py-32 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#2516db]/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#b638f6]/10 rounded-full blur-[128px]" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] mb-6">
              Ready to Transform Your{' '}
              <span className="bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] bg-clip-text text-transparent">
                Space?
              </span>
            </h2>
            <p className="text-gray-400 font-light mb-10 max-w-xl mx-auto text-lg">
              Let's discuss how our technology can bring your vision to life.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 text-sm font-light tracking-[0.15em] uppercase bg-gradient-to-r from-[#2516db] via-[#b638f6] to-[#f76a0c] text-white rounded-full hover:shadow-lg hover:shadow-[#b638f6]/25 transition-shadow duration-300"
            >
              Start a Project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
