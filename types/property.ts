export interface Property {
  id: string;
  title: string;
  description: string;
  type: "apartment" | "villa" | "plot" | "commercial" | "house";
  price: number;
  currency: string;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: "sqft" | "sqm" | "acres";
  images: string[];
  featured: boolean;
  status: "available" | "sold" | "rented";
  agent: {
    name: string;
    phone: string;
    email: string;
  };
  amenities: string[];
  createdAt: string;
}

export interface PropertyFilters {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  city?: string;
  status?: string;
}
