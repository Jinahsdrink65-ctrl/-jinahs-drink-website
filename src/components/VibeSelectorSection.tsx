import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import {
  DRINKS,
  DrinkId,
  buildProductOrderMessage,
  buildWhatsAppUrl,
} from '../config/brandConfig';
import {
  HibiscusCharacter,
  PineappleCharacter,
  WatermelonCharacter,
} from './FruitCharacters';
import { ResilientImage } from './ResilientImage';

export const VibeSelectorSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<DrinkId>('zobo');
  const activeDrink = DRINKS.find((d) => d.id === selectedId) ?? DRINKS[0];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] border-y border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-2">
            Interactive Flavour Match
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-950 tracking-tight text-balance">
            Which Jinah&apos;s Drink Matches Your Vibe?
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Select a drink personality to reveal your flavour match.
          </p>
        </motion.div>

        {/* Character Selector Tabs */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8"
          role="tablist"
          aria-label="Choose your Jinah's Drink character vibe"
        >
          {DRINKS.map((drink) => {
            const isSelected = drink.id === selectedId;
            return (
              <motion.button
                key={drink.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(drink.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] ${
                  isSelected
                    ? 'bg-neutral-950 text-white border-neutral-950 shadow-md'
                    : 'bg-white text-neutral-900 border-neutral-200 hover:border-neutral-300'
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#FAF7F2] flex items-center justify-center shrink-0">
                  {drink.id === 'zobo' && (
                    <HibiscusCharacter className="w-11 h-11" animateIdle={isSelected} />
                  )}
                  {drink.id === 'pineapple' && (
                    <PineappleCharacter
                      className="w-11 h-12"
                      mood={isSelected ? 'waving' : 'happy'}
                      animateIdle={isSelected}
                    />
                  )}
                  {drink.id === 'watermelon' && (
                    <WatermelonCharacter
                      className="w-11 h-11"
                      mood="cool"
                      animateIdle={isSelected}
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-display font-bold text-base sm:text-lg truncate">
                    {drink.shortName}
                  </p>
                  <p
                    className={`text-xs sm:text-sm font-medium truncate ${
                      isSelected ? 'text-amber-300' : 'text-[#C8102E]'
                    }`}
                  >
                    {drink.vibeTitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Vibe Result Card */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDrink.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5">
                  <div className="aspect-[3/4] max-w-[240px] mx-auto rounded-xl overflow-hidden bg-neutral-100 border border-neutral-100">
                    <ResilientImage
                      src={activeDrink.image}
                      alt={activeDrink.imageAlt}
                      fallbackTitle={activeDrink.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="md:col-span-7 text-center md:text-left">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                    {activeDrink.vibeSubtitle}
                  </p>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl text-neutral-950">
                    {activeDrink.shortName}: {activeDrink.vibeTitle}.
                  </h3>
                  <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
                    {activeDrink.vibeDescription}
                  </p>
                  <p className="mt-3 text-sm text-neutral-500 font-medium">
                    {activeDrink.vibePairing}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-4">
                    <motion.a
                      href={buildWhatsAppUrl(buildProductOrderMessage(activeDrink.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#A60D26] text-white font-semibold text-sm sm:text-base shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Order {activeDrink.shortName}</span>
                    </motion.a>

                    <a
                      href="#our-drinks"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-800 hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Compare bottle sizes</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
