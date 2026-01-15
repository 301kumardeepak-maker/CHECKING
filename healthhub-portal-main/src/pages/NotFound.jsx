import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Stethoscope } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12">
      <div className="text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 mx-auto mb-6">
          <Stethoscope className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild><Link to="/"><Home className="h-4 w-4 mr-2" />Go Home</Link></Button>
          <Button variant="outline" asChild><Link to="/doctors">Find Doctors</Link></Button>
        </div>
      </div>
    </div>
  );
}
