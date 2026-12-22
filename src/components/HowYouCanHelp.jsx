import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Share2, Check } from 'lucide-react';

const illustrativeAmounts = [500, 1000, 2500];

export function HowYouCanHelp() {
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'KitaabSeKal – An Education for Every Child Campaign',
      text: 'Har Kitaab, Ek Behtar Kal. Join InAmigos Foundation in supporting underprivileged children with books and learning resources.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section id="help" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
            How You Can Help
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
            Small Actions. Big Dreams.
          </h2>
          <p className="text-[#202B3C]/75 text-lg mt-4 leading-relaxed">
            Whether you contribute learning materials, volunteer your time, or amplify the message,
            your support helps build a brighter tomorrow.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 1. DONATE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-[#FFF9EF] border border-[#142B4A]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FFC857]/30 text-[#142B4A] flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2878D0]">
                01 • Donate
              </span>
              <h3 className="text-2xl font-bold text-[#142B4A] mt-1 mb-3">
                Support Learning Kits
              </h3>
              <p className="text-sm text-[#202B3C]/75 leading-relaxed mb-5">
                Help provide books, stationery, and learning resources to children who need them
                most.
              </p>

              {/* Illustrative Amount Selector */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-[#142B4A]/70 mb-2">
                  Illustrative Contribution (Editable):
                </p>
                <div className="flex flex-wrap gap-2">
                  {illustrativeAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedAmount(amt)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        selectedAmount === amt
                          ? 'bg-[#142B4A] text-white'
                          : 'bg-white text-[#142B4A] border border-[#142B4A]/15 hover:border-[#2878D0]'
                      }`}
                    >
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <a
                href="#volunteer"
                className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-full bg-[#142B4A] text-white font-semibold text-sm hover:bg-[#2878D0] transition-colors"
              >
                Support Education
              </a>
            </div>
          </motion.div>

          {/* 2. VOLUNTEER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-3xl bg-[#142B4A] text-white shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FFC857]/20 text-[#FFC857] flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFC857]">
                02 • Volunteer
              </span>
              <h3 className="text-2xl font-bold mt-1 mb-3">Share Your Time &amp; Skills</h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                Share your time, knowledge, and skills with children through reading sessions,
                mentorship, and community learning drives.
              </p>
            </div>

            <a
              href="#volunteer"
              className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-full bg-[#FFC857] text-[#142B4A] font-bold text-sm hover:bg-white transition-colors"
            >
              Become a Volunteer
            </a>
          </motion.div>

          {/* 3. SPREAD AWARENESS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-3xl bg-[#FFF9EF] border border-[#142B4A]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#2878D0]/15 text-[#2878D0] flex items-center justify-center mb-6">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2878D0]">
                03 • Spread Awareness
              </span>
              <h3 className="text-2xl font-bold text-[#142B4A] mt-1 mb-3">
                Inspire Your Community
              </h3>
              <p className="text-sm text-[#202B3C]/75 leading-relaxed mb-6">
                Share the KitaabSeKal campaign with friends, colleges, and workplaces to inspire
                more people to support children&apos;s education.
              </p>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white text-[#142B4A] border border-[#142B4A]/20 font-semibold text-sm hover:border-[#2878D0] hover:text-[#2878D0] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Campaign Link Copied!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  Share the Mission
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
