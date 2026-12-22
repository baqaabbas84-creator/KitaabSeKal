import React from 'react';
import { Mail, Globe, Instagram, Linkedin, Facebook, ArrowUpRight, Heart } from 'lucide-react';
import { Logo } from './Logo';

export function ContactFooter() {
  return (
    <>
      {/* Final CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#2878D0] to-[#142B4A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Every Book Builds a Brighter Tomorrow.
            </h2>
            <p className="text-white/85 text-sm sm:text-base mt-1.5">
              Stand with KitaabSeKal &amp; Bachpanshala to make learning accessible for every child.
            </p>
          </div>
          <a
            href="#help"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFC857] text-[#142B4A] font-bold text-sm hover:bg-white transition-colors shadow-lg shrink-0"
          >
            <Heart className="w-4 h-4 fill-[#142B4A]" />
            Support a Child Today
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white border-b border-[#142B4A]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
                Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A]">
                Let&apos;s Build a Brighter Tomorrow Together.
              </h2>
              <p className="text-[#202B3C]/75 text-base leading-relaxed max-w-xl">
                Have questions about the KitaabSeKal campaign, book drives, or volunteering with
                Bachpanshala? Connect with InAmigos Foundation through the official channels below.
              </p>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:contact@inamigosfoundation.org.in"
                className="p-5 rounded-2xl bg-[#FFF9EF] border border-[#142B4A]/10 hover:border-[#2878D0]/40 hover:shadow-md transition-all block group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#142B4A] text-[#FFC857] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#202B3C]/60">
                  Contact Email
                </p>
                <p className="text-sm font-bold text-[#142B4A] group-hover:text-[#2878D0] transition-colors mt-1">
                  contact@inamigosfoundation.org.in
                </p>
              </a>

              <a
                href="https://www.inamigosfoundation.org.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#FFF9EF] border border-[#142B4A]/10 hover:border-[#2878D0]/40 hover:shadow-md transition-all block group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2878D0] text-white flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Globe className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#202B3C]/60">
                  Official Website
                </p>
                <p className="text-sm font-bold text-[#142B4A] group-hover:text-[#2878D0] transition-colors mt-1 inline-flex items-center gap-1">
                  www.inamigosfoundation.org.in
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#2878D0]" />
                </p>
              </a>

              <div className="sm:col-span-2 p-5 rounded-2xl bg-[#FFF9EF] border border-[#142B4A]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#202B3C]/60">
                    Follow InAmigos Foundation
                  </p>
                  <p className="text-sm font-bold text-[#142B4A] mt-0.5">
                    Social Media Channels
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/inamigosiaf?dmpr=MW4wZjR1ZDU3OHlwdw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-white border border-[#142B4A]/15 flex items-center justify-center text-[#142B4A] hover:bg-[#142B4A] hover:text-white transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/inamigos-foundation"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-white border border-[#142B4A]/15 flex items-center justify-center text-[#142B4A] hover:bg-[#142B4A] hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.facebook.com/InAmigos"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-white border border-[#142B4A]/15 flex items-center justify-center text-[#142B4A] hover:bg-[#142B4A] hover:text-white transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#142B4A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <Logo light />
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                &ldquo;Har Kitaab, Ek Behtar Kal.&rdquo; An educational awareness campaign by
                InAmigos Foundation (Bachpanshala) dedicated to empowering underprivileged children
                through books and learning.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFC857] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-white transition-colors">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#impact" className="hover:text-white transition-colors">
                    Our Impact
                  </a>
                </li>
                <li>
                  <a href="#help" className="hover:text-white transition-colors">
                    Get Involved
                  </a>
                </li>
                <li>
                  <a href="#volunteer" className="hover:text-white transition-colors">
                    Volunteer
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFC857] mb-4">
                Connect
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/inamigosiaf?dmpr=MW4wZjR1ZDU3OHlwdw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2878D0] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/inamigos-foundation"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2878D0] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/InAmigos"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2878D0] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>Copyright &copy; 2026 KitaabSeKal. All rights reserved.</p>
            <p>An educational awareness campaign by InAmigos Foundation.</p>
          </div>
        </div>
      </footer>

      {/* Floating Support Us Button on Mobile */}
      <a
        href="#help"
        className="md:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#142B4A] text-white text-sm font-bold shadow-xl border border-white/15 hover:bg-[#2878D0] transition-colors"
      >
        <Heart className="w-4 h-4 text-[#FFC857] fill-[#FFC857]" />
        Support Us
      </a>
    </>
  );
}
