"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/footer";
import { ContactSection } from "@/components/ContactSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WordReveal } from "@/components/WordReveal";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <header className="space-y-8 text-center max-w-4xl mx-auto">
            <ScrollReveal animation="blur">
              <div className="inline-flex items-center space-x-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">
                <span className="h-px w-8 bg-gray-200"></span>
                <span>The Concierge</span>
              </div>
            </ScrollReveal>
            <WordReveal 
              text="Your journey to extraordinary begins here."
              className="text-4xl md:text-7xl font-medium text-gray-900 tracking-tighter leading-[1.1] justify-center"
            />
            <p className="text-gray-500 text-lg leading-relaxed">
              Our specialists are available worldwide to assist you with acquisitions, private viewings, or property management requests.
            </p>
          </header>
        </div>

        {/* Use the shared ContactSection which we already made premium */}
        <ContactSection />

        {/* Global Presence Section */}
        <section className="py-40 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-20">
              {[
                { city: "New York", address: "77 Park Avenue, NY 10016", phone: "+1 212 555 0198" },
                { city: "London", address: "12 Mayfair Square, W1J 8AJ", phone: "+44 20 7946 0123" },
                { city: "Dubai", address: "Index Tower, Level 45, DIFC", phone: "+971 4 362 0000" },
              ].map((office, i) => (
                <ScrollReveal key={office.city} animation="up" delay={i * 200}>
                  <div className="space-y-6">
                    <h4 className="text-2xl font-medium text-gray-900 tracking-tight">{office.city}</h4>
                    <div className="h-px w-12 bg-black/10" />
                    <div className="space-y-2">
                      <p className="text-sm text-gray-500 leading-relaxed">{office.address}</p>
                      <p className="text-sm font-bold text-black">{office.phone}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
