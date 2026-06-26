"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-wide hover:text-indigo-200 transition">
          🛍️ Mini Marketplace
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-indigo-200 transition text-sm">Inicio</Link>
          {user?.rol === "ADMIN" && (
            <Link href="/admin" className="hover:text-indigo-200 transition text-sm">
              Panel Admin
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-indigo-200">
                👤 {user.nombre} <span className="bg-indigo-500 rounded px-1 text-xs">{user.rol}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-white text-indigo-700 px-3 py-1 rounded text-sm font-medium hover:bg-indigo-100 transition"
              >
                Salir
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" className="bg-white text-indigo-700 px-3 py-1 rounded text-sm font-medium hover:bg-indigo-100 transition">
                Ingresar
              </Link>
              <Link href="/register" className="bg-indigo-500 text-white px-3 py-1 rounded text-sm font-medium hover:bg-indigo-600 transition">
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
