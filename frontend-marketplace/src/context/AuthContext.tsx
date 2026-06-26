"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AuthUser {
  nombre: string;
  rol: "CUSTOMER" | "ADMIN";
  token: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (token: string, rol: "CUSTOMER" | "ADMIN", nombre: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (token: string, rol: "CUSTOMER" | "ADMIN", nombre: string) => {
    const u = { token, rol, nombre };
    setUser(u);
    localStorage.setItem("auth", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
