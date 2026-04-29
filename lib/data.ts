import { Property } from "@/types/property";

export const properties: Property[] = [
  {
    id: "1",
    title: "Modern Villa with Pool",
    description: "Stunning modern villa featuring a private pool, lush gardens, and panoramic city views. This luxurious property offers 4 bedrooms, 3 bathrooms, and a spacious open-plan living area perfect for entertaining.",
    type: "villa",
    price: 2500000,
    currency: "USD",
    location: "123 Luxury Lane",
    city: "New York",
    bedrooms: 4,
    bathrooms: 3,
    area: 3500,
    areaUnit: "sqft",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-e32c1ee2ac97?w=800&q=80",
    ],
    featured: true,
    status: "available",
    agent: {
      name: "Sarah Johnson",
      phone: "+1 (555) 123-4567",
      email: "sarah@mongoproperty.com",
    },
    amenities: ["Pool", "Garden", "Smart Home", "Garage", "Central Heating"],
    createdAt: "2025-03-15",
  },
  {
    id: "2",
    title: "Downtown Apartment",
    description: "Elegant apartment in the heart of downtown with floor-to-ceiling windows offering breathtaking views. Features modern finishes, a gourmet kitchen, and access to premium amenities.",
    type: "apartment",
    price: 850000,
    currency: "USD",
    location: "456 City Center Blvd",
    city: "New York",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    areaUnit: "sqft",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    featured: true,
    status: "available",
    agent: {
      name: "Mike Chen",
      phone: "+1 (555) 987-6543",
      email: "mike@mongoproperty.com",
    },
    amenities: ["Gym", "Concierge", "Parking", "Rooftop Terrace", "24/7 Security"],
    createdAt: "2025-03-10",
  },
  {
    id: "3",
    title: "Suburban Family Home",
    description: "Spacious family home in a quiet suburban neighborhood. Large backyard, finished basement, and close to top schools. Perfect for families looking for space and comfort.",
    type: "house",
    price: 650000,
    currency: "USD",
    location: "789 Oak Street",
    city: "Jersey City",
    bedrooms: 5,
    bathrooms: 3,
    area: 2800,
    areaUnit: "sqft",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    featured: true,
    status: "available",
    agent: {
      name: "Emily Davis",
      phone: "+1 (555) 456-7890",
      email: "emily@mongoproperty.com",
    },
    amenities: ["Backyard", "Basement", "Near Schools", "Quiet Neighborhood", "Garage"],
    createdAt: "2025-03-05",
  },
  {
    id: "4",
    title: "Commercial Office Space",
    description: "Prime commercial space in bustling business district. High foot traffic area with modern infrastructure. Ideal for offices, startups, or retail.",
    type: "commercial",
    price: 5000000,
    currency: "USD",
    location: "100 Business Ave",
    city: "Manhattan",
    bedrooms: 0,
    bathrooms: 2,
    area: 5000,
    areaUnit: "sqft",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    ],
    featured: false,
    status: "available",
    agent: {
      name: "David Kim",
      phone: "+1 (555) 234-5678",
      email: "david@mongoproperty.com",
    },
    amenities: ["High Speed Internet", "Meeting Rooms", "Parking", "Access Control"],
    createdAt: "2025-02-28",
  },
  {
    id: "5",
    title: "Luxury Penthouse",
    description: "Exclusive top-floor penthouse with 360-degree views, private elevator, and a wrap-around terrace. Ultimate luxury living with premium finishes throughout.",
    type: "apartment",
    price: 8500000,
    currency: "USD",
    location: "200 Skyline Tower",
    city: "New York",
    bedrooms: 3,
    bathrooms: 3.5,
    area: 4500,
    areaUnit: "sqft",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    featured: true,
    status: "available",
    agent: {
      name: "Sarah Johnson",
      phone: "+1 (555) 123-4567",
      email: "sarah@mongoproperty.com",
    },
    amenities: ["Private Elevator", "Terrace", "Smart Home", "Wine Cellar", "Concierge"],
    createdAt: "2025-03-01",
  },
];

export const cities = ["New York", "Jersey City", "Manhattan", "Brooklyn", "Queens"];
export const propertyTypes = ["apartment", "villa", "plot", "commercial", "house"];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function filterProperties(filters: {
  type?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
}): Property[] {
  return properties.filter((property) => {
    if (filters.type && property.type !== filters.type) return false;
    if (filters.city && property.city !== filters.city) return false;
    if (filters.minPrice && property.price < filters.minPrice) return false;
    if (filters.maxPrice && property.price > filters.maxPrice) return false;
    if (filters.bedrooms && property.bedrooms < filters.bedrooms) return false;
    return true;
  });
}
