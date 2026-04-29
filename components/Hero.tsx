"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { WordReveal } from "./WordReveal";

export function Hero() {
  return (
    <section className="relative w-full h-[100vh] min-h-[700px] overflow-hidden bg-white">
      {/* Background image with bottom fade */}
      <div className="absolute inset-0 z-0 fade-bottom">
        <Image
          src="/hero-bg-new.png"
          alt="Modern luxury house in desert"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/5" />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center justify-start h-full px-4 text-center pt-32 md:pt-40">
        <div className="max-w-7xl space-y-8">
          <ScrollReveal animation="blur" delay={100}>
            <div className="flex items-center justify-center space-x-4 mb-2">
              <span className="h-px w-12 bg-white/30"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/80">
                Premium Vacation Stays
              </span>
              <span className="h-px w-12 bg-white/30"></span>
            </div>
          </ScrollReveal>

          <WordReveal 
            text="Discover your ideal vacation home today"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[84px] font-medium text-white tracking-tight leading-[1.1] justify-center drop-shadow-xl"
            delay={300}
          />
          
          <ScrollReveal animation="up" delay={800}>
            <p className="text-sm md:text-base lg:text-xl text-white/95 max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-md">
              Uncover a world of unique homes and unforgettable experiences. <br className="hidden md:block" />
              Your perfect getaway awaits just a search away!
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
