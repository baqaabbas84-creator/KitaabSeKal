import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, BookOpen } from 'lucide-react';
import heroImg from '../assets/hero-children.jpg';
import volunteerImg from '../assets/gallery-volunteer.jpg';
import distributionImg from '../assets/gallery-distribution.jpg';
import communityImg from '../assets/gallery-community.jpg';

const galleryItems = [
  {
    src: heroImg,
    alt: 'Children reading books together in a sunlit classroom',
    tag: 'Reading Circles',
    title: 'Shared Curiosity Through Reading Circles',
    caption: 'Shared curiosity as children explore illustrated storybooks together.',
    details:
      'Reading Circles bring small groups of children together in a safe, welcoming space where they read aloud, ask questions, and discover the joy of storytelling. By pairing age-appropriate illustrated books with peer discussion, children build vocabulary, comprehension, and a lifelong habit of reading.',
    highlights: [
      'Builds foundational reading fluency and confidence',
      'Encourages peer-to-peer learning and curiosity',
      'Uses bilingual and illustrated storybooks for easy engagement',
    ],
  },
  {
    src: volunteerImg,
    alt: 'Volunteer teaching children in a Bachpanshala community learning center',
    tag: 'Volunteer Mentorship',
    title: 'Guided Learning with Volunteer Mentors',
    caption: 'Dedicated volunteers guiding young learners through foundational literacy.',
    details:
      'Our volunteer mentors spend dedicated hours with first-generation learners—helping them bridge gaps in reading, writing, and basic numeracy. Beyond academics, mentors provide encouragement, patience, and role-model support that helps children believe in their own potential.',
    highlights: [
      'Personalized attention in small community groups',
      'Focus on foundational literacy, numeracy, and curiosity',
      'Safe, encouraging environment that nurtures self-belief',
    ],
  },
  {
    src: distributionImg,
    alt: 'Distribution of colorful storybooks, notebooks, and pencils to schoolchildren',
    tag: 'Book Distribution',
    title: 'Equipping Every Bag with Learning Essentials',
    caption: 'Equipping students with notebooks, pencils, and fresh learning kits.',
    details:
      'A single notebook and a set of pencils can remove an immediate barrier to classroom participation. Through KitaabSeKal book drives, we aim to assemble and distribute thoughtfully curated learning kits containing storybooks, practice notebooks, and essential stationery.',
    highlights: [
      'Curated kits with storybooks, notebooks, and stationery',
      'Reduces financial pressure on underserved families',
      'Ensures children have their own materials to practice at home',
    ],
  },
  {
    src: communityImg,
    alt: 'Group learning session outdoors under a shady tree',
    tag: 'Community Learning',
    title: 'Joyful Afternoon Classrooms in the Community',
    caption: 'Interactive group sessions that make every afternoon a joyful classroom.',
    details:
      'Learning does not have to be confined to four walls. Inspired by Bachpanshala, our community learning sessions turn neighborhood spaces into vibrant, interactive classrooms filled with storytelling, group activities, and collaborative exercises.',
    highlights: [
      'Accessible neighborhood spaces close to where children live',
      'Interactive activities blending play, art, and literacy',
      'Strengthens community participation in children’s education',
    ],
  },
];

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section className="py-20 lg:py-28 bg-[#FFF9EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2878D0]">
            Moments of Learning
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142B4A] mt-3">
            Inside the KitaabSeKal Vision
          </h2>
          <p className="text-[#202B3C]/75 text-lg mt-4 leading-relaxed">
            Illustrative scenes of joyful classrooms, volunteer mentorship, and community book
            drives that inspire our mission. Click any card to read more.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.figure
              key={item.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelectedItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
              className="group rounded-3xl overflow-hidden bg-white border border-[#142B4A]/8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#142B4A]/85 backdrop-blur-xs text-white text-[11px] font-semibold">
                  {item.tag}
                </span>
              </div>
              <figcaption className="p-5 flex-1 flex flex-col justify-between gap-3">
                <p className="text-sm text-[#202B3C]/80 leading-relaxed">{item.caption}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2878D0] group-hover:translate-x-1 transition-transform">
                  Read more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#142B4A]/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#142B4A]/10 max-h-[90vh] flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full shrink-0">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#142B4A]/90 text-white text-xs font-semibold">
                  {selectedItem.tag}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#142B4A] flex items-center justify-center hover:bg-white transition-colors shadow-md cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <h3 id="gallery-modal-title" className="text-2xl font-bold text-[#142B4A]">
                  {selectedItem.title}
                </h3>
                <p className="text-sm sm:text-base text-[#202B3C]/80 leading-relaxed">
                  {selectedItem.details}
                </p>

                <div className="bg-[#FFF9EF] rounded-2xl p-4 border border-[#142B4A]/8">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2878D0] mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Key Highlights
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#202B3C]/80">
                    {selectedItem.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFC857] mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#202B3C]/75 hover:bg-[#142B4A]/5 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href="#help"
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#142B4A] text-white text-sm font-semibold hover:bg-[#2878D0] transition-colors"
                  >
                    Support This Initiative
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
