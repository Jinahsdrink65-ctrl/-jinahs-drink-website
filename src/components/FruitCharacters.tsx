import React from 'react';
import { motion } from 'motion/react';

interface CharacterProps {
  className?: string;
  mood?: 'happy' | 'waving' | 'cool';
  animateIdle?: boolean;
}

/**
 * Modern editorial risograph-style illustrated fruit & botanical characters.
 * Refined silhouettes and expressive faces without cartoon stick limbs.
 */
export const PineappleCharacter: React.FC<CharacterProps> = ({
  className = 'w-20 h-24',
  mood = 'waving',
  animateIdle = true,
}) => {
  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={
        animateIdle
          ? {
              y: [0, -5, 0],
              rotate: [-1, 1, -1],
            }
          : undefined
      }
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg viewBox="0 0 120 140" fill="none" className="w-full h-full">
        {/* Stylized Botanical Crown */}
        <path
          d="M60 8C54 20 51 32 54 42C57 37 60 34 60 34C60 34 63 37 66 42C69 32 66 20 60 8Z"
          fill="#15803D"
        />
        <path
          d="M40 18C43 28 48 36 55 41C53 33 48 24 40 18Z"
          fill="#166534"
        />
        <path
          d="M80 18C77 28 72 36 65 41C67 33 72 24 80 18Z"
          fill="#166534"
        />
        <path
          d="M31 30C38 35 46 39 52 43C48 36 40 31 31 30Z"
          fill="#22C55E"
        />
        <path
          d="M89 30C82 35 74 39 68 43C72 36 80 31 89 30Z"
          fill="#22C55E"
        />

        {/* Subtle Botanical Leaf Wave Gesture */}
        {mood === 'waving' && (
          <motion.path
            d="M27 72C20 68 18 59 23 55"
            stroke="#15803D"
            strokeWidth="3.2"
            strokeLinecap="round"
            animate={{ rotate: [0, -10, 4, -10, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '27px', originY: '72px' }}
          />
        )}

        {/* Sculpted Golden Pineapple Body */}
        <rect x="28" y="40" width="64" height="84" rx="32" fill="#F59E0B" />
        <rect x="32" y="44" width="56" height="76" rx="28" fill="#FBBF24" />

        {/* Clean Geometric Diamond Hatching */}
        <path
          d="M44 54L50 60M76 54L70 60M44 102L50 108M76 102L70 108"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Minimalist Expressive Eyes */}
        <circle cx="49" cy="74" r="3.4" fill="#141414" />
        <path
          d="M67 74C69 70.5 74 70.5 76 74"
          stroke="#141414"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Poised Confident Smile */}
        <path
          d="M50 86C54 91.5 66 91.5 70 86"
          stroke="#141414"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
};

export const WatermelonCharacter: React.FC<CharacterProps> = ({
  className = 'w-20 h-20',
  mood = 'cool',
  animateIdle = true,
}) => {
  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={
        animateIdle
          ? {
              y: [0, -5, 0],
              rotate: [1, -1, 1],
            }
          : undefined
      }
      transition={{
        duration: 4.4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.3,
      }}
    >
      <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
        {/* Deep Botanical Green Rind */}
        <path
          d="M16 68C16 92.3 35.7 108 60 108C84.3 108 104 92.3 104 68L60 20L16 68Z"
          fill="#166534"
        />
        {/* Crisp Ivory Inner Rind */}
        <path
          d="M22 66C22 86.5 39 100 60 100C81 100 98 86.5 98 66L60 25L22 66Z"
          fill="#FAF7F2"
        />
        {/* Rich Coral-Crimson Flesh */}
        <path
          d="M27 64C27 81.5 41.8 94 60 94C78.2 94 93 81.5 93 64L60 30L27 64Z"
          fill="#E11D48"
        />

        {/* Minimalist Seeds */}
        <ellipse cx="42" cy="54" rx="1.7" ry="2.8" transform="rotate(-15 42 54)" fill="#141414" />
        <ellipse cx="78" cy="54" rx="1.7" ry="2.8" transform="rotate(15 78 54)" fill="#141414" />
        <ellipse cx="60" cy="42" rx="1.7" ry="2.8" fill="#141414" />

        {/* Cool Modern Shades / Expressive Look */}
        {mood === 'cool' ? (
          <>
            <rect x="38" y="61" width="18" height="10" rx="3" fill="#141414" />
            <rect x="64" y="61" width="18" height="10" rx="3" fill="#141414" />
            <path d="M56 65H64" stroke="#141414" strokeWidth="2.4" />
            <path d="M41 64L45 64" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M67 64L71 64" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </>
        ) : (
          <>
            <circle cx="48" cy="66" r="3.2" fill="#141414" />
            <circle cx="72" cy="66" r="3.2" fill="#141414" />
          </>
        )}

        {/* Effortless Smirk */}
        <path
          d="M52 79C55.5 83.5 64.5 83.5 68 79"
          stroke="#141414"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
};

export const HibiscusCharacter: React.FC<CharacterProps> = ({
  className = 'w-20 h-20',
  animateIdle = true,
}) => {
  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={
        animateIdle
          ? {
              y: [0, -4, 0],
              rotate: [-1.5, 1.5, -1.5],
            }
          : undefined
      }
      transition={{
        duration: 3.8,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.15,
      }}
    >
      <svg viewBox="0 0 120 124" fill="none" className="w-full h-full">
        {/* Crisp Botanical Stem & Leaves */}
        <path d="M60 86V114" stroke="#166534" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 105C49 103 44 97 44 92C52 92 58 97 60 105Z" fill="#15803D" />
        <path d="M60 105C71 103 76 97 76 92C68 92 62 97 60 105Z" fill="#166534" />

        {/* Rich Deep Crimson Hibiscus Petals */}
        <circle cx="60" cy="30" r="21" fill="#C8102E" />
        <circle cx="34" cy="48" r="21" fill="#D91E2A" />
        <circle cx="86" cy="48" r="21" fill="#D91E2A" />
        <circle cx="44" cy="76" r="21" fill="#9F1239" />
        <circle cx="76" cy="76" r="21" fill="#9F1239" />

        {/* Warm Linen Center */}
        <circle cx="60" cy="56" r="21" fill="#FAF7F2" />

        {/* Subtle Botanical Stamen Accents */}
        <circle cx="53" cy="39" r="2.4" fill="#F59E0B" />
        <circle cx="60" cy="36" r="2.8" fill="#D97706" />
        <circle cx="67" cy="39" r="2.4" fill="#F59E0B" />

        {/* Expressive Minimalist Eyes & Smile */}
        <circle cx="52" cy="53" r="3" fill="#141414" />
        <circle cx="68" cy="53" r="3" fill="#141414" />
        <path
          d="M52 62C55 66.5 65 66.5 68 62"
          stroke="#141414"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
};

export const FloatingFruitDecorations: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle botanical leaf accent top-left */}
      <motion.svg
        viewBox="0 0 48 48"
        className="hidden sm:block absolute top-14 left-[5%] w-8 h-8 opacity-35"
        animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M8 38C8 18 22 8 40 8C40 26 28 40 8 38Z" fill="#166534" />
      </motion.svg>

      {/* Subtle citrus ring accent top-right */}
      <motion.svg
        viewBox="0 0 56 56"
        className="hidden sm:block absolute top-24 right-[6%] w-10 h-10 opacity-30"
        animate={{ y: [0, 9, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <circle cx="28" cy="28" r="22" stroke="#D97706" strokeWidth="2.5" />
        <path d="M28 10V46M10 28H46" stroke="#D97706" strokeWidth="1.5" />
      </motion.svg>
    </div>
  );
};
