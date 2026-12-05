import React, { useEffect, useRef, useState } from 'react';
import { X, Check, Phone, Mail } from 'lucide-react';
import { SERVICES } from '../data/content';
import { CONTACT, mailHref } from '../data/contact';
import { ServiceItem } from '../types';
import { AnimatePresence, m } from 'motion/react';

type Category = ServiceItem['category'];

interface ServiceDetailModalProps {
  selectedCategory: Category;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  selectedCategory,
  onClose,
}) => {
  // Starts on the clicked service. The parent remounts this component for every
  // new click (key={selectedCategory}), so this initial value is always fresh.
  const [activeTab, setActiveTab] = useState<Category>(selectedCategory);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Escape to close, lock page scroll, focus the close button, restore focus after
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const currentService = SERVICES.find((s) => s.category === activeTab);
  if (!currentService) return null;

  return (
    <m.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <m.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="bg-white text-zinc-900 w-full max-w-4xl max-h-[90vh] rounded-[32px] p-6 sm:p-8 relative shadow-2xl flex flex-col my-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
              Service Specifications
            </span>
            <h3 className="text-2xl font-bold text-zinc-900">
              JonesBuilt Construction
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Close"
            className="text-zinc-400 hover:text-zinc-900 p-2 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs for Category Switching */}
        <div className="flex items-center gap-1.5 py-4 border-b border-zinc-100 overflow-x-auto scrollbar-none" role="tablist">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={activeTab === s.category}
              onClick={() => setActiveTab(s.category)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === s.category
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80'
              }`}
            >
              {s.title.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>

        {/* Content Layout */}
        <div className="overflow-y-auto py-6 flex-1 pr-1 custom-scrollbar space-y-6">
          <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={activeTab}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start"
          >

            {/* Left side Image */}
            <div className="md:col-span-5 rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[3/4] bg-zinc-100 shadow-inner">
              <img
                key={currentService.category}
                src={`/${currentService.category}.jpg`}
                onError={(e) => {
                  e.currentTarget.src = currentService.image;
                }}
                alt={currentService.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right side Copy Details */}
            <div className="md:col-span-7 space-y-5">
              <h4 id="service-modal-title" className="text-2xl font-extrabold text-zinc-900 leading-tight">
                {currentService.title}
              </h4>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                {currentService.longDescription}
              </p>

              {/* Scope & Capabilities Checklist */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Key Inclusions & Standards
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </m.div>
          </AnimatePresence>
        </div>

        {/* Footer Actions: contact directly by phone or email */}
        <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 max-w-sm text-center sm:text-left">
            Call or email Luke directly to talk through your {currentService.title.toLowerCase()} project.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <a
              href={CONTACT.phoneHref}
              className="bg-zinc-900 text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={mailHref(`Enquiry: ${currentService.title}`)}
              className="border border-zinc-300 text-zinc-900 text-xs font-bold px-6 py-3 rounded-full hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </m.div>
    </m.div>
  );
};
