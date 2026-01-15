import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SOSButton() {
  return (
    <Link
      to="/emergency"
      className={cn(
        "fixed bottom-6 right-6 z-50",
        "flex h-14 w-14 items-center justify-center",
        "rounded-full bg-emergency text-emergency-foreground",
        "shadow-lg hover:shadow-xl transition-all duration-300",
        "hover:scale-110 active:scale-95",
        "md:hidden" // Only show on mobile, desktop has navbar button
      )}
      aria-label="Emergency SOS"
    >
      {/* Pulse ring animation */}
      <span className="absolute inset-0 rounded-full bg-emergency animate-pulse-ring" />
      <AlertCircle className="h-7 w-7 relative z-10" />
    </Link>
  );
}
