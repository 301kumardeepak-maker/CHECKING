import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import StatCard from "@/components/StatCard";
import TestimonialCard from "@/components/TestimonialCard";
import DoctorCard from "@/components/DoctorCard";
import { features, stats, testimonials, doctors } from "@/data/mockData";
import {
  Calendar,
  Award,
  FileText,
  Brain,
  AlertCircle,
  Shield,
  UserCheck,
  Users,
  Building2,
  MapPin,
  ArrowRight,
  Heart,
  Stethoscope,
  Clock,
} from "lucide-react";

const iconMap = {
  Calendar,
  Award,
  FileText,
  Brain,
  AlertCircle,
  Shield,
  UserCheck,
  Users,
  Building2,
  MapPin,
};

export default function Home() {
  const featuredDoctors = doctors.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Heart className="h-4 w-4" />
                Your Health, Our Priority
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Quality Healthcare
                <span className="text-primary"> Accessible </span>
                to Everyone
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg">
                Book appointments with certified doctors, manage your medical records, 
                and access emergency services—all in one trusted platform.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/book-appointment">
                    <Calendar className="h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="gap-2">
                  <Link to="/doctors">
                    <Stethoscope className="h-5 w-5" />
                    Find Doctors
                  </Link>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Doctors</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">50K+</p>
                  <p className="text-sm text-muted-foreground">Patients</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">100+</p>
                  <p className="text-sm text-muted-foreground">Hospitals</p>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Main circle */}
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-card card-shadow flex items-center justify-center">
                      <Stethoscope className="h-20 w-20 text-primary" />
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 right-8 p-4 rounded-xl bg-card card-shadow animate-float">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
                <div className="absolute bottom-8 -left-4 p-4 rounded-xl bg-card card-shadow animate-float" style={{ animationDelay: "1s" }}>
                  <Heart className="h-8 w-8 text-emergency" />
                </div>
                <div className="absolute top-1/2 -right-8 p-4 rounded-xl bg-card card-shadow animate-float" style={{ animationDelay: "2s" }}>
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for Your Health
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare services designed to make your medical journey seamless and stress-free.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={iconMap[feature.icon]}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                icon={iconMap[stat.icon]}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Top-Rated Doctors
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Consult with our certified specialists who are committed to providing the best care.
              </p>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex gap-2">
              <Link to="/doctors">
                View All Doctors
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" asChild className="gap-2">
              <Link to="/doctors">
                View All Doctors
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Patients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by thousands of patients for quality healthcare services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                role={testimonial.role}
                content={testimonial.content}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Join thousands of patients who trust MediCare Plus for their healthcare needs. 
            Book your first appointment today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/register">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
              <Link to="/symptom-checker">Try Symptom Checker</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-8 bg-emergency/10 border-y border-emergency/20">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
            <AlertCircle className="h-8 w-8 text-emergency shrink-0" />
            <div>
              <p className="font-semibold text-emergency">Medical Emergency?</p>
              <p className="text-sm text-muted-foreground">
                Call <span className="font-bold text-emergency">108</span> or use our{" "}
                <Link to="/emergency" className="text-primary hover:underline font-medium">
                  Emergency SOS
                </Link>{" "}
                feature for immediate assistance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
