"use client";

import { ScrollReveal } from "./ScrollReveal";

export function NewsletterSection() {
  return (
    <section className="py-40 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
        <ScrollReveal animation="blur">
          <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-gray-400 mb-6">
            The Inner Circle
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tighter mb-8">
            Stay inspired. Join our <br /> curated monthly digest.
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Uncover off-market properties, travel inspiration, and exclusive offers from Monga Property.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="up" delay={200}>
          <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Email address"
              className="w-full px-6 py-4 rounded-full bg-white border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
            <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-black text-white text-sm font-bold hover:bg-gray-800 transition-all shadow-xl">
              Subscribe
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
