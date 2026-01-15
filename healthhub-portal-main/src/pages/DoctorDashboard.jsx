import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { appointments as allAppointments } from "@/data/mockData";
import {
  Users,
  Calendar,
  Clock,
  TrendingUp,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";
import { cn, formatDate, formatTime } from "@/lib/utils";

const statsCards = [
  { label: "Total Patients", value: "1,234", icon: Users, change: "+12%", color: "primary" },
  { label: "Today's Appointments", value: "8", icon: Calendar, change: "+2", color: "secondary" },
  { label: "Pending Requests", value: "5", icon: Clock, change: "-3", color: "warning" },
  { label: "Completed This Week", value: "42", icon: TrendingUp, change: "+18%", color: "success" },
];

const statusColors = {
  confirmed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [isAvailable, setIsAvailable] = useState(true);
  const [appointments, setAppointments] = useState(allAppointments);

  const handleStatusChange = (id, newStatus) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: newStatus } : apt))
    );
  };

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Good morning, <span className="text-primary">{user?.name || "Doctor"}</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              {user?.specialty || "Specialist"} • Here's your schedule for today
            </p>
          </div>
          
          {/* Availability Toggle */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card card-shadow">
            <div>
              <Label htmlFor="availability" className="font-medium">Availability Status</Label>
              <p className="text-sm text-muted-foreground">
                {isAvailable ? "Accepting new appointments" : "Not accepting appointments"}
              </p>
            </div>
            <Switch
              id="availability"
              checked={isAvailable}
              onCheckedChange={setIsAvailable}
            />
            <Badge variant={isAvailable ? "default" : "secondary"}>
              {isAvailable ? "Available" : "Busy"}
            </Badge>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statsCards.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-xl bg-card card-shadow"
            >
              <div className="flex items-start justify-between">
                <div className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl",
                  stat.color === "primary" && "bg-primary/10",
                  stat.color === "secondary" && "bg-secondary/10",
                  stat.color === "warning" && "bg-warning/10",
                  stat.color === "success" && "bg-success/10"
                )}>
                  <stat.icon className={cn(
                    "h-6 w-6",
                    stat.color === "primary" && "text-primary",
                    stat.color === "secondary" && "text-secondary",
                    stat.color === "warning" && "text-warning",
                    stat.color === "success" && "text-success"
                  )} />
                </div>
                <Badge variant="outline" className="text-xs">
                  {stat.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold mt-4">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Appointments Table */}
        <div className="rounded-xl bg-card card-shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">Appointment Requests</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your upcoming appointments and patient requests
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-medium">
                          JD
                        </div>
                        <div>
                          <p className="font-medium">John Doe</p>
                          <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{appointment.type}</TableCell>
                    <TableCell>{formatDate(appointment.date)}</TableCell>
                    <TableCell>{formatTime(appointment.time)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn("capitalize", statusColors[appointment.status])}>
                        {appointment.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {appointment.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="gap-1 text-success hover:text-success"
                              onClick={() => handleStatusChange(appointment.id, "confirmed")}
                            >
                              <CheckCircle className="h-4 w-4" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="gap-1 text-destructive hover:text-destructive"
                              onClick={() => handleStatusChange(appointment.id, "cancelled")}
                            >
                              <XCircle className="h-4 w-4" />
                              Decline
                            </Button>
                          </>
                        )}
                        {appointment.status === "confirmed" && (
                          <Button size="sm" variant="outline" className="gap-1">
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {appointments.length === 0 && (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="font-medium">No appointments yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Your upcoming appointments will appear here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
