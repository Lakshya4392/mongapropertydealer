"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WordReveal } from "@/components/WordReveal";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Editorial Hero */}
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="blur">
            <div className="inline-flex items-center space-x-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em] mb-12">
              <span className="h-px w-8 bg-gray-200"></span>
              <span>Our Story</span>
            </div>
          </ScrollReveal>
          
          <WordReveal 
            text="Defining the new standard of architectural luxury."
            className="text-4xl md:text-7xl lg:text-[100px] font-medium text-gray-900 tracking-tighter leading-[0.95] mb-20"
          />

          <div className="grid lg:grid-cols-12 gap-20 items-end">
            <div className="lg:col-span-7">
              <ScrollReveal animation="up">
                <div className="relative aspect-[16/9] rounded-[40px] overflow-hidden shadow-2xl">
                  <Image 
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
                    alt="Luxury Interior" 
                    fill 
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 70vw"
                  />
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-5 space-y-8">
              <ScrollReveal animation="up" delay={200}>
                <p className="text-xl md:text-2xl font-medium text-gray-900 leading-relaxed tracking-tight">
                  Monga Property was founded on the belief that a home is more than just a structure—it's a curated experience of art and emotion.
                </p>
                <p className="text-gray-500 leading-relaxed">
                  Since 2005, we have been the silent force behind some of the world's most extraordinary real estate transactions, focusing exclusively on properties that push the boundaries of design and exclusivity.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-40 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div className="space-y-12">
              <ScrollReveal animation="blur">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.6em]">Our Philosophy</p>
              </ScrollReveal>
              <WordReveal 
                text="Authenticity, Elegance, and Timelessness."
                className="text-4xl md:text-6xl font-medium text-white tracking-tighter leading-tight"
              />
              <ScrollReveal animation="up" delay={400}>
                <p className="text-white/60 text-lg leading-relaxed max-w-lg">
                  We don't just list properties; we curate legacies. Every space in our collection is hand-picked for its unique soul and architectural significance.
                </p>
              </ScrollReveal>
            </div>
            <div className="relative">
              <ScrollReveal animation="up">
                <div className="relative aspect-square rounded-[60px] overflow-hidden border border-white/10 p-4">
                  <div className="relative h-full w-full rounded-[40px] overflow-hidden">
                    <Image 
                      src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
                      alt="Minimalist Detail" 
                      fill 
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Boutique Style */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-32 space-y-6">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">The Collective</p>
            <WordReveal 
              text="The Visionaries Behind the Brand"
              className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight justify-center"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
            {[
              { name: "Alex Monga", role: "Founder & Creative Lead", image: "https://i.pravatar.cc/400?u=alex" },
              { name: "Sophia Chen", role: "Head of Acquisitions", image: "https://i.pravatar.cc/400?u=sophia" },
              { name: "Marcus Thorne", role: "Client Concierge", image: "https://i.pravatar.cc/400?u=marcus" },
            ].map((member, i) => (
              <ScrollReveal key={member.name} animation="up" delay={i * 200}>
                <div className="group space-y-8">
                  <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 shadow-sm">
                    <Image 
                      src={member.image} 
                      alt={member.name} 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 30vw"
                    />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-medium text-gray-900 tracking-tight">{member.name}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
