import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { doctors, hospitals, specialties, timeSlots, locations } from "@/data/mockData";
import { cn, getInitials } from "@/lib/utils";
import { MapPin, Building2, Check, ArrowLeft, ArrowRight, Star, Search, User } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import BookingReceipt from "@/components/BookingReceipt";

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const preselectedDoctor = searchParams.get("doctor");
  const { user } = useAuth();
  
  const [step, setStep] = useState(1);
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(preselectedDoctor ? Number(preselectedDoctor) : null);
  const [date, setDate] = useState(undefined);
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [bookingData, setBookingData] = useState(null);

  // Filter locations based on search
  const filteredLocations = useMemo(() => {
    if (!locationSearch.trim()) return locations;
    const search = locationSearch.toLowerCase();
    return locations.filter(
      (loc) => 
        loc.name.toLowerCase().includes(search) || 
        loc.state.toLowerCase().includes(search)
    );
  }, [locationSearch]);

  // Filter doctors by location first, then by specialty
  const filteredDoctors = doctors.filter((d) => {
    const locationMatch = selectedLocation ? d.location === selectedLocation : true;
    const specialtyMatch = specialty && specialty !== "All Specialties" ? d.specialty === specialty : true;
    return locationMatch && specialtyMatch;
  });

  // Filter hospitals by location
  const filteredHospitals = selectedLocation 
    ? hospitals.filter((h) => h.location === selectedLocation)
    : hospitals;

  const generateBookingId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `MCP${timestamp}${random}`;
  };

  const handleConfirm = () => {
    const doctor = doctors.find((d) => d.id === selectedDoctor);
    if (!doctor) return;

    const booking = {
      bookingId: generateBookingId(),
      patientName: user?.name || "Guest Patient",
      doctorName: doctor.name,
      specialty: doctor.specialty,
      hospital: doctor.hospital,
      location: selectedLocation,
      date: date?.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      time: time,
      reason: reason,
      fee: doctor.consultationFee,
    };

    setBookingData(booking);
    toast.success("Appointment Booked!", { description: "You will receive a confirmation SMS and email shortly." });
    setStep(5);
  };

  const handleBookAnother = () => {
    setStep(1);
    setSelectedLocation("");
    setLocationSearch("");
    setSelectedDoctor(null);
    setDate(undefined);
    setTime("");
    setSpecialty("");
    setReason("");
    setBookingData(null);
  };

  const doctor = doctors.find((d) => d.id === selectedDoctor);
  const stepLabels = ["Select Location", "Select Doctor", "Choose Date & Time", "Confirm"];

  return (
    <div className="py-8">
      <div className="container max-w-4xl">
        <h1 className="text-3xl font-bold mb-2">Book OPD Appointment</h1>
        <p className="text-muted-foreground mb-8">Schedule a visit with our certified doctors in your city</p>

        {/* Steps */}
        {step < 5 && (
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex items-center">
                <div className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium shrink-0",
                  step > i + 1 ? "bg-primary text-primary-foreground" : step === i + 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}>
                  {step > i + 1 ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={cn("ml-2 text-sm whitespace-nowrap", step === i + 1 ? "font-medium" : "text-muted-foreground")}>{label}</span>
                {i < stepLabels.length - 1 && <div className="w-8 h-px bg-border mx-2" />}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Select Location */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card card-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Select Your City</h3>
                  <p className="text-sm text-muted-foreground">Choose your location to find nearby doctors and hospitals</p>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search city or state..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
                {filteredLocations.map((loc) => (
                  <div
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc.name)}
                    className={cn(
                      "p-4 rounded-xl border-2 cursor-pointer transition-all text-center",
                      selectedLocation === loc.name 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    )}
                  >
                    <MapPin className={cn(
                      "h-5 w-5 mx-auto mb-2",
                      selectedLocation === loc.name ? "text-primary" : "text-muted-foreground"
                    )} />
                    <p className="font-medium text-sm">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">{loc.state}</p>
                  </div>
                ))}
                {filteredLocations.length === 0 && (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No cities found matching "{locationSearch}"
                  </div>
                )}
              </div>
            </div>

            {/* Show hospitals in selected location */}
            {selectedLocation && (
              <div className="p-6 rounded-xl bg-card card-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Hospitals in {selectedLocation}</h3>
                  <span className="text-sm text-muted-foreground">({filteredHospitals.length} available)</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {filteredHospitals.slice(0, 4).map((hospital) => (
                    <div key={hospital.id} className="p-3 rounded-lg border bg-muted/30">
                      <p className="font-medium text-sm">{hospital.name}</p>
                      <p className="text-xs text-muted-foreground">{hospital.type}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-warning text-warning" />
                        <span className="text-xs">{hospital.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button onClick={() => setStep(2)} disabled={!selectedLocation} className="w-full">
              Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Step 2: Select Doctor */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">Showing doctors in <strong>{selectedLocation}</strong></span>
              <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="ml-auto text-xs">
                Change Location
              </Button>
            </div>

            <Select value={specialty} onValueChange={setSpecialty}>
              <SelectTrigger><SelectValue placeholder="Filter by specialty" /></SelectTrigger>
              <SelectContent>
                {specialties.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>

            {filteredDoctors.filter(d => d.available).length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No available doctors found in {selectedLocation} for the selected specialty.</p>
                <Button variant="outline" onClick={() => setSpecialty("")} className="mt-4">Clear Filters</Button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {filteredDoctors.filter(d => d.available).map((doc) => (
                  <div key={doc.id} onClick={() => setSelectedDoctor(doc.id)} className={cn(
                    "p-4 rounded-xl border-2 cursor-pointer transition-all",
                    selectedDoctor === doc.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  )}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white font-semibold">
                        {getInitials(doc.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">{doc.specialty}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                        <span>{doc.rating}</span>
                      </div>
                      <span className="text-muted-foreground truncate max-w-[120px]">{doc.hospital}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-semibold text-primary">₹{doc.consultationFee}</span>
                      <Link 
                        to={`/doctor/${doc.id}`} 
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        <User className="h-3 w-3" />
                        View Profile
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>
              <Button onClick={() => setStep(3)} disabled={!selectedDoctor} className="flex-1">Continue <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-card card-shadow">
                <Label className="mb-3 block">Select Date</Label>
                <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date()} className="rounded-md border" />
              </div>
              <div className="p-4 rounded-xl bg-card card-shadow">
                <Label className="mb-3 block">Select Time</Label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <Button key={slot} variant={time === slot ? "default" : "outline"} size="sm" onClick={() => setTime(slot)}>{slot}</Button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Reason for Visit (optional)</Label>
              <Input placeholder="Brief description..." value={reason} onChange={(e) => setReason(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)}><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>
              <Button onClick={() => setStep(4)} disabled={!date || !time} className="flex-1">Continue <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && doctor && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card card-shadow space-y-4">
              <h3 className="font-semibold text-lg">Appointment Summary</h3>
              <div className="grid gap-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span className="font-medium">{selectedLocation}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Doctor</span><span className="font-medium">{doctor.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Specialty</span><span>{doctor.specialty}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Hospital</span><span>{doctor.hospital}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span>{date?.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span>{time}</span></div>
                {reason && <div className="flex justify-between"><span className="text-muted-foreground">Reason</span><span>{reason}</span></div>}
                <div className="flex justify-between border-t pt-3"><span className="text-muted-foreground">Consultation Fee</span><span className="font-bold text-primary">₹{doctor.consultationFee}</span></div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(3)}><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>
              <Button onClick={handleConfirm} className="flex-1">Confirm Booking</Button>
            </div>
          </div>
        )}

        {/* Step 5: Receipt */}
        {step === 5 && bookingData && (
          <BookingReceipt booking={bookingData} onBookAnother={handleBookAnother} />
        )}
      </div>
    </div>
  );
}
