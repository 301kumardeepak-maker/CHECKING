import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider } from "./context/AuthContext";
import MainLayout from "./layouts/MainLayout";
import LoadingSpinner from "./components/LoadingSpinner";

// Lazy load pages for performance
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const PatientDashboard = lazy(() => import("./pages/PatientDashboard"));
const DoctorDashboard = lazy(() => import("./pages/DoctorDashboard"));
const BookAppointment = lazy(() => import("./pages/BookAppointment"));
const DoctorAvailability = lazy(() => import("./pages/DoctorAvailability"));
const DoctorProfile = lazy(() => import("./pages/DoctorProfile"));
const MedicalRecords = lazy(() => import("./pages/MedicalRecords"));
const SearchHospitals = lazy(() => import("./pages/SearchHospitals"));
const GovernmentSchemes = lazy(() => import("./pages/GovernmentSchemes"));
const SymptomChecker = lazy(() => import("./pages/SymptomChecker"));
const EmergencySOS = lazy(() => import("./pages/EmergencySOS"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner fullScreen />}>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="patient/dashboard" element={<PatientDashboard />} />
                <Route path="doctor/dashboard" element={<DoctorDashboard />} />
                <Route path="book-appointment" element={<BookAppointment />} />
                <Route path="doctors" element={<DoctorAvailability />} />
                <Route path="doctor/:id" element={<DoctorProfile />} />
                <Route path="medical-records" element={<MedicalRecords />} />
                <Route path="hospitals" element={<SearchHospitals />} />
                <Route path="schemes" element={<GovernmentSchemes />} />
                <Route path="symptom-checker" element={<SymptomChecker />} />
                <Route path="emergency" element={<EmergencySOS />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
