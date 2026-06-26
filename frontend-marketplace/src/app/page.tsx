import Link from "next/link";
import { Product, Category } from "@/types/product";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function getProducts(categoryId?: string): Promise<Product[]> {
  const url = categoryId
    ? `${API}/api/products?categoryId=${categoryId}`
    : `${API}/api/products`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API}/api/categories`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(params.categoryId),
    getCategories(),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Productos disponibles</h1>
      <p className="text-gray-500 mb-6">Explora nuestra selección de productos</p>

      {/* Filtro por categoría */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/"
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${
            !params.categoryId
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-600 border border-gray-300 hover:border-indigo-400"
          }`}
        >
          Todos
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/?categoryId=${cat.id}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              params.categoryId === String(cat.id)
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-600 border border-gray-300 hover:border-indigo-400"
            }`}
          >
            {cat.nombre}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-lg">No hay productos disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🛍️</div>
                  )}
                </div>
                <div className="p-4">
                  {product.category && (
                    <span className="text-xs text-indigo-600 font-medium uppercase tracking-wide">
                      {product.category.nombre}
                    </span>
                  )}
                  <h2 className="font-semibold text-gray-800 mt-1 line-clamp-2 text-sm">
                    {product.nombre}
                  </h2>
                  <p className="text-indigo-700 font-bold mt-2">
                    S/ {Number(product.precio).toFixed(2)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
