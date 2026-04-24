"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getFavorites, toggleFavorite } from "@/lib/favorites";

export default function FavoritesPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  function loadFavorites() {
    const favs = getFavorites();
    setFavorites(favs);

    const data = localStorage.getItem("products");
    const allProducts = data ? JSON.parse(data) : [];

    const favProducts = allProducts.filter((p: any) => favs.includes(p.id));
    setProducts(favProducts);
  }

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold text-blue-950 mb-8">
        Meus Favoritos ❤️
      </h1>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-8 text-center">
          <p className="text-gray-500">Você ainda não favoritou nenhum produto.</p>

          <Link
            href="/products"
            className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition"
          >
            Ver produtos
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-md border border-blue-100 overflow-hidden hover:shadow-xl transition"
            >
              <Link href={`/product/${p.id}`}>
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
                    Sem imagem
                  </div>
                )}
              </Link>

              <div className="p-5 flex flex-col gap-2">
                <h2 className="font-bold text-lg text-blue-950">{p.name}</h2>
                <p className="text-gray-500 text-sm">{p.brand}</p>

                <p className="text-2xl font-extrabold text-green-600 mt-2">
                  R$ {Number(p.price).toFixed(2)}
                </p>

                <button
                  onClick={() => {
                    toggleFavorite(p.id);
                    loadFavorites();
                  }}
                  className="mt-3 bg-red-600 text-white p-3 rounded-xl font-bold hover:bg-red-700 transition"
                >
                  Remover dos Favoritos
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}