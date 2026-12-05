import React from 'react';
import { LOGO_PARTNERS, IMAGES } from '../data/content';
import { BUSINESS } from '../data/business';
import { Shield, Sun, Layers, Sparkles, Zap, Waves, Award, CheckCircle } from 'lucide-react';
import { m } from 'motion/react';
import { Reveal, fadeUp, stagger, inView } from './motion';

export const AboutUs: React.FC = () => {
  const getLogoIcon = (iconName: string) => {
    switch (iconName) {
      case 'shield':
        return <Shield className="w-5 h-5 text-zinc-800" />;
      case 'sun':
        return <Sun className="w-5 h-5 text-zinc-800" />;
      case 'layers':
        return <Layers className="w-5 h-5 text-zinc-800" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-zinc-800" />;
      case 'zap':
        return <Zap className="w-5 h-5 text-zinc-800" />;
      case 'waves':
        return <Waves className="w-5 h-5 text-zinc-800" />;
      default:
        return <Layers className="w-5 h-5 text-zinc-800" />;
    }
  };

  // Only facts Luke has confirmed (see src/data/business.ts) are shown.
  const stats = [
    BUSINESS.yearsExperience && {
      value: `${BUSINESS.yearsExperience}+`,
      label: 'Years of Hands-On Carpentry & Construction',
    },
    BUSINESS.projectsCompleted && {
      value: `${BUSINESS.projectsCompleted}+`,
      label: 'Projects Completed Across Adelaide',
    },
    BUSINESS.licenceNumber && {
      value: 'Licensed',
      label: `SA Builder, ${BUSINESS.licenceNumber}`,
    },
    BUSINESS.hiaMember && {
      value: 'HIA',
      label: 'Housing Industry Association Member',
    },
  ].filter((stat): stat is { value: string; label: string } => Boolean(stat));

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 space-y-20">
      
      {/* Top Grid: About text on Left, Stats on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* About Description */}
        <Reveal className={`${stats.length ? 'lg:col-span-6' : 'lg:col-span-12 max-w-3xl'} space-y-6`}>
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight leading-tight">
            Committed to Quality, Built to Last.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
            JonesBuilt is a forward-thinking construction company committed to delivering quality workmanship, structural excellence, and client-focused project management. Based in Adelaide, South Australia, we blend modern building techniques with reliable engineering standards to create spaces that are functional, safe, and built to last. We handle both the structural and finishing stages of every project, as well as external enhancements and ongoing maintenance.
          </p>
          <div className="pt-4 border-t border-zinc-200 space-y-3">
            <h4 className="font-bold text-zinc-900 text-sm uppercase tracking-wider">
              Our Mission
            </h4>
            <p className="text-sm text-zinc-500 leading-relaxed">
              To provide efficient, cost-effective, and high-quality construction solutions while maintaining transparency, professionalism, and integrity across every project.
            </p>
          </div>
        </Reveal>

        {/* Stats Grid 2x2 */}
        {stats.length > 0 && (
        <m.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.1)} className="lg:col-span-6 grid grid-cols-2 gap-8 sm:gap-10 pt-2 lg:pt-8">
          {stats.map((stat, idx) => (
            <m.div variants={fadeUp} key={idx} className="space-y-1.5 border-l-2 border-zinc-950 pl-4 sm:pl-6">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-500 font-medium leading-snug">
                {stat.label}
              </div>
            </m.div>
          ))}
        </m.div>
        )}
      </div>

      {/* Founder / Management Section */}
      <div id="founder" className="bg-white border border-zinc-200/80 rounded-[32px] p-8 sm:p-10 lg:p-12 shadow-sm scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait Column */}
          <div className="md:col-span-4 max-w-[280px] md:max-w-none mx-auto w-full">
            <div className="aspect-square rounded-[24px] overflow-hidden bg-zinc-100 shadow-md">
              <img
                src="/founder.jpg"
                onError={(e) => {
                  e.currentTarget.src = IMAGES.lukeJones;
                }}
                alt="Luke Jones, Founder of JonesBuilt"
                className="w-full h-full object-cover object-top filter contrast-105"
              />
            </div>
          </div>
          {/* Bio Column */}
          <div className="md:col-span-8 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block">
                Our Founder & Management
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
                Luke Jones
              </h3>
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Founder & Lead Builder
              </p>
            </div>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
              {`Luke Jones founded JonesBuilt with a clear vision: to establish Adelaide's most reliable and quality-focused construction team. With ${BUSINESS.yearsExperience ? `over ${BUSINESS.yearsExperience} years of` : 'years of'} hands-on experience in carpentry and structural construction, Luke manages project scheduling, engineering compliance, and client partnerships, ensuring every build is executed to the highest standards. Under his guidance, the team takes pride in honest workmanship, straightforward communication, and a safety-first construction culture on every job site.`}
            </p>
            {(BUSINESS.licenceNumber || BUSINESS.hiaMember) && (
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-700 pt-2">
                {BUSINESS.licenceNumber && (
                  <span className="flex items-center gap-1.5 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-full">
                    <Award className="w-4 h-4 text-zinc-900" /> Licensed Builder ({BUSINESS.licenceNumber})
                  </span>
                )}
                {BUSINESS.hiaMember && (
                  <span className="flex items-center gap-1.5 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-full">
                    <CheckCircle className="w-4 h-4 text-zinc-900" /> HIA Member
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trade & Supply Partners Row */}
      <div className="pt-10 border-t border-zinc-200/80">
        <h4 className="text-center text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">
          Our Adelaide Supply & Trade Partners
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center opacity-85 hover:opacity-100 transition-opacity">
          {LOGO_PARTNERS.map((logo, idx) => (
            <div key={idx} className="flex items-center gap-2 text-zinc-900 font-bold text-xs tracking-tight hover:scale-105 transition-transform cursor-pointer select-none">
              {getLogoIcon(logo.icon)}
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
