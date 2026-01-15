import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User } from "lucide-react";
import { cn, formatDate, formatTime } from "@/lib/utils";

const statusColors = {
  confirmed: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function AppointmentCard({ appointment, showActions = true, className }) {
  const { doctorName, specialty, date, time, status, type, notes } = appointment;

  return (
    <div
      className={cn(
        "flex flex-col p-5 rounded-xl bg-card border",
        "transition-all duration-200 hover:border-primary/30",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-semibold">{doctorName}</h4>
          <p className="text-sm text-muted-foreground">{specialty}</p>
        </div>
        <Badge variant="outline" className={cn("capitalize", statusColors[status])}>
          {status}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{formatDate(date)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>{formatTime(time)}</span>
        </div>
      </div>

      {type && (
        <div className="flex items-center gap-2 mt-3 text-sm">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{type}</span>
        </div>
      )}

      {notes && (
        <p className="mt-3 text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-3">
          {notes}
        </p>
      )}

      {showActions && status === "confirmed" && (
        <div className="flex gap-2 mt-4 pt-4 border-t">
          <Button variant="outline" size="sm" className="flex-1">
            Reschedule
          </Button>
          <Button variant="destructive" size="sm" className="flex-1">
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
