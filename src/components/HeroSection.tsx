import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  DRINKS,
  buildGeneralOrderMessage,
  buildProductOrderMessage,
  buildWhatsAppUrl,
} from '../config/brandConfig';
import { ResilientImage } from './ResilientImage';
import {
  FloatingFruitDecorations,
  HibiscusCharacter,
  PineappleCharacter,
  WatermelonCharacter,
} from './FruitCharacters';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bottleParallax = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const zobo = DRINKS[0];
  const pineapple = DRINKS[1];
  const watermelon = DRINKS[2];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF7F2] pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-neutral-200/70"
    >
      <FloatingFruitDecorations />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#C8102E] mb-4">
              Jinah&apos;s Drink · Natural Fruit Beverages
            </p>

            <h1 className="font-display font-extrabold text-neutral-950 tracking-tight leading-[1.03] text-balance text-[clamp(2.5rem,5vw,4.5rem)]">
              Goodness in{' '}
              <span className="text-[#C8102E]">Every Sip!</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Fresh, fruity and naturally refreshing. Discover your new favourite drinks with
              Jinah&apos;s Drink.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <motion.a
                href={buildWhatsAppUrl(buildGeneralOrderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#A60D26] text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Order Now</span>
              </motion.a>

              <motion.a
                href="#our-drinks"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-neutral-900 font-semibold text-base border border-neutral-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
              >
                <span>Explore Our Drinks</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Clean Unboxed Flavour Lineup */}
            <div className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-neutral-600 font-medium">
              <span>Zobo Drink</span>
              <span className="text-neutral-300" aria-hidden="true">·</span>
              <span>Fresh Pineapple Juice</span>
              <span className="text-neutral-300" aria-hidden="true">·</span>
              <span>Fresh Watermelon Juice</span>
            </div>
          </motion.div>

          {/* Right Visual Trio: Architectural 3-Bottle Showcase */}
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ y: bottleParallax }}
              className="relative mx-auto max-w-xl"
            >
              {/* Crisp 3-Bottle Gallery Row */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 items-end pt-6 pb-4">
                {/* Pineapple Bottle (Left) */}
                <motion.a
                  href={buildWhatsAppUrl(buildProductOrderMessage(pineapple.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  whileHover={{ y: -6 }}
                  className="group relative block rounded-2xl bg-white p-2 shadow-sm border border-neutral-200 overflow-hidden transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                  aria-label={`Order ${pineapple.name} on WhatsApp`}
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                    <ResilientImage
                      src={pineapple.image}
                      alt={pineapple.imageAlt}
                      fallbackTitle={pineapple.shortName}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-1">
                    <p className="font-display font-semibold text-xs sm:text-sm text-neutral-900 truncate">
                      Pineapple
                    </p>
                    <PineappleCharacter className="w-5 h-6 shrink-0" mood="happy" animateIdle={false} />
                  </div>
                </motion.a>

                {/* Zobo Bottle (Center Focal Anchor) */}
                <motion.a
                  href={buildWhatsAppUrl(buildProductOrderMessage(zobo.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.04 }}
                  whileHover={{ y: -8 }}
                  className="group relative block -translate-y-4 sm:-translate-y-6 rounded-2xl bg-white p-2.5 shadow-md border border-red-200 overflow-hidden transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                  aria-label={`Order ${zobo.name} on WhatsApp`}
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                    <ResilientImage
                      src={zobo.image}
                      alt={zobo.imageAlt}
                      fallbackTitle={zobo.shortName}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-1">
                    <p className="font-display font-bold text-xs sm:text-sm text-[#C8102E] truncate">
                      Zobo Drink
                    </p>
                    <HibiscusCharacter className="w-5 h-5 shrink-0" animateIdle={false} />
                  </div>
                </motion.a>

                {/* Watermelon Bottle (Right) */}
                <motion.a
                  href={buildWhatsAppUrl(buildProductOrderMessage(watermelon.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  whileHover={{ y: -6 }}
                  className="group relative block rounded-2xl bg-white p-2 shadow-sm border border-neutral-200 overflow-hidden transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                  aria-label={`Order ${watermelon.name} on WhatsApp`}
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                    <ResilientImage
                      src={watermelon.image}
                      alt={watermelon.imageAlt}
                      fallbackTitle={watermelon.shortName}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-1">
                    <p className="font-display font-semibold text-xs sm:text-sm text-neutral-900 truncate">
                      Watermelon
                    </p>
                    <WatermelonCharacter className="w-5 h-5 shrink-0" mood="cool" animateIdle={false} />
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
