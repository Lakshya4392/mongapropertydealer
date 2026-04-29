"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PropertyFiltersProps {
  filters: {
    type: string;
    city: string;
    minPrice: string;
    maxPrice: string;
    bedrooms: string;
    status: string;
  };
  setFilters: (filters: any) => void;
  cities: string[];
  propertyTypes: string[];
  onClear: () => void;
  hasActiveFilters: boolean;
}

export function PropertyFilters({
  filters,
  setFilters,
  cities,
  propertyTypes,
  onClear,
  hasActiveFilters,
}: PropertyFiltersProps) {
  return (
    <div className="bg-card rounded-lg border p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear} className="h-8 text-sm">
            Clear all
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="type">Property Type</Label>
          <select
            id="type"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">All Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type} className="capitalize">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="city">City</Label>
          <select
            id="city"
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="minPrice">Min Price</Label>
          <Input
            id="minPrice"
            type="number"
            placeholder="No minimum"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="maxPrice">Max Price</Label>
          <Input
            id="maxPrice"
            type="number"
            placeholder="No maximum"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="bedrooms">Min Bedrooms</Label>
          <select
            id="bedrooms"
            value={filters.bedrooms}
            onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
            className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="w-full mt-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
          </select>
        </div>
      </div>
    </div>
  );
}
