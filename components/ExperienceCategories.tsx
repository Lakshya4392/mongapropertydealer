"use client";

import Image from "next/image";
import Link from "next/link";
import { WordReveal } from "./WordReveal";

const categories = [
  {
    title: "Desert Retreats",
    count: "12 Properties",
    image: "https://images.unsplash.com/photo-1509316785289-025f54846b43?w=800&q=80",
    href: "/properties?type=desert"
  },
  {
    title: "Mountain Chalets",
    count: "08 Properties",
    image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
    href: "/properties?type=mountain"
  },
  {
    title: "Coastal Villas",
    count: "15 Properties",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    href: "/properties?type=coastal"
  }
];

export function ExperienceCategories() {
  return (
    <section className="py-32 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">
            Curated Experiences
          </p>
          <WordReveal 
            text="Explore by Atmosphere"
            className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight justify-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-start">
          {/* Category 1: Tall */}
          <Link 
            href={categories[0].href}
            className="group relative h-[600px] overflow-hidden rounded-[40px] bg-gray-100 lg:mt-12"
          >
            <Image
              src={categories[0].image}
              alt={categories[0].title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-12 left-10 text-white space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">{categories[0].count}</p>
              <h3 className="text-4xl font-bold tracking-tighter">{categories[0].title}</h3>
              <div className="h-0.5 w-12 bg-white group-hover:w-32 transition-all duration-700" />
            </div>
          </Link>

          {/* Category 2: Short */}
          <Link 
            href={categories[1].href}
            className="group relative h-[500px] overflow-hidden rounded-[40px] bg-gray-100"
          >
            <Image
              src={categories[1].image}
              alt={categories[1].title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-12 left-10 text-white space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">{categories[1].count}</p>
              <h3 className="text-3xl font-bold tracking-tighter">{categories[1].title}</h3>
              <div className="h-0.5 w-12 bg-white group-hover:w-24 transition-all duration-500" />
            </div>
          </Link>

          {/* Category 3: Tall */}
          <Link 
            href={categories[2].href}
            className="group relative h-[600px] overflow-hidden rounded-[40px] bg-gray-100 lg:-mt-12"
          >
            <Image
              src={categories[2].image}
              alt={categories[2].title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-12 left-10 text-white space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">{categories[2].count}</p>
              <h3 className="text-3xl font-bold tracking-tighter">{categories[2].title}</h3>
              <div className="h-0.5 w-12 bg-white group-hover:w-24 transition-all duration-500" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
