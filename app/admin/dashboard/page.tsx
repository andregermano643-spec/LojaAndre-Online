"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getOrders } from "@/lib/orders";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
  const data = getOrders();
  setOrders(data);
}, []);

useEffect(() => {
  const existing = localStorage.getItem("coupons");

  if (!existing) {
    localStorage.setItem(
      "coupons",
      JSON.stringify([
        { code: "DESCONTO10", type: "PERCENT", value: 10 },
        { code: "DESCONTO20", type: "PERCENT", value: 20 },
        { code: "OFF30", type: "FIXED", value: 30 },
      ])
    );
  }
}, []);
  // Total de pedidos
  const totalOrders = orders.length;

  // Total vendido (R$)
  const totalSales = orders.reduce((acc, order) => acc + order.total, 0);

  // Total de unidades vendidas (soma quantidade de todos os itens)
  const totalUnitsSold = orders.reduce((acc, order) => {
    const units = order.items.reduce((sum: number, item: any) => sum + item.quantity, 0);
    return acc + units;
  }, 0);

  // Produto mais vendido
  const productCountMap: Record<string, number> = {};

  orders.forEach((order) => {
    order.items.forEach((item: any) => {
      productCountMap[item.name] = (productCountMap[item.name] || 0) + item.quantity;
    });
  });

  const bestSeller = Object.entries(productCountMap).sort((a, b) => b[1] - a[1])[0];

  return (
    <div>
      <h1 className="text-4xl font-extrabold mb-8 text-blue-950">
        Dashboard Admin
      </h1>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
          <p className="text-gray-500 font-semibold">Pedidos</p>
          <p className="text-4xl font-extrabold text-blue-950 mt-2">
            {totalOrders}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
          <p className="text-gray-500 font-semibold">Total Vendido</p>
          <p className="text-4xl font-extrabold text-green-600 mt-2">
            R$ {totalSales.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
          <p className="text-gray-500 font-semibold">Unidades Vendidas</p>
          <p className="text-4xl font-extrabold text-blue-700 mt-2">
            {totalUnitsSold}
          </p>
        </div>
      </div>

      {/* MAIS VENDIDO */}
      <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6 mb-10">
        <h2 className="text-2xl font-bold text-blue-950 mb-4">
          Produto Mais Vendido
        </h2>

        {bestSeller ? (
          <p className="text-lg text-gray-700">
            <span className="font-extrabold text-blue-800">{bestSeller[0]}</span>{" "}
            — <span className="font-bold">{bestSeller[1]}</span> unidades vendidas
          </p>
        ) : (
          <p className="text-gray-500">Nenhuma venda ainda.</p>
        )}
      </div>

      {/* ÚLTIMOS PEDIDOS */}
      <div className="bg-white rounded-2xl shadow-md border border-blue-100 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-blue-950">
            Últimos Pedidos
          </h2>

          <Link
            href="/admin/orders"
            className="text-blue-700 font-semibold hover:underline"
          >
            Ver todos →
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="text-gray-500">Nenhum pedido encontrado.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders
              .slice()
              .reverse()
              .slice(0, 5)
              .map((order) => (
                <div
                  key={order.id}
                  className="border rounded-xl p-4 bg-slate-50 flex flex-col md:flex-row justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-blue-950">
                      {order.customerName}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                    <p className="text-gray-500 text-sm">
                      Itens:{" "}
                      <span className="font-bold">
                        {order.items.reduce(
                          (acc: number, item: any) => acc + item.quantity,
                          0
                        )}
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-green-600 text-lg">
                      R$ {order.total.toFixed(2)}
                    </p>

                    <p className="text-sm font-bold text-blue-700">
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}