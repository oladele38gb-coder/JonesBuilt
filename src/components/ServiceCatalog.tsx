import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { m } from 'motion/react';
import { Reveal, fadeUp, stagger, inView } from './motion';
import { SERVICES } from '../data/content';

interface ServiceCatalogProps {
  onSelectCategory: (category: 'fix' | 'pergolas' | 'cladding' | 'decks' | 'maintenance') => void;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({ onSelectCategory }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      
      {/* Section Header */}
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight">
            Our Construction Services
          </h2>
          <p className="text-base text-zinc-500 font-normal mt-2">
            Professional structural building and finish carpentry solutions based in Adelaide
          </p>
        </div>

        {/* Carousel Buttons */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => handleScroll('left')}
            className="w-11 h-11 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-700 hover:bg-zinc-200/60 active:scale-95 transition-all cursor-pointer"
            aria-label="Previous services"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="w-11 h-11 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 active:scale-95 transition-all cursor-pointer shadow-sm"
            aria-label="Next services"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </Reveal>

      {/* Services Grid / Scrollable on mobile */}
      <m.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.1)}
        ref={scrollContainerRef}
        className="flex lg:grid lg:grid-cols-3 gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4 lg:pb-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {SERVICES.map((service) => (
          <m.div variants={fadeUp}
            key={service.id}
            onClick={() => onSelectCategory(service.category)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCategory(service.category);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View details: ${service.title}`}
            className="flex-shrink-0 w-[280px] sm:w-[340px] lg:w-auto snap-start group cursor-pointer bg-white border border-zinc-200/80 rounded-[28px] overflow-hidden p-3 shadow-xs hover:shadow-lg transition-shadow duration-300"
          >
            {/* Card Image Container */}
            <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden bg-zinc-100 mb-4">
              <img
                src={`/${service.category}.jpg`}
                onError={(e) => {
                  e.currentTarget.src = service.image;
                }}
                alt={service.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Floating Action Badge */}
              <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm text-zinc-900 flex items-center justify-center shadow-md transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            {/* Card Titles */}
            <div className="space-y-2 p-2">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 group-hover:text-black transition-colors leading-tight">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 font-normal line-clamp-2">
                {service.description}
              </p>
              
              {/* Features Tags preview */}
              <div className="flex flex-wrap gap-1 pt-2">
                {service.features.slice(0, 2).map((feat, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-medium bg-zinc-100 text-zinc-600 px-2.5 py-0.5 rounded-full"
                  >
                    {feat}
                  </span>
                ))}
                {service.features.length > 2 && (
                  <span className="text-[10px] font-medium bg-zinc-50 text-zinc-400 px-2 py-0.5 rounded-full">
                    +{service.features.length - 2} more
                  </span>
                )}
              </div>
            </div>
          </m.div>
        ))}
      </m.div>

    </section>
  );
};
