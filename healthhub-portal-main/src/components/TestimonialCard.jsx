import { Star } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";

export default function TestimonialCard({ name, role, content, rating, className }) {
  return (
    <div
      className={cn(
        "flex flex-col p-6 rounded-2xl bg-card card-shadow",
        "transition-all duration-300 hover:card-shadow-lg",
        className
      )}
    >
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-5 w-5",
              i < rating ? "text-warning fill-warning" : "text-muted"
            )}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-muted-foreground leading-relaxed flex-1">"{content}"</p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6 pt-4 border-t">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
          {getInitials(name)}
        </div>
        <div>
          <p className="font-medium text-sm">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}
