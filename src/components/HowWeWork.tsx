import React from 'react';
import { MessageSquare, ClipboardCheck, Calculator, Hammer, HardHat } from 'lucide-react';
import { m } from 'motion/react';
import { Reveal, fadeUp, stagger, inView } from './motion';
import { WORK_STEPS, IMAGES } from '../data/content';
import { CONTACT } from '../data/contact';

export const HowWeWork: React.FC = () => {
  const getStepIcon = (icon: string) => {
    switch (icon) {
      case 'chat':
        return <MessageSquare className="w-5 h-5 text-white" />;
      case 'search':
        return <ClipboardCheck className="w-5 h-5 text-white" />;
      case 'sliders':
        return <Calculator className="w-5 h-5 text-white" />;
      case 'document':
        return <Hammer className="w-5 h-5 text-white" />;
      case 'handshake':
        return <HardHat className="w-5 h-5 text-white" />;
      default:
        return <MessageSquare className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="how-we-work" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      
      {/* Section Header */}
      <Reveal className="mb-12 max-w-2xl">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-1">
          Our Framework
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight">
          Our Process
        </h2>
        <p className="text-base sm:text-lg text-zinc-500 font-normal mt-3">
          We have made the process of working with us as straightforward and transparent as possible
        </p>
      </Reveal>

      {/* Main Content Grid: Image on Left, Steps List on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        
        {/* Left Column Image Container */}
        <Reveal className="lg:col-span-5 relative group">
          <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4.2] rounded-[28px] overflow-hidden bg-zinc-800 shadow-md">
            <img
              src="/about-banner.jpg"
              onError={(e) => {
                e.currentTarget.src = IMAGES.processBuilding;
              }}
              alt="JonesBuilt cost scheduling and site inspection reviews in Adelaide"
              className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-102 transition-transform duration-500"
            />
            
            {/* Floating Badge Pill */}
            <a
              href={CONTACT.phoneHref}
              className="absolute top-6 right-6 bg-zinc-900/90 hover:bg-zinc-800 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full backdrop-blur-md shadow-md transition-all cursor-pointer hover:scale-105 active:scale-98"
            >
              Call for a Free Estimate
            </a>
          </div>
        </Reveal>

        {/* Right Column Step-by-Step List */}
        <m.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.1)} className="lg:col-span-7 divide-y divide-zinc-200">
          {WORK_STEPS.map((step, idx) => (
            <m.div variants={fadeUp}
              key={step.id}
              className="py-6 first:pt-0 last:pb-0 flex items-start gap-5 sm:gap-6 group hover:bg-zinc-100/50 p-3 rounded-xl transition-colors"
            >
              {/* Circular Black Icon Container */}
              <div className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black flex items-center justify-center group-hover:bg-zinc-800 transition-colors shadow-xs">
                {getStepIcon(step.icon)}
              </div>

              {/* Step Text */}
              <div className="space-y-1 pt-1">
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Stage {idx + 1}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 group-hover:text-black transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>

      </div>

    </section>
  );
};
