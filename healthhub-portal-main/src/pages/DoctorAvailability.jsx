import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DoctorCard from "@/components/DoctorCard";
import { doctors, specialties } from "@/data/mockData";
import { Search, Filter } from "lucide-react";

export default function DoctorAvailability() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All Specialties");

  const filtered = doctors.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialty = specialty === "All Specialties" || d.specialty === specialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="py-8">
      <div className="container">
        <h1 className="text-3xl font-bold mb-2">Find Doctors</h1>
        <p className="text-muted-foreground mb-8">Browse our certified specialists and book appointments</p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search doctors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={specialty} onValueChange={setSpecialty}>
            <SelectTrigger className="w-full sm:w-[200px]"><Filter className="h-4 w-4 mr-2" /><SelectValue /></SelectTrigger>
            <SelectContent>{specialties.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}
        </div>
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No doctors found matching your criteria.</p>}
      </div>
    </div>
  );
}
