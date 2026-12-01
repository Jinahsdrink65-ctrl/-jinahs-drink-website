import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { VibeSelectorSection } from './components/VibeSelectorSection';
import { MomentsSection } from './components/MomentsSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { ContactOrderSection } from './components/ContactOrderSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-neutral-900">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <IntroSection />
          <ProductsSection />
          <WhyChooseUsSection />
          <VibeSelectorSection />
          <MomentsSection />
          <CtaBannerSection />
          <ContactOrderSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
