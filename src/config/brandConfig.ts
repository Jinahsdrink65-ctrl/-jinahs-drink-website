export type DrinkId = 'zobo' | 'pineapple' | 'watermelon';

export interface DrinkSizeOption {
  label: string;
  shortLabel: string;
  priceNaira: number;
}

export interface DrinkProduct {
  id: DrinkId;
  name: string;
  shortName: string;
  vibeTitle: string;
  vibeSubtitle: string;
  vibeDescription: string;
  vibePairing: string;
  description: string;
  image: string;
  imageAlt: string;
  sizeOptions: DrinkSizeOption[];
  accentColor: string;
  surfaceTint: string;
  borderTint: string;
  buttonBg: string;
  buttonHover: string;
  flavourNotes: string;
}

export const BRAND_CONFIG = {
  brandName: "Jinah's Drink",
  tagline: 'Drink. Refresh. Heal',
  logoImage: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_3.11.48_PM__1__48f7f1da.jpeg',
  // Official WhatsApp & Contact number (08144393854 -> 2348144393854 for wa.me)
  whatsappNumber: '2348144393854',
  displayPhone: '08144393854',
  instagramHandle: '@jinahs.drink',
  instagramUrl: 'https://instagram.com/jinahs.drink',
  locationPlaceholder: 'Lagos, Nigeria · Local Delivery Area (Placeholder)',
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const DRINKS: DrinkProduct[] = [
  {
    id: 'zobo',
    name: 'Zobo Drink',
    shortName: 'Zobo',
    vibeTitle: 'The Bold One',
    vibeSubtitle: 'Rich · Spiced · Unapologetically Vibrant',
    vibeDescription:
      'You bring vibrant energy wherever you go. Bold, expressive, and full of warmth—just like our signature ruby hibiscus infusion.',
    vibePairing: 'Best enjoyed ice-cold during lively hangouts and celebrations.',
    description:
      'Rich, refreshing and bursting with flavour. Enjoy the goodness of this classic hibiscus-based drink.',
    image: '/src/assets/images/zobo_studio_bottle_1796135171265.jpg',
    imageAlt: "Studio photograph of chilled Jinah's Drink Zobo bottle on travertine stone with hibiscus petals and mint",
    sizeOptions: [
      { label: '35cl Bottle', shortLabel: '35cl', priceNaira: 1200 },
      { label: '50cl Bottle', shortLabel: '50cl', priceNaira: 1500 },
    ],
    accentColor: '#C8102E',
    surfaceTint: 'bg-red-50/60',
    borderTint: 'border-red-100',
    buttonBg: 'bg-[#C8102E]',
    buttonHover: 'hover:bg-[#A60D26]',
    flavourNotes: 'Hibiscus · No Preservatives · Crisp Finish',
  },
  {
    id: 'pineapple',
    name: 'Fresh Pineapple Juice',
    shortName: 'Pineapple Juice',
    vibeTitle: 'The Sunny One',
    vibeSubtitle: 'Bright · Sweet · Tropical Sunshine',
    vibeDescription:
      'You are the mood-lifter in every room! Cheerful, optimistic, and always bringing golden energy to the table.',
    vibePairing: 'Your go-to companion for sunny mornings and midday office resets.',
    description:
      'Sweet, fruity and refreshing. A delicious way to enjoy the goodness of pineapple.',
    image: '/src/assets/images/pineapple_studio_exact_1796135535343.jpg',
    imageAlt: "Studio photograph of chilled Jinah's Drink Fresh Pineapple Juice bottle on travertine stone with pineapple slices",
    sizeOptions: [
      { label: '35cl Bottle', shortLabel: '35cl', priceNaira: 1800 },
      { label: '50cl Bottle', shortLabel: '50cl', priceNaira: 2000 },
    ],
    accentColor: '#CA8A04',
    surfaceTint: 'bg-amber-50/60',
    borderTint: 'border-amber-100',
    buttonBg: 'bg-amber-500',
    buttonHover: 'hover:bg-amber-600',
    flavourNotes: 'Fresh · Healthy · Tasty',
  },
  {
    id: 'watermelon',
    name: 'Fresh Watermelon Juice',
    shortName: 'Watermelon Juice',
    vibeTitle: 'The Cool One',
    vibeSubtitle: 'Light · Crisp · Effortlessly Chill',
    vibeDescription:
      'Easygoing, breezy, and effortlessly cool. You keep things light, hydrated, and refreshing no matter how warm the day gets.',
    vibePairing: 'Made for afternoon cooldowns, workouts, and relaxed weekends.',
    description:
      'Light, refreshing and delicious. Your favourite watermelon goodness in a bottle.',
    image: '/src/assets/images/watermelon_studio_exact_1796135537381.jpg',
    imageAlt: "Studio photograph of chilled Jinah's Drink Fresh Watermelon Juice bottle on travertine stone with watermelon wedges",
    sizeOptions: [
      { label: '35cl Bottle', shortLabel: '35cl', priceNaira: 1800 },
      { label: '50cl Bottle', shortLabel: '50cl', priceNaira: 2000 },
    ],
    accentColor: '#E11D48',
    surfaceTint: 'bg-rose-50/60',
    borderTint: 'border-rose-100',
    buttonBg: 'bg-rose-600',
    buttonHover: 'hover:bg-rose-700',
    flavourNotes: 'Sweet Melon · No Preservatives · Clean Finish',
  },
];

export const MEDIA_ASSETS = {
  introTray: {
    src: '/src/assets/images/intro_refreshing_tray_1796133061550.jpg',
    alt: "Chilled bottles of Jinah's Drink Zobo, Pineapple Juice, and Watermelon Juice resting in crushed ice with fresh fruit",
  },
  friendsHangout: {
    src: '/src/assets/images/moments_friends_african_1796135534665.jpg',
    alt: 'Young African friends laughing and clinking glasses of Zobo, Pineapple, and Watermelon drinks at a sunlit outdoor table',
  },
  everydayBreak: {
    src: '/src/assets/images/moments_office_african_1796135535980.jpg',
    alt: 'Young African professional pouring chilled Pineapple Juice and Zobo over ice at a modern sunlit office desk',
  },
};

export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderMessage(
  drinkName: string,
  sizeLabel?: string,
  priceNaira?: number
): string {
  if (sizeLabel && priceNaira) {
    return `Hello Jinah's Drink! I would like to order ${drinkName} (${sizeLabel} — ${formatNaira(
      priceNaira
    )}). Please share availability and delivery information.`;
  }
  if (sizeLabel) {
    return `Hello Jinah's Drink! I would like to order ${drinkName} (${sizeLabel}). Please share availability and delivery information.`;
  }
  return `Hello Jinah's Drink! I would like to order ${drinkName}. Please share the available sizes, prices and delivery information.`;
}

export function buildGeneralOrderMessage(): string {
  return "Hello Jinah's Drink! I would like to place an order. Please share your available drinks, bottle sizes, prices, and delivery information.";
}
