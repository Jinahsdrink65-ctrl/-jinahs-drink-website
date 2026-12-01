import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BRAND_CONFIG,
  DRINKS,
  buildGeneralOrderMessage,
  buildProductOrderMessage,
  buildWhatsAppUrl,
} from '../config/brandConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-300 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Jinah's Drink Home">
              <BrandLogo inverted size="md" />
            </a>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed max-w-sm">
              Fresh, fruity, and naturally refreshing beverages crafted for everyday enjoyment—from
              classic hibiscus Zobo to crisp Pineapple and Watermelon juices.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about-us" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#our-drinks" className="hover:text-white transition-colors">
                  Our Drinks
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="md:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Our Drinks</h3>
            <ul className="space-y-2.5 text-sm">
              {DRINKS.map((drink) => (
                <li key={drink.id}>
                  <a
                    href={buildWhatsAppUrl(buildProductOrderMessage(drink.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {drink.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white mb-4">Order &amp; Connect</h3>
            <div className="space-y-3 text-sm">
              <a
                href={buildWhatsAppUrl(buildGeneralOrderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>WhatsApp Order Desk</span>
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={`tel:${BRAND_CONFIG.displayPhone}`}
                className="inline-block text-sm font-semibold text-white hover:text-amber-300 transition-colors pt-1 tabular-nums"
              >
                {BRAND_CONFIG.displayPhone}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} Jinah&apos;s Drink. All rights reserved.</p>
          <p>Drink · Refresh · Heal</p>
        </div>
      </div>
    </footer>
  );
};
