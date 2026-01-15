import { Button } from "@/components/ui/button";
import { emergencyContacts, hospitals } from "@/data/mockData";
import { Phone, MapPin, Ambulance, Shield, Flame, Heart, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = { Ambulance, Shield, Flame, Heart };

export default function EmergencySOS() {
  const nearbyHospitals = hospitals.filter((h) => h.emergency).slice(0, 3);

  return (
    <div className="py-8">
      <div className="container max-w-3xl">
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emergency mx-auto">
              <AlertCircle className="h-10 w-10 text-white" />
            </div>
            <span className="absolute inset-0 rounded-full bg-emergency animate-pulse-ring" />
          </div>
          <h1 className="text-3xl font-bold mt-6 mb-2">Emergency SOS</h1>
          <p className="text-muted-foreground">Quick access to emergency services</p>
        </div>

        {/* Emergency Contacts */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {emergencyContacts.map((contact) => {
            const Icon = iconMap[contact.icon];
            return (
              <a key={contact.name} href={`tel:${contact.number}`} className={cn(
                "flex flex-col items-center gap-3 p-6 rounded-xl card-shadow transition-all hover:scale-105",
                contact.color === "emergency" ? "bg-emergency text-white" : contact.color === "primary" ? "bg-primary text-white" : contact.color === "warning" ? "bg-warning text-white" : "bg-secondary text-white"
              )}>
                <Icon className="h-8 w-8" />
                <div className="text-center">
                  <p className="font-semibold">{contact.name}</p>
                  <p className="text-2xl font-bold">{contact.number}</p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Nearby Hospitals */}
        <div className="p-6 rounded-xl bg-card card-shadow">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />Nearby Emergency Hospitals
          </h2>
          <div className="space-y-4">
            {nearbyHospitals.map((hospital) => (
              <div key={hospital.id} className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium">{hospital.name}</p>
                  <p className="text-sm text-muted-foreground">{hospital.distance} away • {hospital.address}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild><a href={`tel:${hospital.phone}`}><Phone className="h-4 w-4" /></a></Button>
                  <Button size="sm"><MapPin className="h-4 w-4 mr-1" />Directions</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
