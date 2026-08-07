import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#how-we-work', label: 'Our Process' },
    { href: '#reviews', label: 'Testimonials' },
    { href: '#contacts', label: 'Contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f5f5f7]/90 backdrop-blur-md border-b border-black/5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          {logoError ? (
            <div className="flex items-center justify-center h-9 w-9 bg-black rounded-lg text-white group-hover:bg-zinc-800 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                <path d="M12 3L2 12h3v8h14v-8h3L12 3z" />
                <path d="M12 3v17M5 20l7-8 7 8" />
              </svg>
            </div>
          ) : (
            <img
              src="/logo.png"
              alt="JonesBuilt Logo"
              onError={() => setLogoError(true)}
              className="h-10 w-auto object-contain max-w-[120px] transition-transform group-hover:scale-102"
            />
          )}
          <div>
            <span className="block text-lg font-bold text-zinc-900 tracking-tight leading-none">
              JonesBuilt
            </span>
            <span className="block text-[11px] font-medium text-zinc-500 uppercase tracking-wider mt-0.5">
              Structural Building
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Phone Consultation Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+61498975768"
            className="flex items-center gap-2 text-zinc-800 text-xs font-semibold px-4 py-2.5 rounded-full border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-100 transition-all cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+61 498 975 768</span>
          </a>
          <button
            onClick={onOpenConsultation}
            className="flex items-center gap-2 bg-zinc-900 text-white text-xs font-medium px-4 py-2.5 rounded-full hover:bg-zinc-800 active:scale-98 transition-all cursor-pointer shadow-xs"
          >
            <span>Enquire Now</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-800 hover:bg-zinc-200/60 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-[#f5f5f7] px-4 pt-4 pb-6 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-zinc-800 hover:text-black py-1 px-2 rounded-md hover:bg-zinc-200/50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-zinc-200 space-y-2">
            <a
              href="tel:+61498975768"
              className="w-full flex items-center justify-center gap-2 text-zinc-800 border border-zinc-300 text-sm font-medium py-3 rounded-full hover:bg-zinc-100 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call +61 498 975 768</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-white text-sm font-medium py-3 rounded-full hover:bg-zinc-800 transition-colors"
            >
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
