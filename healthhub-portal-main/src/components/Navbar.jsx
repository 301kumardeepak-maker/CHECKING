import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Cross,
  Menu,
  User,
  LogOut,
  LayoutDashboard,
  Calendar,
  FileText,
  Building2,
  Shield,
  Brain,
  AlertCircle,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";

const publicLinks = [
  { name: "Find Doctors", href: "/doctors", icon: Stethoscope },
  { name: "Hospitals", href: "/hospitals", icon: Building2 },
  { name: "Schemes", href: "/schemes", icon: Shield },
  { name: "Symptom Checker", href: "/symptom-checker", icon: Brain },
];

const patientLinks = [
  { name: "Dashboard", href: "/patient/dashboard", icon: LayoutDashboard },
  { name: "Book Appointment", href: "/book-appointment", icon: Calendar },
  { name: "Medical Records", href: "/medical-records", icon: FileText },
];

const doctorLinks = [
  { name: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
];

export default function Navbar() {
  const { user, isAuthenticated, logout, isPatient, isDoctor } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const roleLinks = isDoctor ? doctorLinks : isPatient ? patientLinks : [];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <nav className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Cross className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden font-bold text-xl sm:inline-block">
            Medi<span className="text-primary">Care</span> Plus
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {publicLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted"
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated &&
            roleLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted"
              >
                {link.name}
              </Link>
            ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Emergency Button - Desktop */}
          <Link to="/emergency" className="hidden sm:flex">
            <Button variant="destructive" size="sm" className="gap-1">
              <AlertCircle className="h-4 w-4" />
              SOS
            </Button>
          </Link>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <span className="hidden sm:inline-block max-w-[100px] truncate">
                    {user?.name}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                  <p className="text-xs text-primary capitalize mt-1">{user?.role}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to={isDoctor ? "/doctor/dashboard" : "/patient/dashboard"}>
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                {isPatient && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link to="/book-appointment">
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/medical-records">
                        <FileText className="mr-2 h-4 w-4" />
                        Medical Records
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register">Register</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 mt-6">
                {/* Public Links */}
                <div className="space-y-1">
                  {publicLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <link.icon className="h-5 w-5 text-muted-foreground" />
                      <span>{link.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Role-based Links */}
                {isAuthenticated && roleLinks.length > 0 && (
                  <>
                    <div className="border-t pt-4">
                      <p className="px-3 text-xs font-medium text-muted-foreground mb-2">
                        {isDoctor ? "Doctor Menu" : "Patient Menu"}
                      </p>
                      {roleLinks.map((link) => (
                        <Link
                          key={link.href}
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                        >
                          <link.icon className="h-5 w-5 text-muted-foreground" />
                          <span>{link.name}</span>
                        </Link>
                      ))}
                    </div>
                  </>
                )}

                {/* Emergency */}
                <div className="border-t pt-4">
                  <Link
                    to="/emergency"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-emergency/10 text-emergency hover:bg-emergency/20 transition-colors"
                  >
                    <AlertCircle className="h-5 w-5" />
                    <span className="font-medium">Emergency SOS</span>
                  </Link>
                </div>

                {/* Auth */}
                <div className="border-t pt-4">
                  {isAuthenticated ? (
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-destructive"
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <Button className="w-full" asChild>
                        <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                          Login
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full" asChild>
                        <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                          Register
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
