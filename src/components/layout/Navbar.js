"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navLinks = [
    { name: 'Projects', href: '/projects' },
    { name: 'Services', href: '/interior-design' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <m.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        role="navigation"
        aria-label="Main navigation"
        className={`fixed w-full z-50 top-0 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.05)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto px-6 md:px-16 lg:px-24 flex justify-between items-center h-16 md:h-20 max-w-[1600px]">

          {/* Logo */}
          <Link href="/" className="relative z-10" aria-label="STRACT Home">
            <span className="text-lg md:text-xl tracking-[0.3em] uppercase font-sans font-medium text-warm-black">
              Stract
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10 lg:gap-12">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative group py-2"
                >
                  <span className={`text-[13px] tracking-[0.1em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-warm-black' : 'text-warm-gray hover:text-warm-black'
                  }`}>
                    {link.name}
                  </span>
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="text-[13px] tracking-[0.1em] uppercase border border-warm-black px-7 py-3 hover:bg-warm-black hover:text-cream transition-all duration-500"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Button — min 48x48 touch target */}
          <button
            className="md:hidden relative z-10 w-12 h-12 flex flex-col justify-center items-center gap-1.5 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <m.span
              animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-warm-black origin-center"
            />
            <m.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-warm-black"
            />
            <m.span
              animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-warm-black origin-center"
            />
          </button>
        </div>

        {/* Mobile Fullscreen Menu */}
        <AnimatePresence>
          {isOpen && (
            <m.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="fixed inset-0 bg-cream z-40 flex flex-col items-center justify-center gap-6"
            >
              {navLinks.map((link, i) => (
                <m.div
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl sm:text-4xl font-serif text-warm-black hover:text-accent transition-colors py-2 block"
                  >
                    {link.name}
                  </Link>
                </m.div>
              ))}
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 text-[13px] tracking-[0.2em] uppercase border border-warm-black px-8 py-4 hover:bg-warm-black hover:text-cream transition-all duration-500 block"
                >
                  Get in Touch
                </Link>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </m.nav>
    </LazyMotion>
  );
};

export default Navbar;
