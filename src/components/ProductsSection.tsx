import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import {
  DRINKS,
  DrinkId,
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatNaira,
} from '../config/brandConfig';
import { ResilientImage } from './ResilientImage';
import {
  HibiscusCharacter,
  PineappleCharacter,
  WatermelonCharacter,
} from './FruitCharacters';

const CharacterIcon: React.FC<{ id: DrinkId }> = ({ id }) => {
  if (id === 'zobo') return <HibiscusCharacter className="w-8 h-8" animateIdle={false} />;
  if (id === 'pineapple') return <PineappleCharacter className="w-8 h-9" mood="happy" animateIdle={false} />;
  return <WatermelonCharacter className="w-8 h-8" mood="cool" animateIdle={false} />;
};

export const ProductsSection: React.FC = () => {
  const [selectedSizes, setSelectedSizes] = useState<Record<DrinkId, string>>({
    zobo: DRINKS[0].sizeOptions[1].label,
    pineapple: DRINKS[1].sizeOptions[1].label,
    watermelon: DRINKS[2].sizeOptions[1].label,
  });

  const handleSizeSelect = (drinkId: DrinkId, sizeLabel: string) => {
    setSelectedSizes((prev) => ({ ...prev, [drinkId]: sizeLabel }));
  };

  return (
    <section id="our-drinks" className="py-16 sm:py-24 bg-[#FAF7F2] border-y border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-2">
            Explore Our Drinks
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-950 tracking-tight text-balance">
            Meet Your New Favourite!
          </h2>
          <p className="mt-4 text-base text-neutral-600">
            Select 35cl or 50cl to view pricing and order chilled bottles directly via WhatsApp.
          </p>
        </motion.div>

        {/* 3-Column Uniform Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {DRINKS.map((drink, index) => {
            const activeSizeLabel = selectedSizes[drink.id];
            const activeOption =
              drink.sizeOptions.find((opt) => opt.label === activeSizeLabel) ??
              drink.sizeOptions[1];
            const orderUrl = buildWhatsAppUrl(
              buildProductOrderMessage(drink.name, activeOption.label, activeOption.priceNaira)
            );

            return (
              <motion.article
                key={drink.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-shadow duration-200 hover:shadow-lg"
              >
                {/* Studio Product Photography */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100 mb-5">
                  <ResilientImage
                    src={drink.image}
                    alt={drink.imageAlt}
                    fallbackTitle={drink.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Metadata */}
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs font-medium text-neutral-500">
                      {drink.flavourNotes}
                    </p>
                    <div className="shrink-0" aria-hidden="true">
                      <CharacterIcon id={drink.id} />
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-neutral-950">
                      {drink.name}
                    </h3>
                    <span className="font-display font-bold text-lg sm:text-xl text-[#C8102E] tabular-nums shrink-0">
                      {formatNaira(activeOption.priceNaira)}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed flex-1">
                    {drink.description}
                  </p>

                  {/* Interactive Bottle Size Selector */}
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                      <span className="font-medium text-neutral-700">Select Bottle Size</span>
                      <span className="tabular-nums font-semibold text-neutral-900">
                        {activeOption.shortLabel} · {formatNaira(activeOption.priceNaira)}
                      </span>
                    </div>

                    <div
                      className="grid grid-cols-2 gap-1.5 bg-neutral-100 p-1 rounded-xl"
                      role="group"
                      aria-label={`Select bottle size for ${drink.name}`}
                    >
                      {drink.sizeOptions.map((opt) => {
                        const isSelected = activeOption.label === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => handleSizeSelect(drink.id, opt.label)}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900 ${
                              isSelected
                                ? 'bg-neutral-950 text-white shadow-sm'
                                : 'text-neutral-600 hover:text-neutral-950 hover:bg-white/60'
                            }`}
                          >
                            {opt.shortLabel} — {formatNaira(opt.priceNaira)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Order CTA */}
                  <motion.a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.98 }}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#A60D26] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order This Drink</span>
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
