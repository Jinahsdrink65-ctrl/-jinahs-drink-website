import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralOrderMessage, buildWhatsAppUrl } from '../config/brandConfig';

export const CtaBannerSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-[#C8102E] px-6 py-14 sm:px-12 sm:py-20 text-center text-white"
        >
          {/* Clean Botanical Background Accent Rings */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full border border-white/15"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-amber-200 mb-3">
              Ready to Refresh?
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.08] text-balance">
              Your Next Refreshing Sip Is Just a Click Away!
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/90">
              Don&apos;t just look at the goodness. Get yours today!
            </p>

            <div className="mt-8">
              <motion.a
                href={buildWhatsAppUrl(buildGeneralOrderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#C8102E] font-bold text-base shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Place Your Order</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
