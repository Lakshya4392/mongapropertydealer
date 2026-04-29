"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { PropertyGrid } from "@/components/property/property-grid";
import { PropertyFilters } from "@/components/property/property-filters";
import { Button } from "@/components/ui/button";
import { properties, cities, propertyTypes } from "@/lib/data";
import { SlidersHorizontal } from "lucide-react";

function PropertiesContent() {
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: searchParams.get("type") || "",
    city: searchParams.get("city") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    status: "available",
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (filters.type && property.type !== filters.type) return false;
      if (filters.city && property.city !== filters.city) return false;
      if (filters.minPrice && property.price < parseInt(filters.minPrice)) return false;
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) return false;
      if (filters.bedrooms && property.bedrooms < parseInt(filters.bedrooms)) return false;
      if (filters.status && property.status !== filters.status) return false;
      return true;
    });
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      type: "",
      city: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      status: "available",
    });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v && v !== "");

  return (
    <div className="min-h-screen bg-muted/20">
      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Properties</h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Browse our extensive collection of premium properties. Use filters to find exactly what you&apos;re looking for.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
          <p className="text-sm text-muted-foreground">
            Showing {filteredProperties.length} of {properties.length} properties
          </p>
        </div>

        <div className={`lg:flex gap-8 ${showFilters ? "block" : ""}`}>
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? "mb-6" : "hidden lg:block"}`}>
            <PropertyFilters
              filters={filters}
              setFilters={setFilters}
              cities={cities}
              propertyTypes={propertyTypes}
              onClear={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>

          <div className="flex-1">
            {filteredProperties.length > 0 ? (
              <PropertyGrid properties={filteredProperties} />
            ) : (
              <div className="text-center py-16 bg-card rounded-lg border">
                <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to see more results.
                </p>
                {hasActiveFilters && (
                  <Button onClick={clearFilters}>Clear Filters</Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-16 text-center text-lg">Loading properties...</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
