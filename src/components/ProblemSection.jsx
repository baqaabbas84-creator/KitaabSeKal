import React from 'react';
import { motion } from 'framer-motion';
import { BookX, Wallet, Compass, School } from 'lucide-react';

const challenges = [
  {
    icon: School,
    title: 'Lack of Access to Quality Education',
    description:
      'Many children in underserved communities grow up without nearby, well-resourced learning spaces that nurture curiosity and foundational literacy.',
    accent: 'bg-[#2878D0]/10 text-[#2878D0]',
  },
  {
    icon: BookX,
    title: 'Shortage of Books & Learning Materials',
    description:
      'Without age-appropriate storybooks, textbooks, or basic stationery, even the most eager young learners struggle to practice and progress.',
    accent: 'bg-[#FFC857]/25 text-[#142B4A]',
  },
  {
    icon: Wallet,
    title: 'Financial Barriers to Schooling',
    description:
      'Families facing daily economic pressures often have to prioritize immediate household needs over school supplies and educational continuity.',
    accent: 'bg-[#142B4A]/10 text-[#142B4A]',
  },
  {
    icon: Compass,
    title: 'Limited Educational Support & Guidance',
    description:
      'First-generation learners frequently lack mentors or after-school guidance to help them build confidence and stay inspired.',
    accent: 'bg-[#2878D0]/10 text-[#2878D0]',
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
            Why Education Matters
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
            Millions of Dreams. Not Enough Opportunities.
          </h2>
          <p className="text-[#202B3C]/75 text-lg mt-4 leading-relaxed">
            Every child carries potential, yet systemic gaps in resources and support hold too many
            back from experiencing the joy of learning.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group p-7 rounded-3xl bg-[#FFF9EF]/70 border border-[#142B4A]/8 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#142B4A] mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#202B3C]/75 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
