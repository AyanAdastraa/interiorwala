import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-warm-black text-cream/80 pt-16 md:pt-24 pb-8" role="contentinfo">
      <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">

        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-20">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="inline-block mb-8">
              <span className="text-xl tracking-[0.3em] uppercase text-cream font-sans font-medium">
                Stract
              </span>
            </Link>
            <p className="text-cream/40 text-sm max-w-sm leading-relaxed mb-8 font-light">
              An acclaimed multidisciplinary studio specializing in interior architecture,
              bespoke design, and the art of creating spaces that resonate.
            </p>
            <div className="flex items-center gap-6">
              {["Instagram", "Pinterest", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={`Visit STRACT on ${social}`}
                  className="text-[11px] tracking-[0.2em] uppercase text-cream/30 hover:text-accent transition-colors duration-300 py-1"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Nav column */}
          <div className="md:col-span-2 md:col-start-7">
            <p className="text-[11px] tracking-[0.2em] uppercase text-cream/30 mb-6">Navigate</p>
            <ul className="space-y-4">
              {[
                { name: "Projects", href: "/projects" },
                { name: "Services", href: "/interior-design" },
                { name: "Gallery", href: "/gallery" },
                { name: "About", href: "/about" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-cream transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="md:col-span-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-cream/30 mb-6">Services</p>
            <ul className="space-y-4">
              {["Residential", "Commercial", "Hospitality", "Furniture Design"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-cream/60">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-cream/30 mb-6">Get in Touch</p>
            <div className="space-y-4 text-sm text-cream/60">
              <p>123 Design Avenue<br />New York, NY 10001</p>
              <p>hello@stract.studio</p>
              <p>+1 (555) 123-4567</p>
            </div>
            <Link
              href="/contact"
              className="inline-block mt-8 text-[11px] tracking-[0.2em] uppercase text-cream/60 border-b border-cream/20 pb-1 hover:text-accent hover:border-accent transition-colors duration-300"
            >
              Start a Project →
            </Link>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-cream/25 tracking-wider">
            © {new Date().getFullYear()} STRACT Interior Architecture. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="/privacy" className="text-[11px] text-cream/25 hover:text-cream/50 transition-colors tracking-wider py-1">Privacy</a>
            <a href="/terms" className="text-[11px] text-cream/25 hover:text-cream/50 transition-colors tracking-wider py-1">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
