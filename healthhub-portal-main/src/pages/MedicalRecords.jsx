import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { medicalRecords } from "@/data/mockData";
import { FileText, Download, Calendar, User } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function MedicalRecords() {
  return (
    <div className="py-8">
      <div className="container">
        <h1 className="text-3xl font-bold mb-2">Medical Records</h1>
        <p className="text-muted-foreground mb-8">Access your complete medical history</p>

        <div className="space-y-4">
          {medicalRecords.map((record) => (
            <div key={record.id} className="flex items-center gap-4 p-5 rounded-xl bg-card card-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold truncate">{record.title}</h3>
                  <Badge variant="outline">{record.type}</Badge>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(record.date)}</span>
                  <span className="flex items-center gap-1"><User className="h-4 w-4" />{record.doctor}</span>
                </div>
              </div>
              <Badge variant={record.status === "Normal" ? "secondary" : record.status === "Active" ? "default" : "outline"}>{record.status}</Badge>
              <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Download</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
