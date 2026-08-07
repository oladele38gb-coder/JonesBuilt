import React, { useState } from 'react';
import { X, Send, CheckCircle2, Phone } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', company: '', type: 'fix' });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="bg-zinc-900 text-white w-full max-w-md rounded-3xl p-6 sm:p-8 relative shadow-2xl border border-zinc-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-white">
              Enquiry Submitted!
            </h3>
            <p className="text-sm text-zinc-300">
              Luke or one of our trade experts will contact you within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 text-zinc-300 mb-2">
              <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-white">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  Request Quote / Consultation
                </h3>
                <p className="text-xs text-zinc-450">
                  Leave your project details below
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-450 mb-1">
                Name *
              </label>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-455 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +61 498 975 768"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-455 mb-1">
                Company / Suburb (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Adelaide CBD / Apex Corp"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-455 mb-1">
                Service Interest
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-white"
              >
                <option value="fix">First and Second Fix</option>
                <option value="pergolas">Custom Pergolas</option>
                <option value="cladding">Architectural Cladding</option>
                <option value="decks">Structural Timber Decks</option>
                <option value="maintenance">Maintenance Works</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-zinc-900 font-bold py-3 px-4 rounded-xl hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Request</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
