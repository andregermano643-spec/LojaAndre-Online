"use client";

import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "@/lib/orders";

export default function OrdersAdminPage() {
  const [orders, setOrders] = useState<any[]>([]);

  function loadOrders() {
    const data = getOrders();
    setOrders(data);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  function handleStatusChange(orderId: string, newStatus: any) {
    updateOrderStatus(orderId, newStatus);
    loadOrders();
  }

  return (
    <div>
      <h1 className="text-4xl font-extrabold mb-8 text-black">Pedidos</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-gray-500">Nenhum pedido ainda.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-2xl shadow">
              <div className="flex justify-between flex-col md:flex-row gap-4">
                <div>
                  <p className="font-bold text-lg">{order.customerName}</p>
                  <p className="text-gray-500">Telefone: {order.phone}</p>
                  <p className="text-gray-500">Endereço: {order.address}</p>
                  <p className="text-gray-500">
                    Pagamento: {order.paymentMethod}
                  </p>
                  <p className="text-gray-500">
                    Data: {new Date(order.createdAt).toLocaleString()}
                  </p>
            <p className="text-gray-500">
  Entrega: <b className="capitalize">{order.deliveryType}</b>
</p>

{order.deliveryType === "entrega" && (
  <>
    <p className="text-gray-500">
      CEP: <b>{order.cep}</b>
    </p>

   
  </>
)}

<p className="text-gray-500">
  Subtotal: <b>R$ {Number(order.subtotal).toFixed(2)}</b>
</p>

<p className="text-gray-500">
  Frete: <b>R$ {Number(order.frete).toFixed(2)}</b>
</p>
                </div>

                <div>
                  <p className="font-bold">
                    Total: R$ {order.total.toFixed(2)}
                  </p>

                  <p className="mt-2 font-semibold">
                    Status:{" "}
                    <span className="text-blue-600">{order.status}</span>
                  </p>

                  <select
                    className="border p-2 rounded mt-2"
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                  >
                    <option value="PENDENTE">PENDENTE</option>
                    <option value="PAGO">PAGO</option>
                    <option value="ENTREGUE">ENTREGUE</option>
                  </select>
                </div>
              </div>

              <hr className="my-4" />

              <h2 className="font-bold mb-3">Itens do pedido:</h2>

              <div className="flex flex-col gap-2">
                {order.items.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="border p-3 rounded bg-gray-50"
                  >
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Tamanho: {item.size} | Cor: {item.color}
                    </p>
                    <p className="text-sm text-gray-500">
                      Quantidade: {item.quantity}
                    </p>
                    <p className="font-bold">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}