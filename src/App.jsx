import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { StorySection } from './components/StorySection';
import { MissionSection } from './components/MissionSection';
import { ImpactSection } from './components/ImpactSection';
import { GallerySection } from './components/GallerySection';
import { HowYouCanHelp } from './components/HowYouCanHelp';
import { VolunteerForm } from './components/VolunteerForm';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFC857] via-[#2878D0] to-[#142B4A] origin-left z-[60]"
        aria-hidden="true"
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <StorySection />
        <MissionSection />
        <ImpactSection />
        <GallerySection />
        <HowYouCanHelp />
        <VolunteerForm />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
