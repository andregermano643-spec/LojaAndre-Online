"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);

  function loadProducts() {
    const data = localStorage.getItem("products");
    const list = data ? JSON.parse(data) : [];
    setProducts(list);
  }

  function deleteProduct(id: string) {
    const confirmDelete = confirm("Deseja realmente excluir este produto?");
    if (!confirmDelete) return;

    const updated = products.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Produtos</h1>

        <Link
          href="/admin/products/new"
          className="bg-black text-white px-5 py-3 rounded hover:bg-gray-800"
        >
          + Novo Produto
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-gray-500">Nenhum produto cadastrado ainda.</p>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left border-b">
                <th className="p-3">Nome</th>
                <th className="p-3">Marca</th>
                <th className="p-3">Categoria</th>
                <th className="p-3">Gênero</th>
                <th className="p-3">Preço</th>
                <th className="p-3">Ações</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-semibold">{p.name}</td>
                  <td className="p-3">{p.brand}</td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3 capitalize">{p.gender}</td>
                  <td className="p-3">R$ {p.price.toFixed(2)}</td>

                  <td className="p-3 flex gap-4">
  <a
    href={`/admin/products/edit/${p.id}`}
    className="text-blue-700 font-semibold hover:underline"
  >
    Editar
  </a>

  <button
    onClick={() => deleteProduct(p.id)}
    className="text-red-600 font-semibold hover:underline"
  >
    Excluir
  </button>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}