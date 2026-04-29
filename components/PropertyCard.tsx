"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";

interface PropertyCardProps {
  image: string;
  badge?: string;
  location: string;
  title: string;
  beds: number;
  baths: number;
  sqft: number;
  price: string;
}

export function PropertyCard({
  image,
  badge = "Featured",
  location,
  title,
  beds,
  baths,
  sqft,
  price,
}: PropertyCardProps) {
  return (
    <div className="group flex flex-col bg-white overflow-hidden transition-all duration-500">
      {/* Image Container with high aspect ratio for editorial feel */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] mb-6">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-6 left-6">
          <span className="px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] bg-white/90 backdrop-blur-md text-black shadow-sm">
            {badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-2">
        <div className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">
          <MapPin className="h-3 w-3 mr-2 text-gray-300" />
          <span>{location}</span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight group-hover:text-gray-600 transition-colors">
          {title}
        </h3>

        {/* Stats Row */}
        <div className="flex items-center gap-6 text-[12px] font-bold text-gray-900 mb-8">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-2 text-gray-500" />
            <span>{beds} Bed</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-2 text-gray-500" />
            <span>{baths} Bath</span>
          </div>
          <div className="flex items-center">
            <Maximize className="h-4 w-4 mr-2 text-gray-500" />
            <span>{sqft.toLocaleString()} ft²</span>
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mb-1">Total Price</p>
            <p className="text-2xl font-bold text-gray-900 tracking-tight">{price}</p>
          </div>
          <Link
            href="#"
            className="flex items-center justify-center h-14 w-14 rounded-full bg-black text-white hover:bg-gray-800 transition-all shadow-2xl group-hover:scale-105 duration-500"
          >
            <span className="text-2xl">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
