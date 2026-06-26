"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Product, Category } from "@/types/product";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const emptyForm = { nombre: "", precio: "", descripcion: "", imageUrl: "", CategoryId: "" };

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchData = useCallback(async () => {
    const [pRes, cRes] = await Promise.all([
      fetch(`${API}/api/products`),
      fetch(`${API}/api/categories`),
    ]);
    setProducts(await pRes.json());
    setCategories(await cRes.json());
  }, []);

  useEffect(() => {
    if (!user) { router.push("/login"); return; }
    if (user.rol !== "ADMIN") { router.push("/"); return; }
    fetchData();
  }, [user, router, fetchData]);

  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${user?.token}` };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const body = {
      nombre: form.nombre,
      precio: parseFloat(form.precio),
      descripcion: form.descripcion,
      imageUrl: form.imageUrl || null,
      CategoryId: form.CategoryId ? parseInt(form.CategoryId) : null,
    };
    try {
      if (editId) {
        await fetch(`${API}/api/products/${editId}`, { method: "PUT", headers, body: JSON.stringify(body) });
        setMsg("✅ Producto actualizado");
      } else {
        await fetch(`${API}/api/products`, { method: "POST", headers, body: JSON.stringify(body) });
        setMsg("✅ Producto creado");
      }
      setForm(emptyForm);
      setEditId(null);
      fetchData();
    } catch {
      setMsg("❌ Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (p: Product) => {
    setEditId(p.id);
    setForm({
      nombre: p.nombre,
      precio: String(p.precio),
      descripcion: p.descripcion || "",
      imageUrl: p.imageUrl || "",
      CategoryId: String(p.CategoryId || ""),
    });
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Eliminar este producto?")) return;
    await fetch(`${API}/api/products/${id}`, { method: "DELETE", headers });
    setMsg("🗑️ Producto eliminado");
    fetchData();
  };

  if (!user || user.rol !== "ADMIN") return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Panel de Administración</h1>

      {/* Formulario */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">{editId ? "✏️ Editar producto" : "➕ Nuevo producto"}</h2>
        {msg && <div className="mb-4 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg p-3">{msg}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Nombre *</label>
            <input required value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Precio (S/) *</label>
            <input required type="number" step="0.01" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700 block mb-1">Descripción</label>
            <textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">URL de imagen</label>
            <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="https://..." />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Categoría</label>
            <select value={form.CategoryId} onChange={e => setForm({ ...form, CategoryId: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">Sin categoría</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div className="md:col-span-2 flex gap-3">
            <button type="submit" disabled={loading}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-60">
              {loading ? "Guardando..." : editId ? "Actualizar" : "Crear producto"}
            </button>
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); }}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla de productos */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold">Productos ({products.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Precio</th>
                <th className="px-4 py-3 font-medium">Categoría</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-gray-400">#{p.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{p.nombre}</td>
                  <td className="px-4 py-3 text-indigo-700 font-semibold">S/ {Number(p.precio).toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-500">{p.category?.nombre || "—"}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => handleEdit(p)}
                      className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-lg text-xs font-medium hover:bg-amber-100 transition">
                      Editar
                    </button>
                    <button onClick={() => handleDelete(p.id)}
                      className="bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-lg text-xs font-medium hover:bg-red-100 transition">
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
