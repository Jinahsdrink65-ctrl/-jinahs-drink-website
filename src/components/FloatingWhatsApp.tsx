import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralOrderMessage, buildWhatsAppUrl } from '../config/brandConfig';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <motion.a
      href={buildWhatsAppUrl(buildGeneralOrderMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat and order on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg shadow-emerald-950/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Order on WhatsApp</span>
    </motion.a>
  );
};
