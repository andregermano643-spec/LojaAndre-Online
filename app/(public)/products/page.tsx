"use client";

import { useEffect, useState } from "react";
import { getFavorites, toggleFavorite } from "@/lib/favorites";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("todos");
  const [categoryFilter, setCategoryFilter] = useState("todas");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("products");
    const list = data ? JSON.parse(data) : [];
    setFavorites(getFavorites());
    setProducts(list);
  }, []);

  const categories = ["todas", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchName = p.name.toLowerCase().includes(search.toLowerCase());

    const matchGender =
      genderFilter === "todos" ? true : p.gender === genderFilter;

    const matchCategory =
      categoryFilter === "todas" ? true : p.category === categoryFilter;

    return matchName && matchGender && matchCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <h1 className="title-page">Produtos</h1>

        <p className="text-gray-500">
          Total cadastrados: <b>{filteredProducts.length}</b>
        </p>
      </div>

      {/* FILTROS */}
      <div className="bg-white p-5 rounded-2xl shadow-md mb-10 flex flex-col md:flex-row gap-4">
        <input
          className="input-default"
          placeholder="Pesquisar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-3 rounded-xl w-full md:w-56"
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="infantil">Infantil</option>
          <option value="unissex">Unissex</option>
        </select>

        <select
          className="select-default md:w-56"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat: string) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* LISTAGEM */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow-md text-center">
          <h2 className="text-xl font-bold mb-2">Nenhum produto encontrado</h2>
          <p className="text-gray-500">
            Cadastre produtos no painel admin para aparecer aqui.
          </p>

          <Link
            href="/admin/dashboard"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800"
          >
            Ir para Admin
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.id}`}
              className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border hover:border-black"
            >
              <button
  type="button"
  onClick={(e) => {
    e.preventDefault();
    toggleFavorite(p.id);
    setFavorites(getFavorites());
  }}
  className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md transition
    ${
      favorites.includes(p.id)
        ? "bg-red-600 text-white"
        : "bg-white text-gray-600 hover:bg-gray-100"
    }
  `}
>
  ♥
</button>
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

              <div className="p-5">
                <h2 className="font-bold text-lg text-black">{p.name}</h2>

                <p className="text-gray-500 text-sm mt-1">{p.brand}</p>
                <p className="text-gray-500 text-sm">{p.category}</p>

                <p className="mt-4 text-2xl font-extrabold text-black">
                  R$ {Number(p.price).toFixed(2)}
                </p>

                <p className="text-sm text-gray-400 mt-2 capitalize">
                  {p.gender}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}