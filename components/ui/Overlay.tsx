'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export default function Overlay() {
  return (
    <div className="w-full h-full flex flex-col justify-between py-16 md:py-24">
      {/* Top spacer */}
      <div />

      {/* Center content */}
      <div className="text-center space-y-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xs md:text-sm font-light tracking-[0.3em] uppercase text-[#b638f6]"
        >
          Light in motion
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[-0.02em] leading-tight max-w-4xl mx-auto"
        >
          Innovative digital experiences at the intersection of{' '}
          <span className="text-[#b638f6] font-light">architecture</span>,
          <br className="hidden md:block" />
          <span className="text-[#f76a0c] font-light">art</span> and{' '}
          <span className="bg-gradient-to-r from-[#2516db] to-[#00d4ff] bg-clip-text text-transparent font-light">
            technology
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-sm md:text-base font-light text-gray-400 max-w-xl mx-auto tracking-wide leading-relaxed"
        >
          The art of transforming spaces through technology and design.
          Expertly crafting experiences and captivating environments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="pt-4"
        >
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 px-8 py-3 text-xs font-light tracking-[0.2em] uppercase text-white border border-white/20 rounded-full hover:bg-white/5 hover:border-[#b638f6]/50 transition-all duration-300 pointer-events-auto"
          >
            About our studio
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="flex justify-center"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[9px] uppercase tracking-[0.3em] text-gray-600 font-light">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-[#b638f6]" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
