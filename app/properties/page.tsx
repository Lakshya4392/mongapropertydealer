"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/footer";
import { PropertyCard } from "@/components/PropertyCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WordReveal } from "@/components/WordReveal";
import { SlidersHorizontal, Search, ChevronDown } from "lucide-react";
import { useState } from "react";

const allProperties = [
  {
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
    location: "Joshua Tree, CA",
    title: "The Invisible House",
    beds: 4,
    baths: 3,
    sqft: 2500,
    price: "$1,200/night",
    badge: "Architectural Icon"
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    location: "Aspen, Colorado",
    title: "Mountain Glass Villa",
    beds: 5,
    baths: 4,
    sqft: 4200,
    price: "$2,500/night",
    badge: "Winter Retreat"
  },
  {
    image: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=2070&auto=format&fit=crop",
    location: "Malibu, California",
    title: "Pacific Horizon Estate",
    beds: 6,
    baths: 5,
    sqft: 5800,
    price: "$4,800/night",
    badge: "Oceanfront"
  },
  {
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1984&auto=format&fit=crop",
    location: "Tulum, Mexico",
    title: "Jungle Canopy Loft",
    beds: 2,
    baths: 2,
    sqft: 1800,
    price: "$850/night",
    badge: "Eco-Luxury"
  },
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    location: "Santorini, Greece",
    title: "Aegean Azure Villa",
    beds: 3,
    baths: 3,
    sqft: 2200,
    price: "$1,500/night",
    badge: "Island Life"
  },
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    location: "Kyoto, Japan",
    title: "Zen Garden Pavillion",
    beds: 3,
    baths: 2,
    sqft: 3100,
    price: "$2,100/night",
    badge: "Cultural Gem"
  }
];

export default function PropertiesPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-32 pb-40 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Page Header */}
          <header className="mb-24 space-y-8">
            <ScrollReveal animation="blur">
              <div className="inline-flex items-center space-x-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">
                <span className="h-px w-8 bg-gray-200"></span>
                <span>The Collection</span>
              </div>
            </ScrollReveal>
            <WordReveal 
              text="Explore Extraordinary Living Spaces"
              className="text-4xl md:text-6xl lg:text-[72px] font-medium text-gray-900 tracking-tighter leading-[1.1]"
            />
            <p className="text-gray-500 max-w-2xl text-lg leading-relaxed">
              From desert icons to oceanfront estates, our curated collection represents the pinnacle of global architecture and luxury living.
            </p>
          </header>

          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-20 border-b border-gray-100 pb-12">
            <div className="flex items-center space-x-8 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto scrollbar-hide">
              {["All", "Coastal", "Mountain", "Desert", "Urban"].map((filter) => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all whitespace-nowrap ${
                    activeFilter === filter ? "text-black border-b-2 border-black pb-1" : "text-gray-400 hover:text-black"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search location..."
                  className="w-full pl-14 pr-8 py-4 rounded-full bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-4 focus:ring-black/5 focus:border-black transition-all"
                />
              </div>
              <button className="p-4 rounded-full bg-black text-white hover:bg-gray-800 transition-all shadow-xl">
                <SlidersHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {allProperties.map((item, index) => (
              <ScrollReveal 
                key={index} 
                animation="up" 
                delay={index * 100}
                className={index % 3 === 1 ? "lg:mt-24" : ""}
              >
                <PropertyCard {...item} />
              </ScrollReveal>
            ))}
          </div>

          {/* Pagination/Load More */}
          <div className="mt-40 text-center">
            <button className="group inline-flex flex-col items-center space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 group-hover:text-black transition-colors">
                Load More Discoveries
              </span>
              <div className="h-16 w-px bg-gray-100 group-hover:h-24 group-hover:bg-black transition-all duration-700"></div>
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
