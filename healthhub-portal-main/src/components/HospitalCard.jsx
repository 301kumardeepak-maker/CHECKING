import { Star, Phone, MapPin, Clock, Ambulance } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function HospitalCard({ hospital, className }) {
  const { name, type, address, distance, rating, beds, emergency, specialties, phone, openNow } = hospital;

  return (
    <div
      className={cn(
        "flex flex-col p-6 rounded-2xl bg-card card-shadow",
        "transition-all duration-300 hover:card-shadow-lg",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg">{name}</h3>
            {emergency && (
              <Badge variant="destructive" className="text-xs">
                <Ambulance className="h-3 w-3 mr-1" />
                24/7
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{type}</p>
        </div>
        <Badge variant={openNow ? "default" : "secondary"}>
          {openNow ? "Open Now" : "Closed"}
        </Badge>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="text-muted-foreground truncate">{address}</span>
          <Badge variant="outline" className="ml-auto shrink-0">{distance}</Badge>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-warning">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-medium">{rating}</span>
          </div>
          <span className="text-muted-foreground">{beds} beds</span>
        </div>
      </div>

      {/* Specialties */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {specialties.slice(0, 3).map((specialty) => (
          <Badge key={specialty} variant="secondary" className="text-xs">
            {specialty}
          </Badge>
        ))}
        {specialties.length > 3 && (
          <Badge variant="secondary" className="text-xs">
            +{specialties.length - 3} more
          </Badge>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t">
        <Button variant="outline" className="flex-1 gap-2" asChild>
          <a href={`tel:${phone}`}>
            <Phone className="h-4 w-4" />
            Call
          </a>
        </Button>
        <Button className="flex-1 gap-2">
          <MapPin className="h-4 w-4" />
          Directions
        </Button>
      </div>
    </div>
  );
}
