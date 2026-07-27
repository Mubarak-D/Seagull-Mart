import React from "react";

const testimonials = [
  {
    quote: "Absolute best place in Galle for imported chocolates. Prices are genuinely wholesale and the selection is huge! Very friendly service from the owner.",
    author: "Chaminda R.",
    role: "Local Guide",
    stars: 5,
  },
  {
    quote: "They have an amazing selection of European chocolates, biscuits, and coffee that you can't find in supermarkets. Very reasonable pricing. Highly recommended!",
    author: "Sarah Mitchell",
    role: "Traveler",
    stars: 5,
  },
  {
    quote: "Always stop here when driving through Galle. We stock up on dates, premium coffee and bulk chocolate packets for the kids. Excellent value for money.",
    author: "Kasun Perera",
    role: "Frequent Customer",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent mb-2">
            Customer Love
          </span>
          <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            What Our Visitors Say
          </h2>
          <div className="h-1 w-16 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-text-secondary mt-4 text-sm sm:text-base leading-relaxed">
            Don't just take our word for it. We are proud of our reputation for quality, price, and service, backed by over 30+ 5-star reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col p-8 bg-subtle-pattern border border-primary/10 rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-300 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-8 h-8 bg-primary text-white flex items-center justify-center rounded-lg text-lg shadow-lg group-hover:-translate-y-1 transition-transform duration-300">
                "
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-gold fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-text-primary text-sm sm:text-base leading-relaxed italic flex-1">
                "{t.quote}"
              </p>

              <div className="mt-8 pt-6 border-t border-primary/5 flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                  {t.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-text-primary">{t.author}</h4>
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider font-semibold flex items-center gap-1">
                    <span className="text-green-500">✓</span> {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/maps/search/Seagull+Mart+Chocolate+Shop+Galle/@6.039604,80.2117562,15z"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-primary hover:underline flex items-center justify-center gap-2"
          >
            Read all 30+ Google Reviews 
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
