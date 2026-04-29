"use client";

import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { WordReveal } from "./WordReveal";

export function ContactSection() {
  return (
    <section className="py-40 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <ScrollReveal animation="blur">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">
                  Get in Touch
                </p>
              </ScrollReveal>
              <WordReveal 
                text="Let's find your extraordinary space together."
                className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tighter leading-tight"
              />
              <p className="text-gray-500 max-w-sm leading-relaxed">
                Whether you're looking for an investment or a dream vacation home, our experts are ready to guide you.
              </p>
            </div>

            <div className="space-y-8 pt-8">
              <ScrollReveal animation="up" delay={200} className="flex items-center space-x-6">
                <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <Mail className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email us</p>
                  <p className="text-lg font-medium text-gray-900">concierge@mongaproperty.com</p>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="up" delay={400} className="flex items-center space-x-6">
                <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <Phone className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Call us</p>
                  <p className="text-lg font-medium text-gray-900">+1 (234) 567-890</p>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="up" delay={600} className="flex items-center space-x-6">
                <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                  <MapPin className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Visit us</p>
                  <p className="text-lg font-medium text-gray-900">77 Park Avenue, New York, NY</p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-gray-50 rounded-[40px] p-8 md:p-16 border border-gray-100">
            <ScrollReveal animation="up">
              <form className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full px-8 py-5 rounded-full bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-300 shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full px-8 py-5 rounded-full bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-300 shadow-sm"
                  />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-8 py-6 rounded-[32px] bg-white border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all resize-none placeholder:text-gray-300 shadow-sm"
                  ></textarea>
                </div>
                <div className="sm:col-span-2 pt-4">
                  <button className="group w-full py-6 rounded-full bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-2xl flex items-center justify-center active:scale-[0.98]">
                    Send Inquiry <ArrowRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </form>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
