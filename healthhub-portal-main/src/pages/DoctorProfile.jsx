import { useParams, Link } from "react-router-dom";
import { doctors } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/utils";
import { 
  Star, 
  Clock, 
  MapPin, 
  GraduationCap, 
  Languages, 
  Building2, 
  Calendar,
  MessageSquare,
  ThumbsUp,
  ArrowLeft
} from "lucide-react";

// Mock reviews for doctors
const mockReviews = [
  { id: 1, name: "Priya Sharma", rating: 5, date: "2024-01-10", comment: "Excellent doctor! Very thorough and caring. Explained everything clearly." },
  { id: 2, name: "Amit Verma", rating: 5, date: "2024-01-08", comment: "Best experience. Doctor listened patiently and gave proper treatment." },
  { id: 3, name: "Sneha Patel", rating: 4, date: "2024-01-05", comment: "Very professional. Wait time was a bit long but worth it." },
  { id: 4, name: "Rahul Gupta", rating: 5, date: "2024-01-02", comment: "Highly recommended! Got proper diagnosis after visiting many doctors." },
  { id: 5, name: "Kavita Iyer", rating: 5, date: "2023-12-28", comment: "Amazing doctor. Very knowledgeable and friendly staff." },
];

export default function DoctorProfile() {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === Number(id));

  if (!doctor) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Doctor Not Found</h1>
        <Button asChild>
          <Link to="/doctors">Browse Doctors</Link>
        </Button>
      </div>
    );
  }

  const averageRating = doctor.rating;

  return (
    <div className="py-8">
      <div className="container max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/doctors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Doctors
          </Link>
        </Button>

        {/* Doctor Header */}
        <div className="p-6 rounded-2xl bg-card card-shadow mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar */}
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white text-4xl font-bold shrink-0 mx-auto sm:mx-0">
              {getInitials(doctor.name)}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold">{doctor.name}</h1>
                <Badge variant={doctor.available ? "default" : "secondary"}>
                  {doctor.available ? "Available" : "Busy"}
                </Badge>
              </div>
              <p className="text-lg text-primary font-medium">{doctor.specialty}</p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="font-semibold">{averageRating}</span>
                  <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{doctor.experience} years experience</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{doctor.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  <span>{doctor.hospital}</span>
                </div>
              </div>
            </div>

            <div className="text-center sm:text-right shrink-0">
              <div className="text-3xl font-bold text-primary">₹{doctor.consultationFee}</div>
              <p className="text-sm text-muted-foreground">per consultation</p>
              <Button className="mt-4 w-full sm:w-auto" asChild>
                <Link to={`/book-appointment?doctor=${doctor.id}`}>
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* About */}
          <div className="p-6 rounded-xl bg-card card-shadow">
            <h2 className="font-semibold text-lg mb-3">About</h2>
            <p className="text-muted-foreground">{doctor.about}</p>
          </div>

          {/* Qualifications */}
          <div className="p-6 rounded-xl bg-card card-shadow">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Qualifications
            </h2>
            <p className="text-muted-foreground">{doctor.education}</p>
            
            <h3 className="font-medium mt-4 mb-2 flex items-center gap-2">
              <Languages className="h-4 w-4 text-primary" />
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {doctor.languages.map((lang) => (
                <Badge key={lang} variant="outline">{lang}</Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Next Available Slot */}
        <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Next Available Slot</p>
                <p className="font-semibold">{doctor.nextSlot}</p>
              </div>
            </div>
            <Button asChild>
              <Link to={`/book-appointment?doctor=${doctor.id}`}>Book Now</Link>
            </Button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="p-6 rounded-xl bg-card card-shadow">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Patient Reviews
            </h2>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-warning text-warning" />
              <span className="font-bold text-lg">{averageRating}</span>
              <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-4">
            {mockReviews.map((review) => (
              <div key={review.id} className="p-4 rounded-lg bg-muted/50">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-warning text-warning' : 'text-muted-foreground'}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="ghost" size="sm" className="h-7 text-xs">
                    <ThumbsUp className="h-3 w-3 mr-1" />
                    Helpful
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Button variant="outline">Load More Reviews</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
