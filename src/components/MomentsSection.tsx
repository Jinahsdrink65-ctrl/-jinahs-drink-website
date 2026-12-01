import React from 'react';
import { motion } from 'motion/react';
import { Sun, Briefcase, Users, Home, PartyPopper } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/brandConfig';
import { ResilientImage } from './ResilientImage';
import {
  HibiscusCharacter,
  PineappleCharacter,
  WatermelonCharacter,
} from './FruitCharacters';

export const MomentsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-2">
            Perfect For Every Moment
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-950 tracking-tight text-balance">
            There&apos;s Always a Reason to Refresh!
          </h2>
        </motion.div>

        {/* Editorial Lifestyle Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Hangouts with Friends */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 group relative rounded-2xl overflow-hidden bg-neutral-900 min-h-[320px] sm:min-h-[380px]"
          >
            <ResilientImage
              src={MEDIA_ASSETS.friendsHangout.src}
              alt={MEDIA_ASSETS.friendsHangout.alt}
              fallbackTitle="Hangouts with Friends"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Social Moments</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Hangouts with Friends
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/90 max-w-md">
                Pass around chilled bottles of Zobo, Pineapple, and Watermelon and turn every
                catch-up into a celebration.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Office Breaks */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5 group relative rounded-2xl overflow-hidden bg-neutral-900 min-h-[320px] sm:min-h-[380px]"
          >
            <ResilientImage
              src={MEDIA_ASSETS.everydayBreak.src}
              alt={MEDIA_ASSETS.everydayBreak.alt}
              fallbackTitle="Office Breaks"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
              <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Workday Reset</span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Office Breaks
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/90">
                Swap afternoon fatigue for crisp, fruity refreshment right at your desk.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Everyday Refreshment */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200 p-6 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
                <Sun className="w-5 h-5 text-amber-600" aria-hidden="true" />
              </div>
              <PineappleCharacter className="w-10 h-11" mood="happy" animateIdle={false} />
            </div>
            <div className="mt-6">
              <h3 className="font-display font-bold text-xl text-neutral-950">
                Everyday Refreshment
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Keep your fridge stocked with natural fruit goodness for sunny afternoons and daily
                hydration.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Family Gatherings */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200 p-6 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
                <Home className="w-5 h-5 text-emerald-700" aria-hidden="true" />
              </div>
              <WatermelonCharacter className="w-10 h-10" mood="cool" animateIdle={false} />
            </div>
            <div className="mt-6">
              <h3 className="font-display font-bold text-xl text-neutral-950">
                Family Gatherings
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Wholesome, crowd-pleasing flavours that everyone around the dinner table can enjoy
                together.
              </p>
            </div>
          </motion.div>

          {/* Card 5: Parties and Celebrations */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ y: -3 }}
            className="md:col-span-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200 p-6 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
                <PartyPopper className="w-5 h-5 text-[#C8102E]" aria-hidden="true" />
              </div>
              <HibiscusCharacter className="w-10 h-10" animateIdle={false} />
            </div>
            <div className="mt-6">
              <h3 className="font-display font-bold text-xl text-neutral-950">
                Parties &amp; Celebrations
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Vibrant bottles and bulk packs ready to keep guests refreshed at birthdays, picnics,
                and events.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
