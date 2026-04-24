import { CartItem } from "./cart";

export type Order = {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: CartItem[];
  total: number;
  status: "PENDENTE" | "PAGO" | "ENTREGUE";
  createdAt: string;
};

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem("orders");
  return data ? JSON.parse(data) : [];
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function createOrder(order: Order) {
  const orders = getOrders();
  orders.push(order);
  saveOrders(orders);
}

export function updateOrderStatus(orderId: string, newStatus: Order["status"]) {
  const orders = getOrders();

  const updated = orders.map((order) => {
    if (order.id === orderId) {
      return { ...order, status: newStatus };
    }
    return order;
  });

  saveOrders(updated);
}