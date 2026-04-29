"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { WordReveal } from "./WordReveal";
import { ScrollReveal } from "./ScrollReveal";

const listings = [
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

export function ListingsGrid() {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.6em]">
              <span className="h-px w-8 bg-gray-200"></span>
              <span>Premium Selection</span>
            </div>
            <WordReveal 
              text="Featured Listings"
              className="text-3xl md:text-5xl lg:text-6xl font-medium text-gray-900 tracking-tighter"
            />
            <p className="text-gray-500 max-w-md leading-relaxed">
              Explore our hand-picked collection of extraordinary stays, curated for those who seek the exceptional in every corner of the world.
            </p>
          </div>
          <Link href="/properties" className="group flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-black border-b border-black/10 pb-4 hover:border-black transition-all">
            View all properties <ArrowRight className="ml-4 h-4 w-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {listings.map((item, index) => (
            <ScrollReveal 
              key={index} 
              animation="up" 
              delay={index * 100}
              className={index === 1 ? "lg:mt-24" : index === 4 ? "lg:mt-24" : ""}
            >
              <PropertyCard {...item} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
