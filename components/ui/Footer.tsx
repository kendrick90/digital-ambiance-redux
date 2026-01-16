'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/studio', label: 'Studio' },
  { href: '/technology', label: 'Technology' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://www.linkedin.com/company/dijjital-ambiance/', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/digital.ambiance/', label: 'Instagram' },
  { href: 'https://www.youtube.com/channel/UC--8vGG_YJXxUQ99VDH9KaQ', label: 'YouTube' },
  { href: 'https://x.com/DigitalAmbianc1', label: 'X' },
  { href: 'https://www.facebook.com/digitalambiance', label: 'Facebook' },
];

export default function Footer() {
  return (
    <footer className="bg-[#050508] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-2xl md:text-4xl font-light tracking-tight mb-6">
            Ready to build something together?
          </h2>
          <p className="text-gray-400 font-light mb-8">Let's start a project.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 text-xs font-light tracking-[0.2em] uppercase bg-gradient-to-r from-[#b638f6] to-[#2516db] text-white rounded-full hover:opacity-90 transition-opacity duration-300"
          >
            Get in touch
          </Link>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 block">
              <Image
                src="/images/logo-footer.png"
                alt="Digital Ambiance"
                width={180}
                height={40}
                className="h-auto w-auto"
              />
            </Link>
            <p className="text-sm font-light text-gray-500 leading-relaxed max-w-sm">
              A full service design/build agency, helping our partners bring vibrancy
              and life to their projects from conception to installation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-light tracking-[0.2em] uppercase text-gray-500 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-light text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-light tracking-[0.2em] uppercase text-gray-500 mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-sm font-light text-gray-400">
              <li>
                <a href="mailto:info@digitalambiance.com" className="hover:text-white transition-colors">
                  info@digitalambiance.com
                </a>
              </li>
              <li>
                <a href="tel:+18664364652" className="hover:text-white transition-colors">
                  1 (866) 436-4652
                </a>
              </li>
              <li className="pt-2 text-gray-500">
                905 Parker St.<br />
                Berkeley, CA 94710
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-xs font-light text-gray-600 mb-4 md:mb-0">
            © Digital Ambiance 2026
          </p>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-light text-gray-500 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
