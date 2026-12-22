import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Sparkles, Users } from 'lucide-react';
import heroImg from '../assets/hero-children.jpg';

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#FFF9EF] via-[#FFF9EF] to-white"
    >
      {/* Subtle decorative background blobs */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FFC857]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#2878D0]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#142B4A]/6 border border-[#142B4A]/10 text-[#142B4A] text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-[#2878D0]" />
              <span>Bachpanshala • InAmigos Foundation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#142B4A] leading-[1.12]">
              Every Child Deserves a Chance to{' '}
              <span className="relative inline-block text-[#2878D0]">
                Learn.
                <svg
                  viewBox="0 0 200 14"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-3 text-[#FFC857]"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C52 3.5 148 2.5 197 9.5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#202B3C]/80 leading-relaxed max-w-xl">
              Behind every child is a dream waiting to take flight. With your support, we can turn
              empty school bags into opportunities and dreams into reality.
            </p>

            <div className="p-4 rounded-2xl bg-white/80 border border-[#142B4A]/8 inline-block shadow-xs">
              <p className="text-sm font-semibold text-[#142B4A]">
                &ldquo;Har Kitaab, Ek Behtar Kal.&rdquo;
              </p>
              <p className="text-xs text-[#202B3C]/70 mt-0.5">
                Every Book Builds a Brighter Tomorrow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#help"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#142B4A] text-white font-semibold text-base hover:bg-[#2878D0] transition-colors duration-300 shadow-md hover:shadow-xl"
              >
                Support Our Mission
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#volunteer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#142B4A] border border-[#142B4A]/20 font-semibold text-base hover:border-[#2878D0] hover:text-[#2878D0] transition-colors duration-300 shadow-xs hover:shadow-md"
              >
                <Users className="w-4 h-4" />
                Become a Volunteer
              </motion.a>
            </div>
          </motion.div>

          {/* Right Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src={heroImg}
                alt="Indian schoolchildren smiling and reading books together in a sunlit classroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/35 via-transparent to-transparent" />
            </div>

            {/* Floating Animated Book Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-[#142B4A]/10 absolute -bottom-5 -left-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FFC857]/25 flex items-center justify-center text-[#142B4A]">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#142B4A]">KitaabSeKal Campaign</p>
                <p className="text-[11px] text-[#202B3C]/70">Books • Stationery • Mentorship</p>
              </div>
            </motion.div>

            {/* Floating Decorative Accent */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="hidden sm:flex items-center gap-2 bg-[#142B4A] text-white px-4 py-2.5 rounded-full shadow-lg absolute -top-4 right-6 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFC857]" />
              Education for Every Child
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
