import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* MENU */}
      <aside className="w-72 bg-black text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-10">Loja Admin</h1>

        <nav className="flex flex-col gap-3 text-lg">
          <Link href="/admin/dashboard" className="hover:text-gray-300">
            Dashboard
          </Link>

          <Link href="/admin/products" className="hover:text-gray-300">
            Produtos
          </Link>

          <Link href="/admin/products/new" className="hover:text-gray-300">
            Novo Produto
          </Link>

          <Link href="/admin/orders" className="hover:text-gray-300">
            Pedidos
          </Link>
          <a href="/admin/coupons" className="hover:text-blue-200 transition">
            Cupons
        </a>
        </nav>

        <div className="mt-auto pt-10 text-sm text-gray-400">
          Sistema LojaRoupas
        </div>
      </aside>

      {/* CONTEÚDO */}
      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}