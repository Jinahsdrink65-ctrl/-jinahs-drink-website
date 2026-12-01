import React from 'react';
import { motion } from 'motion/react';
import { MEDIA_ASSETS } from '../config/brandConfig';
import { ResilientImage } from './ResilientImage';
import { PineappleCharacter } from './FruitCharacters';

export const IntroSection: React.FC = () => {
  return (
    <section id="about-us" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo + Refined Character Callout */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <ResilientImage
                src={MEDIA_ASSETS.introTray.src}
                alt={MEDIA_ASSETS.introTray.alt}
                fallbackTitle="Jinah's Drink Collection"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Chic Editorial Character & Speech Note */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-4 flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3.5 shadow-md border border-neutral-200 max-w-sm"
            >
              <PineappleCharacter className="w-12 h-14 shrink-0" mood="waving" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8102E] mb-0.5">
                  Fresh Pick
                </p>
                <p className="font-display font-semibold text-sm text-neutral-900 leading-snug">
                  &ldquo;Hey! Your next favourite drink is right here!&rdquo;
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-3">
              Introducing Jinah&apos;s Drink
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-neutral-950 tracking-tight leading-[1.1] text-balance">
              Not Just Drinks. A Whole Refreshing Experience!
            </h2>
            <p className="mt-6 text-base sm:text-lg text-neutral-600 leading-relaxed">
              At Jinah&apos;s Drink, we believe every sip should be something to look forward to. We
              bring you refreshing natural beverages made for everyday enjoyment. Whether you love
              the rich taste of zobo or the fruity goodness of pineapple and watermelon, there&apos;s
              something refreshing waiting for you.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-neutral-200">
              <div>
                <p className="font-display font-bold text-2xl text-[#C8102E] tabular-nums">3</p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">Signature Flavours</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-emerald-700 tabular-nums">100%</p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">Natural Goodness</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-neutral-900">Chilled</p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">Ready to Enjoy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
