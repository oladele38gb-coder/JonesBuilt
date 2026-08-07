import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { ServiceCatalog } from './components/ServiceCatalog';
import { HowWeWork } from './components/HowWeWork';
import { Reviews } from './components/Reviews';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'fix' | 'pergolas' | 'cladding' | 'decks' | 'maintenance' | null>(null);

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-zinc-900 font-sans selection:bg-zinc-800 selection:text-white antialiased">
      
      {/* Sticky Header Navbar */}
      <Header
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="space-y-4 sm:space-y-8 pb-12">
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => setConsultationOpen(true)}
        />

        {/* About Us Section with Stats & Partners */}
        <AboutUs />

        {/* Services Catalog Cards Section */}
        <ServiceCatalog
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* How We Work Steps & Architectural Image Section */}
        <HowWeWork
          onOpenConsultation={() => setConsultationOpen(true)}
        />

        {/* Client Reviews Section */}
        <Reviews />

        {/* Contacts & Enquiry Form Section */}
        <Contacts />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Consultation Popup Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      {/* Service Category Detail Modal */}
      <ServiceDetailModal
        selectedCategory={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onOpenConsultation={() => {
          setSelectedCategory(null);
          setConsultationOpen(true);
        }}
      />
    </div>
  );
}
