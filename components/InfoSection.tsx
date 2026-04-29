"use client";

import { Laptop, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { WordReveal } from "./WordReveal";
import { ScrollReveal } from "./ScrollReveal";

export function InfoSection() {
  return (
    <section className="py-40 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left: Dynamic Image Composition */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal animation="blur">
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
                  alt="Minimalist Architecture"
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </ScrollReveal>
            
            {/* Overlapping small card */}
            <ScrollReveal animation="up" delay={400} className="absolute -bottom-10 -right-10 hidden xl:block">
              <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-[32px] shadow-xl border border-white/20 max-w-[280px]">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em] mb-4">Our Philosophy</p>
                <p className="text-sm font-medium text-gray-900 leading-relaxed">
                  "Architecture should speak of its time and place, but yearn for timelessness."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-8">
              <ScrollReveal animation="blur">
                <div className="inline-flex items-center space-x-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">
                  <span className="h-px w-8 bg-gray-200"></span>
                  <span>Authenticity & Elegance</span>
                </div>
              </ScrollReveal>
              
              <WordReveal 
                text="Discover the world's most extraordinary stays with Monga Property. We curate spaces that inspire connection and creativity."
                className="text-3xl md:text-5xl lg:text-6xl font-medium text-gray-900 leading-[1.05] tracking-tighter"
              />
            </div>

            {/* Feature Cards - New Interactive Style */}
            <div className="grid sm:grid-cols-2 gap-8">
              <ScrollReveal animation="up" delay={200}>
                <div className="group p-8 rounded-[32px] bg-gray-50 hover:bg-black transition-all duration-700">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                    <Laptop className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-white mb-4 tracking-tight transition-colors">
                    Remote Sanctuaries
                  </h3>
                  <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed transition-colors">
                    High-speed connectivity meets raw nature. Designed for the modern professional.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="up" delay={400}>
                <div className="group p-8 rounded-[32px] bg-gray-50 hover:bg-black transition-all duration-700">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                    <Users className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-white mb-4 tracking-tight transition-colors">
                    Family Estates
                  </h3>
                  <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed transition-colors">
                    Exclusive locales where multi-generational families connect and create legacies.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="up" delay={600}>
              <Link
                href="/explore"
                className="group inline-flex items-center text-[10px] font-bold uppercase tracking-[0.4em] text-black border-b border-black/10 pb-4 hover:border-black transition-all"
              >
                Learn more about our vision <ArrowRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
