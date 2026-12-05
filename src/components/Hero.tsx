import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT, mailHref } from '../data/contact';
import { m } from 'motion/react';
import { fadeUp, stagger } from './motion';
import { IMAGES } from '../data/content';

export const Hero: React.FC = () => {
  return (
    <section className="pt-4 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative bg-[#2e3134] rounded-[28px] sm:rounded-[36px] overflow-hidden text-white min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex flex-col justify-between shadow-xl">
        
        {/* Background Video/Image Container with Overlay Gradient */}
        <m.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center filter contrast-110 brightness-95"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            <img
              src={IMAGES.heroBuilding}
              alt="JonesBuilt Active Construction Site in Adelaide"
              className="w-full h-full object-cover object-center"
            />
          </video>
          {/* Dark contrast overlay gradient covering the left side */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#242628] via-[#2a2d30]/95 to-transparent w-full md:w-3/4 lg:w-2/3 pointer-events-none" />
          <div className="absolute inset-0 bg-black/25 md:bg-transparent pointer-events-none" />
        </m.div>

        {/* Hero Content */}
        <m.div
          className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl flex flex-col justify-between h-full my-auto"
          initial="hidden"
          animate="show"
          variants={stagger(0.2, 0.15)}
        >
          <m.div className="space-y-6" variants={stagger(0, 0.15)}>
            <m.span variants={fadeUp} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md text-zinc-300 border border-white/10 uppercase tracking-wider">
              Adelaide, South Australia
            </m.span>

            <m.h1 variants={fadeUp} className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              We Build Structures That Stand the Test of Time
            </m.h1>

            <m.p variants={fadeUp} className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-xl">
              Quality workmanship, structural excellence, and client-focused project management for residential and commercial builds.
            </m.p>
          </m.div>

          <m.div variants={fadeUp} className="pt-8 sm:pt-12 flex flex-col sm:flex-row gap-3">
            <a
              href={CONTACT.phoneHref}
              className="group inline-flex justify-center items-center gap-3 bg-white text-zinc-900 font-semibold px-7 py-3.5 sm:px-8 sm:py-4 rounded-full hover:bg-zinc-100 hover:shadow-lg active:scale-97 transition-all cursor-pointer text-sm sm:text-base"
            >
              <span>Call for a Quote</span>
              <div className="w-7 h-7 rounded-full bg-zinc-900 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
            <a
              href={mailHref()}
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold px-7 py-3.5 sm:px-8 sm:py-4 rounded-full hover:bg-white/10 transition-all text-sm sm:text-base"
            >
              <Mail className="w-4 h-4" />
              <span>Email Us</span>
            </a>
          </m.div>
        </m.div>
      </div>
    </section>
  );
};
