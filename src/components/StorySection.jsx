import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Award, Sun } from 'lucide-react';
import storyImg from '../assets/story-child.jpg';

const journeySteps = [
  {
    icon: Sparkles,
    step: '01',
    title: 'A dream begins.',
    text: 'A curious young mind watches older children walk to school, longing to read the stories and lessons inside their books.',
  },
  {
    icon: BookOpen,
    step: '02',
    title: 'A book creates an opportunity.',
    text: 'Through a community learning kit, that child receives their very own illustrated storybook, notebooks, and pencils.',
  },
  {
    icon: Award,
    step: '03',
    title: 'Education builds confidence.',
    text: 'With patient guidance from a volunteer mentor, words turn into sentences, and hesitation turns into eager participation.',
  },
  {
    icon: Sun,
    step: '04',
    title: 'Knowledge creates a brighter future.',
    text: 'Each page turned opens new horizons—empowering the child to dream bigger and inspire others in their neighborhood.',
  },
];

export function StorySection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFF9EF] bg-dot-pattern relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/5]">
              <img
                src={storyImg}
                alt="Illustrative campaign visual of a young child reading a storybook by a sunlit window"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-md">
                <p className="text-xs font-semibold text-[#142B4A]">
                  Illustrative Campaign Story
                </p>
                <p className="text-[11px] text-[#202B3C]/70 mt-0.5">
                  A narrative representation of how access to books transforms learning journeys—not a real beneficiary testimonial.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
                Our Campaign Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
                One Book Can Change a Life.
              </h2>
              <p className="text-[#202B3C]/80 text-lg mt-4 leading-relaxed">
                Every great journey starts with a single spark. This illustrative story reflects
                the transformation we strive to make possible for children across underserved
                communities.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {journeySteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-white border border-[#142B4A]/8 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#2878D0]/10 text-[#2878D0] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-[#FFC857] bg-[#142B4A] px-2.5 py-1 rounded-full">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#142B4A] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-[#202B3C]/75 leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
