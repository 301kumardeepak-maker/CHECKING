import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Cross, Mail, Lock, User, Stethoscope, Phone, Loader2, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { specialties } from "@/data/mockData";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, name: "Role" },
  { id: 2, name: "Details" },
  { id: 3, name: "Complete" },
];

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    role: "patient",
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    specialty: "",
    experience: "",
  });
  const [errors, setErrors] = useState({});

  const updateForm = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const validateStep = () => {
    const newErrors = {};
    
    if (currentStep === 2) {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.email) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
      if (!formData.phone) newErrors.phone = "Phone is required";
      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 6) newErrors.password = "Min 6 characters";
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords don't match";
      }
      if (formData.role === "doctor") {
        if (!formData.specialty) newErrors.specialty = "Specialty is required";
        if (!formData.experience) newErrors.experience = "Experience is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    const result = await register(formData);
    if (result.success) {
      toast.success("Account created successfully!", {
        description: "Welcome to MediCare Plus",
      });
      navigate(formData.role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Cross className="h-7 w-7 text-primary-foreground" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold mt-4">Create Account</h1>
          <p className="text-muted-foreground mt-2">Join MediCare Plus today</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 font-medium transition-all",
                  currentStep > step.id
                    ? "bg-primary border-primary text-primary-foreground"
                    : currentStep === step.id
                    ? "border-primary text-primary"
                    : "border-muted text-muted-foreground"
                )}
              >
                {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "h-1 w-12 mx-2",
                    currentStep > step.id ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-card rounded-2xl card-shadow p-8">
          {/* Step 1: Role Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-4">
                <h2 className="text-xl font-semibold">I want to join as a</h2>
              </div>
              <RadioGroup
                value={formData.role}
                onValueChange={(value) => updateForm("role", value)}
                className="grid grid-cols-2 gap-4"
              >
                <Label
                  htmlFor="reg-patient"
                  className={`flex flex-col items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.role === "patient"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="patient" id="reg-patient" className="sr-only" />
                  <div className={`p-4 rounded-full ${formData.role === "patient" ? "bg-primary/10" : "bg-muted"}`}>
                    <User className={`h-10 w-10 ${formData.role === "patient" ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="text-center">
                    <p className={`font-semibold ${formData.role === "patient" ? "text-primary" : ""}`}>Patient</p>
                    <p className="text-xs text-muted-foreground mt-1">Book appointments & manage health</p>
                  </div>
                </Label>
                <Label
                  htmlFor="reg-doctor"
                  className={`flex flex-col items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.role === "doctor"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="doctor" id="reg-doctor" className="sr-only" />
                  <div className={`p-4 rounded-full ${formData.role === "doctor" ? "bg-primary/10" : "bg-muted"}`}>
                    <Stethoscope className={`h-10 w-10 ${formData.role === "doctor" ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="text-center">
                    <p className={`font-semibold ${formData.role === "doctor" ? "text-primary" : ""}`}>Doctor</p>
                    <p className="text-xs text-muted-foreground mt-1">Manage patients & appointments</p>
                  </div>
                </Label>
              </RadioGroup>
              <Button onClick={handleNext} className="w-full" size="lg">
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Step 2: Details */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder={formData.role === "doctor" ? "Dr. John Smith" : "John Smith"}
                      value={formData.name}
                      onChange={(e) => updateForm("name", e.target.value)}
                      className={`pl-10 ${errors.name ? "border-destructive" : ""}`}
                    />
                  </div>
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reg-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      className={`pl-10 ${errors.email ? "border-destructive" : ""}`}
                    />
                  </div>
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      className={`pl-10 ${errors.phone ? "border-destructive" : ""}`}
                    />
                  </div>
                  {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                </div>

                {formData.role === "doctor" && (
                  <>
                    <div className="space-y-2">
                      <Label>Specialty</Label>
                      <Select value={formData.specialty} onValueChange={(value) => updateForm("specialty", value)}>
                        <SelectTrigger className={errors.specialty ? "border-destructive" : ""}>
                          <SelectValue placeholder="Select your specialty" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialties.slice(1).map((spec) => (
                            <SelectItem key={spec} value={spec}>
                              {spec}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.specialty && <p className="text-sm text-destructive">{errors.specialty}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Experience</Label>
                      <Input
                        id="experience"
                        type="number"
                        placeholder="10"
                        value={formData.experience}
                        onChange={(e) => updateForm("experience", e.target.value)}
                        className={errors.experience ? "border-destructive" : ""}
                      />
                      {errors.experience && <p className="text-sm text-destructive">{errors.experience}</p>}
                    </div>
                  </>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="reg-password"
                        type="password"
                        placeholder="••••••"
                        value={formData.password}
                        onChange={(e) => updateForm("password", e.target.value)}
                        className={`pl-10 ${errors.password ? "border-destructive" : ""}`}
                      />
                    </div>
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => updateForm("confirmPassword", e.target.value)}
                      className={errors.confirmPassword ? "border-destructive" : ""}
                    />
                    {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Complete */}
          {currentStep === 3 && (
            <div className="space-y-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 mx-auto">
                <Check className="h-10 w-10 text-success" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Almost Done!</h2>
                <p className="text-muted-foreground mt-2">
                  Review your details and complete registration
                </p>
              </div>
              
              <div className="text-left p-4 rounded-lg bg-muted/50 space-y-2">
                <p><span className="text-muted-foreground">Role:</span> <span className="font-medium capitalize">{formData.role}</span></p>
                <p><span className="text-muted-foreground">Name:</span> <span className="font-medium">{formData.name}</span></p>
                <p><span className="text-muted-foreground">Email:</span> <span className="font-medium">{formData.email}</span></p>
                <p><span className="text-muted-foreground">Phone:</span> <span className="font-medium">{formData.phone}</span></p>
                {formData.role === "doctor" && (
                  <>
                    <p><span className="text-muted-foreground">Specialty:</span> <span className="font-medium">{formData.specialty}</span></p>
                    <p><span className="text-muted-foreground">Experience:</span> <span className="font-medium">{formData.experience} years</span></p>
                  </>
                )}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleSubmit} className="flex-1" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Login Link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
