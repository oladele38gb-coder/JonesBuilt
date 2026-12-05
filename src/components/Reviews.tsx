import React from 'react';
import { Star, UserRound } from 'lucide-react';
import { m } from 'motion/react';
import { Reveal, fadeUp, stagger, inView } from './motion';
import { REVIEWS } from '../data/content';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <Reveal className="mb-12">
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-1">
          Client Feedback
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight">
          Testimonials
        </h2>
        <p className="text-base text-zinc-500 font-normal mt-2">
          What residential and commercial clients say about partnering with us in Adelaide
        </p>
      </Reveal>

      <m.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.1)} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <m.div variants={fadeUp}
            key={review.id}
            className="bg-white border border-zinc-200/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-zinc-700 text-sm sm:text-base leading-relaxed italic">
                "{review.text}"
              </p>
            </div>

            <div className="flex items-center gap-4 pt-6 mt-6 border-t border-zinc-100">
              <div
                className="w-12 h-12 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center flex-shrink-0 text-zinc-500"
                aria-hidden="true"
              >
                <UserRound className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900">{review.clientName}</h4>
                <p className="text-xs text-zinc-500">
                  {review.role}, <span className="font-medium text-zinc-700">{review.company}</span>
                </p>
              </div>
            </div>
          </m.div>
        ))}
      </m.div>
    </section>
  );
};
