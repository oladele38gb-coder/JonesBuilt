import React, { useState } from 'react';
import { CONTACT, mailHref } from '../data/contact';
import { BUSINESS } from '../data/business';

export const Footer: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-zinc-200 bg-[#f5f5f7] py-12 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-zinc-500">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          {logoError ? (
            <div className="flex items-center justify-center h-7 w-7 bg-black rounded-md text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                <path d="M12 3L2 12h3v8h14v-8h3L12 3z" />
                <path d="M12 3v17M5 20l7-8 7 8" />
              </svg>
            </div>
          ) : (
            <img
              src="/logo.png"
              alt="JonesBuilt Logo"
              onError={() => setLogoError(true)}
              className="h-8 w-auto object-contain max-w-[80px]"
            />
          )}
          <span className="font-bold text-zinc-900 tracking-tight">JonesBuilt</span>
          <span className="text-xs">
            © {new Date().getFullYear()} {BUSINESS.legalName || 'JonesBuilt'}
            {BUSINESS.abn && ` · ABN ${BUSINESS.abn}`}
            {BUSINESS.licenceNumber && ` · Builder Licence ${BUSINESS.licenceNumber}`}
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-zinc-600">
          <a href="#about" className="hover:text-black transition-colors">About Us</a>
          <a href="#services" className="hover:text-black transition-colors">Services</a>
          <a href="#how-we-work" className="hover:text-black transition-colors">Our Process</a>
          <a href="#reviews" className="hover:text-black transition-colors">Testimonials</a>
          <a href="#contacts" className="hover:text-black transition-colors">Contact</a>
        </div>

        {/* Social / IG */}
        <div className="text-xs text-zinc-500 text-center md:text-right space-y-1">
          <div>
            <a href={CONTACT.phoneHref} className="text-zinc-700 hover:text-black font-semibold transition-colors">{CONTACT.phoneDisplay}</a>
            {' · '}
            <a href={mailHref()} className="text-zinc-700 hover:text-black font-semibold transition-colors">{CONTACT.email}</a>
          </div>
          <div>
            Follow us on Instagram: <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-700 hover:text-black font-semibold transition-colors">{CONTACT.instagram}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
