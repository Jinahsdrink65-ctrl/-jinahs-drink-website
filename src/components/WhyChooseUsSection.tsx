import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Sparkles, ShieldCheck, Smile } from 'lucide-react';
import {
  HibiscusCharacter,
  PineappleCharacter,
  WatermelonCharacter,
} from './FruitCharacters';

const FEATURES = [
  {
    id: 'natural',
    number: '01',
    title: 'Natural Ingredients',
    description:
      'Crafted from real hibiscus petals, sun-ripened pineapples, and fresh juicy watermelons—never artificial shortcuts.',
    iconColor: 'text-emerald-700',
    Icon: Leaf,
    mascot: 'hibiscus',
  },
  {
    id: 'flavours',
    number: '02',
    title: 'Refreshing Flavours',
    description:
      'Vibrant, crisp, and balanced in every bottle so every sip feels bright, fruity, and deeply satisfying.',
    iconColor: 'text-amber-600',
    Icon: Sparkles,
    mascot: 'pineapple',
  },
  {
    id: 'quality',
    number: '03',
    title: 'Quality-Focused Preparation',
    description:
      'Prepared in clean, hygienic batches with strict attention to freshness, sealing, and great taste.',
    iconColor: 'text-[#C8102E]',
    Icon: ShieldCheck,
    mascot: 'watermelon',
  },
  {
    id: 'everyday',
    number: '04',
    title: 'Made for Everyday Enjoyment',
    description:
      'Whether it is a busy workday, a family meal, or a weekend hangout, there is always a bottle ready for you.',
    iconColor: 'text-neutral-900',
    Icon: Smile,
    mascot: 'pineapple',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-950 tracking-tight text-balance">
            Here&apos;s Why You&apos;ll Love Us!
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => {
            const IconComponent = feature.Icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-2xl bg-[#FAF7F2] border border-neutral-200 p-6 transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
                      <IconComponent className={`w-5 h-5 ${feature.iconColor}`} aria-hidden="true" />
                    </div>

                    <div className="transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                      {feature.mascot === 'hibiscus' && (
                        <HibiscusCharacter className="w-9 h-9" animateIdle={false} />
                      )}
                      {feature.mascot === 'pineapple' && (
                        <PineappleCharacter className="w-9 h-10" mood="happy" animateIdle={false} />
                      )}
                      {feature.mascot === 'watermelon' && (
                        <WatermelonCharacter className="w-9 h-9" mood="cool" animateIdle={false} />
                      )}
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-neutral-400 tabular-nums mb-1.5">
                    {feature.number}.
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-neutral-950 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
