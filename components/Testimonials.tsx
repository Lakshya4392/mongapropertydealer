"use client";

import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Quote className="h-10 w-10 text-gray-200 mx-auto mb-10" />
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium italic text-gray-900 leading-tight mb-12 tracking-tight">
          &quot;Our stay at the Invisible House was truly life-changing. The architecture and nature combined to create a feeling of peace I&apos;ve never experienced before. Monga Property curates only the best.&quot;
        </h2>
        
        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-900">
            Jonathan & Sarah
          </p>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
            California, USA
          </p>
        </div>
      </div>
    </section>
  );
}
