"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("products");
    const list = data ? JSON.parse(data) : [];
    setProducts(list);
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Produtos</h1>

        <input
          className="border p-3 rounded w-full max-w-md mb-6"
          placeholder="Pesquisar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredProducts.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="text-gray-500">Nenhum produto encontrado.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <Link
                   key={p.id}
                   href={`/product/${p.id}`}
                   className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border hover:border-black"
                 >
              
                {p.image ? (
                  <img
                    src={p.image}
                     alt={p.name}
                     className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                 />
                ) : (
                  <div className="w-full h-60 bg-gray-200 flex items-center justify-center text-gray-500">
                    Sem imagem
                  </div>
                )}

                <div className="p-4">
                  <h2 className="font-bold text-lg">{p.name}</h2>
                  <p className="text-gray-500 text-sm">{p.brand}</p>

                  <p className="mt-3 text-xl font-bold">
                    R$ {Number(p.price).toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}