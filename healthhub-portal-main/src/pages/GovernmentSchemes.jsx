import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { governmentSchemes } from "@/data/mockData";
import { Shield, CheckCircle, Calendar } from "lucide-react";

export default function GovernmentSchemes() {
  return (
    <div className="py-8">
      <div className="container">
        <h1 className="text-3xl font-bold mb-2">Government Health Schemes</h1>
        <p className="text-muted-foreground mb-8">Explore available healthcare programs and check eligibility</p>

        <div className="grid md:grid-cols-2 gap-6">
          {governmentSchemes.map((scheme) => (
            <div key={scheme.id} className="p-6 rounded-xl bg-card card-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <Badge variant="default">{scheme.status}</Badge>
              </div>
              <h3 className="font-semibold text-lg mb-2">{scheme.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{scheme.description}</p>
              <div className="text-sm mb-4">
                <p className="text-muted-foreground mb-1">Eligibility:</p>
                <p className="font-medium">{scheme.eligibility}</p>
              </div>
              <div className="space-y-2 mb-4">
                {scheme.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-success shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />{scheme.deadline}
                </span>
                <Button size="sm">Check Eligibility</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
