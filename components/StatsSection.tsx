"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, Zap, Target } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { WordReveal } from "./WordReveal";

export function StatsSection() {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left: Editorial Content */}
          <div className="lg:col-span-5 space-y-12">
            <ScrollReveal animation="blur">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                <TrendingUp className="h-3 w-3 text-black" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Performance Stats</span>
              </div>
            </ScrollReveal>

            <div className="space-y-6">
              <WordReveal 
                text="Proven by leading high-end investors"
                className="text-4xl md:text-5xl font-medium text-gray-900 leading-tight tracking-tighter"
              />
              <p className="text-gray-500 max-w-sm leading-relaxed">
                Increase your portfolio value and close deals faster through our exclusive network and smarter property workflows.
              </p>
              <Link href="#" className="inline-flex items-center text-sm font-bold text-black group border-b border-black/10 pb-1 hover:border-black transition-all">
                Explore the full portfolio <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Rating Section */}
            <div className="pt-12 space-y-4">
              <p className="text-[11px] text-gray-400 font-medium">Trusted by 500+ global partners</p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-gray-100 overflow-hidden relative">
                      <Image 
                        src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                        alt="User" 
                        fill 
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                  ))}
                </div>
                <div className="h-8 w-px bg-gray-100" />
                <p className="text-sm font-bold text-gray-900">Rated 4.9/5</p>
              </div>
            </div>
          </div>

          {/* Right: Bento Grid Stats */}
          <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">
            {/* Main Large Card */}
            <ScrollReveal animation="up" className="md:col-span-2">
              <div className="p-10 rounded-[40px] bg-gray-50 border border-gray-100 group hover:bg-black transition-all duration-700">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm group-hover:bg-gray-800 transition-colors">
                    <TrendingUp className="h-4 w-4 text-black group-hover:text-white" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-500">Higher ROI</span>
                </div>
                <p className="text-6xl md:text-7xl font-medium text-gray-900 group-hover:text-white tracking-tighter mb-4 transition-colors">84%</p>
                <p className="text-gray-500 group-hover:text-gray-400">Increase in annual property valuation for our primary investors.</p>
              </div>
            </ScrollReveal>

            {/* Secondary Card 1 */}
            <ScrollReveal animation="up" delay={200}>
              <div className="p-10 rounded-[40px] bg-gray-50 border border-gray-100 group hover:bg-black transition-all duration-700 h-full">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm group-hover:bg-gray-800 transition-colors">
                    <Zap className="h-4 w-4 text-black group-hover:text-white" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-500">Faster Closing</span>
                </div>
                <p className="text-5xl font-medium text-gray-900 group-hover:text-white tracking-tighter mb-4 transition-colors">92%</p>
                <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed">Reduced time-to-market for exclusive listings.</p>
              </div>
            </ScrollReveal>

            {/* Secondary Card 2 */}
            <ScrollReveal animation="up" delay={400}>
              <div className="p-10 rounded-[40px] bg-gray-50 border border-gray-100 group hover:bg-black transition-all duration-700 h-full">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center shadow-sm group-hover:bg-gray-800 transition-colors">
                    <Target className="h-4 w-4 text-black group-hover:text-white" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-500">Client Satisfaction</span>
                </div>
                <p className="text-5xl font-medium text-gray-900 group-hover:text-white tracking-tighter mb-4 transition-colors">98%</p>
                <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed">Positive feedback from our global luxury network.</p>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
