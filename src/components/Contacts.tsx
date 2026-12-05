import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram } from 'lucide-react';
import { CONTACT, mailHref } from '../data/contact';
import { Reveal } from './motion';

export const Contacts: React.FC = () => {
  return (
    <section id="contacts" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <Reveal className="bg-[#1c1e20] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">

        {/* Background gradient geometry */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-zinc-800/45 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">

          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Contact Us
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base mt-3">
                Talk to Luke directly by phone or email
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Phone</div>
                  <a href={CONTACT.phoneHref} className="text-base font-semibold text-white hover:text-zinc-300 transition-colors">
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Email</div>
                  <a href={mailHref()} className="text-base font-semibold text-white hover:text-zinc-300 transition-colors break-all">
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Instagram</div>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-white hover:text-zinc-300 transition-colors"
                  >
                    {CONTACT.instagram}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Location</div>
                  <div className="text-base font-medium text-zinc-200">Adelaide, South Australia</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Hours</div>
                  <div className="text-sm text-zinc-300">Mon - Fri: 07:00 - 16:00 | Sat: By appointment</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: direct call / email */}
          <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 p-6 sm:p-10 rounded-2xl flex flex-col justify-center gap-8">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Get a free quote
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md">
                Give Luke a call or send an email with a few details about your project (what you need, the suburb, and rough timing) and he'll get back to you.
              </p>
            </div>

            <a
              href={CONTACT.phoneHref}
              className="block text-3xl sm:text-5xl font-bold tracking-tight text-white hover:text-zinc-300 transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={CONTACT.phoneHref}
                className="flex-1 bg-white text-zinc-900 font-bold py-3.5 px-6 rounded-xl hover:bg-zinc-100 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={mailHref()}
                className="flex-1 border border-zinc-600 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-zinc-800 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>

        </div>
      </Reveal>
    </section>
  );
};
