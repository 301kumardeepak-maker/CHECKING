import { useState } from "react";
import { Input } from "@/components/ui/input";
import HospitalCard from "@/components/HospitalCard";
import { hospitals } from "@/data/mockData";
import { Search, MapPin } from "lucide-react";

export default function SearchHospitals() {
  const [search, setSearch] = useState("");
  const filtered = hospitals.filter((h) => h.name.toLowerCase().includes(search.toLowerCase()) || h.type.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="py-8">
      <div className="container">
        <h1 className="text-3xl font-bold mb-2">Find Hospitals</h1>
        <p className="text-muted-foreground mb-8">Locate nearby hospitals and medical centers</p>

        <div className="relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search hospitals..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hospital) => <HospitalCard key={hospital.id} hospital={hospital} />)}
        </div>
      </div>
    </div>
  );
}
