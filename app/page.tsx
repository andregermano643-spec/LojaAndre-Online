import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 px-6">
      <div className="max-w-3xl bg-white shadow-xl rounded-2xl p-10 text-center">
        <h1 className="text-5xl font-extrabold text-black mb-4">
          LojaRoupas
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Um sistema completo de cadastro e venda de roupas, com painel admin e carrinho.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Ver Produtos
          </Link>

          <Link
            href="/admin/dashboard"
            className="bg-gray-200 px-8 py-3 rounded-xl font-semibold hover:bg-gray-300 transition"
          >
            Painel Admin
          </Link>
        </div>
      </div>
    </div>
  );
}