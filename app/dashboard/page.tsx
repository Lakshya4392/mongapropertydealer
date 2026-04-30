"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WordReveal } from "@/components/WordReveal";
import { Home, Heart, Search, Settings, Bell, ArrowRight, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Carousel } from "@/components/Carousel";

const savedProperties = [
  {
    id: 1,
    title: "The Invisible House",
    location: "Joshua Tree, CA",
    price: "$1,200/night",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Mountain Glass Villa",
    location: "Aspen, CO",
    price: "$2,500/night",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Pacific Horizon",
    location: "Malibu, CA",
    price: "$4,800/night",
    image: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Tulum Jungle Loft",
    location: "Tulum, MX",
    price: "$850/night",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1984&auto=format&fit=crop"
  }
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Internal Dashboard Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-black rounded-lg flex items-center justify-center">
              <div className="h-2 w-2 bg-white rounded-full" />
            </div>
            <span className="font-bold text-lg tracking-tighter">Monga Portfolio</span>
          </Link>

          {/* Role Switcher Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-full border border-gray-200">
            <Link href="/dashboard" className="px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all bg-white shadow-sm text-black">
              Client
            </Link>
            <Link href="/admin" className="px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all text-gray-400 hover:text-black">
              Admin
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-gray-400 hover:text-black transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-10 w-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center overflow-hidden">
              <Image src="https://i.pravatar.cc/100?u=alex" alt="Profile" width={40} height={40} />
            </div>
          </div>
        </div>
      </header>
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Sidebar Navigation */}
            <aside className="lg:w-64 space-y-8">
              <nav className="space-y-2">
                {[
                  { name: "Overview", icon: Home, active: true },
                  { name: "My Saved", icon: Heart },
                  { name: "Search Properties", icon: Search },
                  { name: "Notifications", icon: Bell },
                  { name: "Account Settings", icon: Settings },
                ].map((item) => (
                  <button 
                    key={item.name}
                    className={`w-full flex items-center space-x-4 px-6 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                      item.active ? "bg-black text-white shadow-xl" : "text-gray-400 hover:text-black hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </nav>

              <div className="p-6 rounded-[32px] bg-gray-50 border border-gray-100 space-y-4">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Concierge Support</p>
                <p className="text-xs text-gray-600 leading-relaxed">Need help with a booking? Our team is available 24/7.</p>
                <button className="w-full py-3 rounded-full bg-white border border-gray-200 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">Contact Us</button>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 space-y-16 overflow-hidden">
              <header className="space-y-6">
                <WordReveal 
                  text="Client Dashboard"
                  className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tighter"
                />
                <p className="text-gray-500 max-w-lg leading-relaxed">
                  Manage your luxury portfolio, saved searches, and exclusive concierge requests all in one place.
                </p>
              </header>

              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: "Properties Saved", value: "12" },
                  { label: "Active Inquiries", value: "3" },
                  { label: "Concierge Points", value: "2,450" },
                ].map((stat, i) => (
                  <ScrollReveal key={stat.label} animation="up" delay={i * 100}>
                    <div className="p-10 rounded-[32px] bg-gray-50 border border-gray-100 group hover:bg-black transition-all duration-500">
                      <p className="text-4xl font-medium text-gray-900 group-hover:text-white tracking-tighter mb-4 transition-colors">
                        {stat.value}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-gray-500 transition-colors">
                        {stat.label}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Saved Section with Swipeable Carousel */}
              <section className="space-y-10">
                <div className="flex justify-between items-end border-b border-gray-100 pb-8">
                  <h3 className="text-2xl font-medium text-gray-900 tracking-tight">Recent Saved Properties</h3>
                  <Link href="/properties" className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center hover:opacity-60 transition-opacity">
                    View All <ArrowRight className="ml-3 h-4 w-4" />
                  </Link>
                </div>

                <Carousel>
                  {savedProperties.map((prop, i) => (
                    <div key={prop.id} className="w-[300px] md:w-[450px]">
                      <ScrollReveal animation="up" delay={i * 200}>
                        <div className="group relative aspect-video rounded-[32px] overflow-hidden shadow-sm">
                          <Image 
                            src={prop.image} 
                            alt={prop.title} 
                            fill 
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 450px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <div className="text-white">
                              <p className="text-xl font-medium tracking-tight mb-2">{prop.title}</p>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">{prop.location}</p>
                            </div>
                          </div>
                        </div>
                      </ScrollReveal>
                    </div>
                  ))}
                </Carousel>
              </section>

            </div>

          </div>

        </div>
      </div>
    </main>
  );
}
