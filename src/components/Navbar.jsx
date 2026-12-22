import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { Logo } from './Logo';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Mission', href: '#mission' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Get Involved', href: '#help' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#142B4A]/8 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#202B3C]/85 hover:text-[#2878D0] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#FFC857] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#help"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#142B4A] text-white text-sm font-semibold hover:bg-[#2878D0] transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <Heart className="w-4 h-4 text-[#FFC857] fill-[#FFC857]" />
            Support a Child
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-[#142B4A] hover:bg-[#142B4A]/5 transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#142B4A]/10 shadow-lg px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-base font-medium text-[#202B3C] hover:bg-[#FFF9EF] hover:text-[#2878D0] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 px-4">
            <a
              href="#help"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#142B4A] text-white text-sm font-semibold hover:bg-[#2878D0] transition-colors"
            >
              <Heart className="w-4 h-4 text-[#FFC857] fill-[#FFC857]" />
              Support a Child
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
