import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AppointmentCard from "@/components/AppointmentCard";
import { appointments, medicalRecords } from "@/data/mockData";
import {
  Calendar,
  FileText,
  Stethoscope,
  Brain,
  AlertCircle,
  Clock,
  ChevronRight,
  Activity,
  Heart,
  Droplets,
} from "lucide-react";
import { cn } from "@/lib/utils";

const quickActions = [
  {
    title: "Book Appointment",
    description: "Schedule a visit with a doctor",
    icon: Calendar,
    href: "/book-appointment",
    color: "primary",
  },
  {
    title: "Find Doctors",
    description: "Browse available specialists",
    icon: Stethoscope,
    href: "/doctors",
    color: "secondary",
  },
  {
    title: "Symptom Checker",
    description: "AI-powered health guidance",
    icon: Brain,
    href: "/symptom-checker",
    color: "primary",
  },
  {
    title: "Medical Records",
    description: "View your health history",
    icon: FileText,
    href: "/medical-records",
    color: "secondary",
  },
];

const healthMetrics = [
  { label: "Heart Rate", value: "72", unit: "bpm", icon: Heart, status: "normal" },
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", icon: Activity, status: "normal" },
  { label: "Blood Sugar", value: "95", unit: "mg/dL", icon: Droplets, status: "normal" },
];

export default function PatientDashboard() {
  const { user } = useAuth();
  const upcomingAppointments = appointments.filter((a) => a.status !== "completed").slice(0, 3);
  const recentRecords = medicalRecords.slice(0, 3);

  return (
    <div className="py-8">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back, <span className="text-primary">{user?.name?.split(" ")[0] || "Patient"}</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's an overview of your health activities
            </p>
          </div>
          <Button asChild className="gap-2 shrink-0">
            <Link to="/book-appointment">
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>

        {/* Emergency Banner */}
        <Link
          to="/emergency"
          className="flex items-center justify-between p-4 mb-8 rounded-xl bg-emergency/10 border border-emergency/20 hover:bg-emergency/15 transition-colors"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="h-6 w-6 text-emergency" />
            <div>
              <p className="font-medium text-emergency">Emergency SOS</p>
              <p className="text-sm text-muted-foreground">Quick access to emergency services</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-emergency" />
        </Link>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              to={action.href}
              className={cn(
                "flex flex-col p-5 rounded-xl bg-card card-shadow",
                "transition-all duration-300 hover:card-shadow-lg hover:-translate-y-1"
              )}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${
                action.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
              }`}>
                <action.icon className={`h-6 w-6 ${
                  action.color === "primary" ? "text-primary" : "text-secondary"
                }`} />
              </div>
              <h3 className="font-semibold">{action.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{action.description}</p>
            </Link>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/patient/appointments" className="gap-1">
                    View All <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              {upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 rounded-xl border border-dashed text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <p className="font-medium">No upcoming appointments</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Schedule your next visit with a doctor
                  </p>
                  <Button variant="outline" className="mt-4" asChild>
                    <Link to="/book-appointment">Book Now</Link>
                  </Button>
                </div>
              )}
            </section>

            {/* Recent Medical Records */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Recent Medical Records</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/medical-records" className="gap-1">
                    View All <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="space-y-3">
                {recentRecords.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/30 transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{record.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {record.date} • {record.doctor}
                      </p>
                    </div>
                    <Badge variant={record.status === "Normal" ? "secondary" : "outline"}>
                      {record.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Metrics */}
            <section className="p-6 rounded-xl bg-card card-shadow">
              <h3 className="font-semibold mb-4">Health Metrics</h3>
              <div className="space-y-4">
                {healthMetrics.map((metric) => (
                  <div key={metric.label} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                      <metric.icon className="h-5 w-5 text-success" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <p className="font-semibold">
                        {metric.value} <span className="text-sm font-normal text-muted-foreground">{metric.unit}</span>
                      </p>
                    </div>
                    <Badge variant="secondary" className="bg-success/10 text-success">
                      {metric.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Last updated: Today, 9:00 AM
              </p>
            </section>

            {/* Medical ID */}
            <section className="p-6 rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
              <h3 className="font-semibold mb-4">Medical ID</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Blood Type</span>
                  <span className="font-medium">{user?.bloodType || "O+"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Allergies</span>
                  <span className="font-medium">{user?.allergies?.join(", ") || "Penicillin"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Emergency Contact</span>
                  <span className="font-medium">{user?.emergencyContact?.name || "Jane Doe"}</span>
                </div>
              </div>
              <Button variant="secondary" size="sm" className="w-full mt-4" asChild>
                <Link to="/emergency">View Full ID</Link>
              </Button>
            </section>

            {/* Quick Links */}
            <section className="p-6 rounded-xl bg-card card-shadow">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  to="/hospitals"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">Find Nearby Hospitals</span>
                </Link>
                <Link
                  to="/schemes"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">Government Schemes</span>
                </Link>
                <Link
                  to="/symptom-checker"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <Brain className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">AI Symptom Checker</span>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
