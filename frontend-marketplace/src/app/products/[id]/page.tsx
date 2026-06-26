import Link from "next/link";
import { Product } from "@/types/product";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${API}/api/products/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-xl font-semibold text-gray-700">Producto no encontrado</h2>
        <Link href="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/" className="text-indigo-600 hover:underline text-sm mb-6 inline-block">
        ← Volver a productos
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 bg-gray-100">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.nombre}
                className="w-full h-80 md:h-full object-cover"
              />
            ) : (
              <div className="w-full h-80 flex items-center justify-center text-8xl">🛍️</div>
            )}
          </div>

          <div className="md:w-1/2 p-8">
            {product.category && (
              <span className="text-xs text-indigo-600 font-semibold uppercase tracking-widest">
                {product.category.nombre}
              </span>
            )}
            <h1 className="text-2xl font-bold text-gray-800 mt-2 mb-4">{product.nombre}</h1>
            <p className="text-3xl font-bold text-indigo-700 mb-6">
              S/ {Number(product.precio).toFixed(2)}
            </p>
            <div className="text-gray-600 leading-relaxed mb-8">
              {product.descripcion || "Sin descripción disponible."}
            </div>
            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition">
              🛒 Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
