import { getPropertyById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPin, Bed, Bath, Square, Check, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function PropertyPage({ params }: Props) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg border">
              <Image 
                src={property.images[0] || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"} 
                alt={property.title} 
                fill 
                className="object-cover" 
              />
            </div>
            {property.images.length > 1 && (
              <div className="grid grid-cols-2 gap-4 mt-4">
                {property.images.slice(1).map((img, i) => (
                  <div key={i} className="relative h-40 rounded-xl overflow-hidden shadow border">
                    <Image src={img} alt={`${property.title} - Image ${i + 2}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">{property.type}</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">{property.status}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{property.title}</h1>
            <p className="text-3xl text-primary font-bold mb-6">${property.price.toLocaleString()}</p>
            
            <div className="flex items-center text-muted-foreground mb-8 text-lg">
              <MapPin className="w-5 h-5 mr-2 shrink-0" />
              <span>{property.location}, {property.city}</span>
            </div>

            <div className="flex flex-wrap gap-6 mb-8 border-y py-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bed className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{property.bedrooms}</div>
                  <div className="text-sm text-muted-foreground leading-none">Beds</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bath className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{property.bathrooms}</div>
                  <div className="text-sm text-muted-foreground leading-none">Baths</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Square className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{property.area}</div>
                  <div className="text-sm text-muted-foreground leading-none">{property.areaUnit}</div>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{property.description}</p>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 gap-y-4">
                {property.amenities.map(a => (
                  <div key={a} className="flex items-center">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-3 shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-lg">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-card rounded-xl border shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Contact Agent</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1">
                  <p className="font-bold text-xl mb-1">{property.agent.name}</p>
                  <p className="text-muted-foreground text-sm">Listed Agent</p>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5" />
                  <span>{property.agent.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-5 h-5" />
                  <span>{property.agent.email}</span>
                </div>
              </div>
              <Button size="lg" className="w-full text-lg h-14">Request Details</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
