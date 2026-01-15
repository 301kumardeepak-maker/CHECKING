import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { commonSymptoms, symptomSpecialistMapping, doctors } from "@/data/mockData";
import { Brain, Send, AlertTriangle, Stethoscope, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);

  const analyzeSymptoms = () => {
    const input = symptoms.toLowerCase();
    let matched = null;
    for (const [symptom, data] of Object.entries(symptomSpecialistMapping)) {
      if (input.includes(symptom)) { matched = { symptom, ...data }; break; }
    }
    setResult(matched || { specialist: "General Physician", urgency: "low", description: "We recommend consulting a general physician for an initial evaluation." });
  };

  const suggestedDoctor = result ? doctors.find((d) => d.specialty === result.specialist) : null;

  return (
    <div className="py-8">
      <div className="container max-w-3xl">
        <div className="text-center mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto mb-4">
            <Brain className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2">AI Symptom Checker</h1>
          <p className="text-muted-foreground">Describe your symptoms and get guidance on which specialist to consult</p>
        </div>

        <div className="p-6 rounded-xl bg-card card-shadow mb-6">
          <div className="flex gap-2 flex-wrap mb-4">
            {commonSymptoms.slice(0, 6).map((s) => (
              <Badge key={s} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground" onClick={() => setSymptoms(s)}>{s}</Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input placeholder="Describe your symptoms..." value={symptoms} onChange={(e) => setSymptoms(e.target.value)} onKeyDown={(e) => e.key === "Enter" && analyzeSymptoms()} />
            <Button onClick={analyzeSymptoms} disabled={!symptoms}><Send className="h-4 w-4" /></Button>
          </div>
        </div>

        {result && (
          <div className="p-6 rounded-xl bg-card card-shadow space-y-4">
            <div className="flex items-center gap-3">
              <Stethoscope className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Recommended Specialist</p>
                <p className="font-semibold text-lg">{result.specialist}</p>
              </div>
              <Badge variant={result.urgency === "high" ? "destructive" : result.urgency === "medium" ? "default" : "secondary"} className="ml-auto capitalize">{result.urgency} urgency</Badge>
            </div>
            <p className="text-muted-foreground">{result.description}</p>
            
            {suggestedDoctor && (
              <Link to={`/book-appointment?doctor=${suggestedDoctor.id}`} className="flex items-center justify-between p-4 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                <div>
                  <p className="font-medium">{suggestedDoctor.name}</p>
                  <p className="text-sm text-muted-foreground">Next available: {suggestedDoctor.nextSlot}</p>
                </div>
                <Button size="sm">Book Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            )}

            <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 text-sm">
              <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
              <p className="text-muted-foreground">This is for guidance only. Please consult a healthcare professional for accurate diagnosis.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
