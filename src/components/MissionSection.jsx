import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, PencilRuler, GraduationCap, HandHeart, Target } from 'lucide-react';

const missionCards = [
  {
    icon: BookMarked,
    title: 'Distribute Educational Books',
    description:
      'Provide age-appropriate storybooks, foundational workbooks, and reading kits to spark curiosity.',
  },
  {
    icon: PencilRuler,
    title: 'Provide School Supplies',
    description:
      'Equip children with notebooks, pencils, geometry sets, and school bags so they are ready to learn.',
  },
  {
    icon: GraduationCap,
    title: 'Support Learning Opportunities',
    description:
      'Strengthen community-led Bachpanshala sessions with structured reading circles and mentorship.',
  },
  {
    icon: HandHeart,
    title: 'Encourage Community Participation',
    description:
      'Inspire students, educators, and citizens to volunteer, donate books, and champion equal education.',
  },
];

// Editable campaign goal targets (clearly marked as campaign goals, not achieved results)
const campaignGoalProgress = [
  { label: 'Books Collection Goal', target: 5000, unit: 'Books', percent: 68 },
  { label: 'Learning Kits Goal', target: 1200, unit: 'Kits', percent: 54 },
  { label: 'Community Sessions Goal', target: 150, unit: 'Sessions', percent: 72 },
];

export function MissionSection() {
  return (
    <section id="mission" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
            Our Mission &amp; Goals
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
            Our Mission: Make Learning Accessible to Everyone.
          </h2>
          <p className="text-[#202B3C]/75 text-lg mt-4 leading-relaxed">
            Through Bachpanshala and InAmigos Foundation, KitaabSeKal bridges the resource gap with
            four focused pillars of action.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {missionCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-3xl bg-[#FFF9EF]/60 border border-[#142B4A]/8 hover:border-[#2878D0]/30 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#142B4A] text-[#FFC857] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#142B4A] mb-2">{card.title}</h3>
                <p className="text-sm text-[#202B3C]/75 leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Progress Indicator for Campaign Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#142B4A] text-white p-8 sm:p-10 shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFC857]/20 text-[#FFC857] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold">2026 Campaign Goal Tracker</h3>
                <p className="text-xs text-white/70">
                  Illustrative campaign targets (goals we are working toward, not achieved results)
                </p>
              </div>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-[#FFC857] text-xs font-semibold w-fit">
              Campaign Goals
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {campaignGoalProgress.map((goal) => (
              <div key={goal.label} className="bg-white/8 rounded-2xl p-5 border border-white/10">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-white/90">{goal.label}</span>
                  <span className="text-sm font-bold text-[#FFC857]">
                    {goal.target.toLocaleString()} {goal.unit}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${goal.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[#FFC857] to-[#2878D0] rounded-full"
                  />
                </div>
                <p className="text-[11px] text-white/60 mt-2">
                  Target milestone • {goal.percent}% planned allocation
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
