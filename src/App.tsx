import React, { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { ServiceCatalog } from './components/ServiceCatalog';
import { HowWeWork } from './components/HowWeWork';
import { Reviews } from './components/Reviews';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServiceItem } from './types';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceItem['category'] | null>(null);
  const closeServiceModal = useCallback(() => setSelectedCategory(null), []);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#f5f5f7] text-zinc-900 font-sans selection:bg-zinc-800 selection:text-white antialiased">

      {/* Sticky Header Navbar */}
      <Header />

      {/* Main Content Sections */}
      <main className="space-y-4 sm:space-y-8 pb-12">
        <Hero />
        <AboutUs />
        <ServiceCatalog onSelectCategory={(cat) => setSelectedCategory(cat)} />
        <HowWeWork />
        <Reviews />
        <Contacts />
      </main>

      <Footer />

      {/* Service detail popup. Only mounted while a service is selected, and keyed
          by that service, so it always opens on the card that was clicked. */}
      <AnimatePresence>
        {selectedCategory && (
          <ServiceDetailModal
            key={selectedCategory}
            selectedCategory={selectedCategory}
            onClose={closeServiceModal}
          />
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
    </LazyMotion>
  );
}
