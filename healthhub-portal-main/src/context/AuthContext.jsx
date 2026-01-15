import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

// Mock users for demo
const mockUsers = {
  patient: {
    id: "patient-1",
    email: "patient@demo.com",
    name: "John Doe",
    role: "patient",
    phone: "+1-555-0123",
    bloodType: "O+",
    allergies: ["Penicillin"],
    emergencyContact: { name: "Jane Doe", phone: "+1-555-0124", relation: "Spouse" },
  },
  doctor: {
    id: "doctor-1",
    email: "doctor@demo.com",
    name: "Dr. Sarah Johnson",
    role: "doctor",
    specialty: "Cardiologist",
    experience: 15,
    phone: "+1-555-0125",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password, role) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Mock authentication
    const mockUser = role === "doctor" ? mockUsers.doctor : mockUsers.patient;
    setUser({ ...mockUser, email });
    setIsLoading(false);
    return { success: true };
  }, []);

  const register = useCallback(async (userData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newUser = {
      id: `user-${Date.now()}`,
      ...userData,
    };
    setUser(newUser);
    setIsLoading(false);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    isPatient: user?.role === "patient",
    isDoctor: user?.role === "doctor",
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
