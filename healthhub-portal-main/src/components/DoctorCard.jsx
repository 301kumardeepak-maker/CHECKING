import { Star, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, getInitials } from "@/lib/utils";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor, showBookButton = true, className }) {
  const { name, specialty, experience, rating, reviews, available, nextSlot, consultationFee } = doctor;

  return (
    <div
      className={cn(
        "flex flex-col p-6 rounded-2xl bg-card card-shadow",
        "transition-all duration-300 hover:card-shadow-lg",
        className
      )}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white text-xl font-semibold shrink-0">
          {getInitials(name)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-lg truncate">{name}</h3>
              <p className="text-sm text-muted-foreground">{specialty}</p>
            </div>
            <Badge variant={available ? "default" : "secondary"} className="shrink-0">
              {available ? "Available" : "Busy"}
            </Badge>
          </div>

          <div className="flex items-center gap-4 mt-2 text-sm">
            <div className="flex items-center gap-1 text-warning">
              <Star className="h-4 w-4 fill-current" />
              <span className="font-medium">{rating}</span>
              <span className="text-muted-foreground">({reviews})</span>
            </div>
            <span className="text-muted-foreground">{experience} yrs exp</span>
          </div>
        </div>
      </div>

      {/* Next Available Slot */}
      <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-muted/50">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm">
          <span className="text-muted-foreground">Next: </span>
          <span className="font-medium">{nextSlot}</span>
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t">
        <div>
          <span className="text-2xl font-bold text-primary">₹{consultationFee}</span>
          <span className="text-sm text-muted-foreground">/visit</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/doctor/${doctor.id}`}>Profile</Link>
          </Button>
          {showBookButton && (
            <Button size="sm" asChild>
              <Link to={`/book-appointment?doctor=${doctor.id}`}>Book</Link>
            </Button>
          )}
        </div>
      </div>
      </div>
  );
}
