import React, { useState } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2, Instagram } from 'lucide-react';

export const Contacts: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', message: '' });
      }, 5000);
    }
  };

  return (
    <section id="contacts" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="bg-[#1c1e20] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
        
        {/* Background gradient geometry */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-zinc-800/45 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Contact / Quick Enquiry
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base mt-3">
                Reach us through the following
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-450 font-medium uppercase tracking-wider">
                    Phone
                  </div>
                  <a href="tel:+61498975768" className="text-base font-semibold text-white hover:text-zinc-350 transition-colors">
                    +61 498 975 768
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-450 font-medium uppercase tracking-wider">
                    Instagram
                  </div>
                  <a
                    href="https://instagram.com/jonesbuiltsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-white hover:text-zinc-355 transition-colors"
                  >
                    @jonesbuiltsa
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-450 font-medium uppercase tracking-wider">
                    Location
                  </div>
                  <div className="text-base font-medium text-zinc-200">
                    Adelaide, South Australia
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 text-white">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-450 font-medium uppercase tracking-wider">
                    Hours
                  </div>
                  <div className="text-sm text-zinc-300">
                    Mon - Fri: 07:00 - 16:00 | Sat: By appointment
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form Column */}
          <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 p-6 sm:p-8 rounded-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white">
                  Enquiry Received
                </h3>
                <p className="text-zinc-300 max-w-md mx-auto text-sm">
                  Thank you for your enquiry. Luke or one of our trade experts will review your message and contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white mb-2">
                  Send a Quick Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-800/80 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +61 498 975 768"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-zinc-800/80 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details about your project: sizing, materials, or general construction requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-800/80 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-zinc-900 font-bold py-3.5 px-6 rounded-xl hover:bg-zinc-100 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
