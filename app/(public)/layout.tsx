import Link from "next/link";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
   <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-100 via-white to-slate-200">
      
      {/* NAVBAR */}
      <header className="bg-blue-950 text-white shadow-md">
  <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
    <Link href="/" className="text-2xl font-extrabold tracking-wide">
      Loja André
    </Link>

    <nav className="flex gap-6 items-center font-semibold">
      <Link href="/products" className="hover:text-blue-200 transition">
        Produtos
      </Link>

      <Link href="/cart" className="hover:text-blue-200 transition">
        Carrinho
      </Link>

      <Link
        href="/admin/dashboard"
        className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-500 transition"
      >
        Admin
      </Link>

      <Link href="/favorites" className="hover:text-blue-200 transition">
  Favoritos
</Link>
    </nav>
  </div>
</header>

      {/* CONTEÚDO */}
      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-blue-950 text-gray-200 mt-10">
  <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm">
    © {new Date().getFullYear()} LojaAndré - Todos os direitos reservados.
  </div>
</footer>
    </div>
  );
}