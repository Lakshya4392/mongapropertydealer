import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types/property";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Bed, Bath, Square, Home } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const statusColors = {
    available: "bg-green-100 text-green-800",
    sold: "bg-red-100 text-red-800",
    rented: "bg-blue-100 text-blue-800",
  };

  return (
    <div className="group card-premium rounded-2xl overflow-hidden bg-card relative">
      {/* Image Section */}
      <Link href={`/properties/${property.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.images[0] || "/placeholder.jpg"}
            alt={property.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Premium Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <Badge
              variant="secondary"
              className={`capitalize ${statusColors[property.status]} shadow-lg backdrop-blur`}
            >
              {property.status}
            </Badge>
          </div>
          {property.featured && (
            <div className="absolute top-4 right-4">
              <Badge
                variant="default"
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 font-bold shadow-lg backdrop-blur border-amber-300"
              >
                Featured
              </Badge>
            </div>
          )}

          {/* Floating Price Tag */}
          <div className="absolute bottom-4 left-4 right-4 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
            <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-amber-200/50">
              <p className="text-gradient-gold-static text-2xl font-bold mb-1">
                {formatPrice(property.price, property.currency)}
              </p>
            </div>
          </div>
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
          <MapPin className="w-4 h-4 mr-2 text-amber-600" />
          <span className="font-medium">
            {property.location}, {property.city}
          </span>
        </div>

        <Link href={`/properties/${property.id}`}>
          <h3 className="font-bold text-xl mb-3 line-clamp-1 hover:text-amber-600 transition-colors leading-tight">
            {property.title}
          </h3>
        </Link>

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
          {property.description}
        </p>

        {/* Features */}
        <div className="flex items-center justify-between text-sm py-4 border-y border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
            <Bed className="w-4 h-4 text-amber-600" />
            <span className="font-semibold">{property.bedrooms}</span>
            <span className="text-xs">Beds</span>
          </div>
          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
            <Bath className="w-4 h-4 text-amber-600" />
            <span className="font-semibold">{property.bathrooms}</span>
            <span className="text-xs">Baths</span>
          </div>
          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
            <Square className="w-4 h-4 text-amber-600" />
            <span className="font-semibold">{property.area}</span>
            <span className="text-xs">{property.areaUnit}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <Badge
            variant="outline"
            className="capitalize flex items-center gap-2 px-3 py-1 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400"
          >
            <Home className="w-3 h-3" />
            {property.type}
          </Badge>
          <Button
            size="sm"
            asChild
            className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-900 font-semibold"
          >
            <Link href={`/properties/${property.id}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
