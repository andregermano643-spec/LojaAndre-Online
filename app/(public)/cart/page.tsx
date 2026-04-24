"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCart, removeFromCart, updateQuantity, clearCart } from "@/lib/cart";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  function loadCart() {
    const data = getCart();
    setCart(data);
  }

  useEffect(() => {
    loadCart();
  }, []);

  function handleRemove(item: any) {
    removeFromCart(item.id, item.size, item.color);
    loadCart();
  }

  function handleIncrease(item: any) {
    updateQuantity(item.id, item.size, item.color, item.quantity + 1);
    loadCart();
  }

  function handleDecrease(item: any) {
    if (item.quantity <= 1) return;
    updateQuantity(item.id, item.size, item.color, item.quantity - 1);
    loadCart();
  }

  function handleClearCart() {
    const confirmClear = confirm("Deseja limpar o carrinho?");
    if (!confirmClear) return;

    clearCart();
    loadCart();
  }

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Carrinho</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="text-gray-500">Seu carrinho está vazio.</p>

            <Link href="/products" className="text-blue-600 hover:underline block mt-4">
              Ver produtos
            </Link>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex flex-col gap-4">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="border rounded p-4 flex flex-col md:flex-row md:items-center gap-4 justify-between"
                >
                  <div className="flex gap-4 items-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                        Sem imagem
                      </div>
                    )}

                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-gray-500 text-sm">
                        Tamanho: {item.size} | Cor: {item.color}
                      </p>
                      <p className="font-bold mt-1">
                        R$ {Number(item.price).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* QUANTIDADE */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleDecrease(item)}
                      className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                    >
                      -
                    </button>

                    <span className="font-bold">{item.quantity}</span>

                    <button
                      onClick={() => handleIncrease(item)}
                      className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVER */}
                  <button
                    onClick={() => handleRemove(item)}
                    className="text-red-600 hover:underline"
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>

            <hr className="my-6" />

            <div className="flex justify-between items-center">
              <p className="text-xl font-bold">Total:</p>
              <p className="text-xl font-bold">R$ {total.toFixed(2)}</p>
            </div>

            <button
              onClick={handleClearCart}
              className="mt-6 bg-red-600 text-white p-3 rounded hover:bg-red-700 w-full"
            >
              Limpar Carrinho
            </button>

            <Link
                href="/checkout"
           className="mt-3 bg-green-600 text-white p-3 rounded hover:bg-green-700 w-full block text-center"
          >
            Finalizar Compra
          </Link>
          </div>
        )}
      </div>
    </div>
  );
}