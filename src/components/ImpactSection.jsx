import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, BookOpen, HeartHandshake, Sparkles } from 'lucide-react';

function AnimatedCounter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const impactTargets = [
  {
    icon: Users,
    value: 1500,
    label: 'Children We Aim to Support',
    note: 'Illustrative Campaign Target',
  },
  {
    icon: BookOpen,
    value: 5000,
    label: 'Books We Aim to Distribute',
    note: 'Illustrative Campaign Target',
  },
  {
    icon: HeartHandshake,
    value: 250,
    label: 'Volunteers We Aim to Engage',
    note: 'Illustrative Campaign Target',
  },
  {
    icon: Sparkles,
    value: 150,
    label: 'Learning Opportunities We Aim to Create',
    note: 'Illustrative Campaign Target',
  },
];

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="py-20 lg:py-28 bg-gradient-to-br from-[#142B4A] via-[#19365D] to-[#142B4A] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-[#2878D0]/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFC857]">
            Our Impact Vision
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Campaign Targets We Are Working Toward
          </h2>
          <p className="text-white/75 text-base sm:text-lg mt-4 leading-relaxed">
            The figures below represent our illustrative campaign goals for KitaabSeKal—not
            achieved results—guiding our collective effort to expand educational access.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactTargets.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-3xl bg-white/8 backdrop-blur-sm border border-white/12 hover:bg-white/12 transition-colors text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFC857]/20 text-[#FFC857] flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-2">
                  <AnimatedCounter target={item.value} />
                </div>
                <p className="text-base font-semibold text-white/95 mb-2">{item.label}</p>
                <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-[#FFC857]">
                  {item.note}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
