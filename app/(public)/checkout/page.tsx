"use client";

import { useEffect, useState } from "react";
import { getCart, clearCart } from "@/lib/cart";
import { createOrder } from "@/lib/orders";
import { useRouter } from "next/navigation";
import { decreaseStock, validateStock } from "@/lib/stock";
import { findCoupon, calculateDiscount } from "@/lib/coupons";

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState<any[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Dinheiro");
  const [deliveryType, setDeliveryType] = useState("retirada");
  const [cep, setCep] = useState("");
  const [frete, setFrete] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState<any>(null);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const cartData = getCart();
    setCart(cartData);
  }, []);

 useEffect(() => {
  if (deliveryType === "entrega") {
    setFrete(15);
  } else {
    setFrete(0);
  }

  // resetar cupom quando mudar o tipo de entrega
  setCouponApplied(null);
  setDiscount(0);
  setCouponCode("");
}, [deliveryType]);

const subtotal = cart.reduce(
  (acc, item) => acc + item.price * item.quantity,
  0
);

const totalBeforeDiscount = subtotal + frete;

const total = Math.max(totalBeforeDiscount - discount, 0);
  function handleFinishOrder(e: any) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Carrinho vazio!");
      return;
    }

  if (!customerName || !phone) {
  alert("Preencha nome e telefone!");
  return;
}

if (deliveryType === "entrega" && (!address || !cep)) {
  alert("Preencha endereço e CEP para entrega!");
  return;
}

    const newOrder = {
      id: crypto.randomUUID(),
      customerName,
      phone,
      address,
      paymentMethod,
      deliveryType,
      cep,
      frete,
      coupon: couponApplied?.code || null,
      discount,
      subtotal,
      items: cart,
      total,
      status: 'PENDENTE' as const,
      createdAt: new Date().toISOString(),
    };



    const stockError = validateStock(cart);

   if (stockError) {
   alert(stockError);
   return;
   }

  decreaseStock(cart);
   createOrder(newOrder);
  clearCart();

    alert("Pedido realizado com sucesso!");
    router.push("/products");
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Finalizar Pedido</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl shadow">
            <p className="text-gray-500">Seu carrinho está vazio.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* FORM */}
            <form
              onSubmit={handleFinishOrder}
              className="bg-white p-6 rounded-xl shadow flex flex-col gap-4"
            >
              <h2 className="text-xl font-bold">Dados do Cliente</h2>

              <input
                className="border p-3 rounded"
                placeholder="Nome completo"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />

              <input
                className="border p-3 rounded"
                placeholder="Telefone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <input
                className="border p-3 rounded"
                placeholder="Endereço completo"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <h2 className="text-lg font-bold text-blue-950 mt-4">Entrega</h2>

<select
  className="border p-3 rounded-xl"
  value={deliveryType}
  onChange={(e) => setDeliveryType(e.target.value)}
>
  <option value="retirada">Retirada na Loja (Grátis)</option>
  <option value="entrega">Entrega (+ R$ 15,00)</option>
</select>

{deliveryType === "entrega" && (
  <input
    className="border p-3 rounded-xl"
    placeholder="Digite seu CEP"
    value={cep}
    onChange={(e) => setCep(e.target.value)}
    required
  />
)}

              <select
                className="border p-3 rounded"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Dinheiro">Dinheiro</option>
                <option value="Pix">Pix</option>
                <option value="Cartão">Cartão</option>
              </select>

              <button className="bg-green-600 text-white p-3 rounded hover:bg-green-700">
                Finalizar Pedido
              </button>
            </form>

            {/* RESUMO */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-xl font-bold mb-4">Resumo do Pedido</h2>

              <div className="flex flex-col gap-3">
                
              </div>

<hr className="my-6" />

<h2 className="font-bold text-lg text-blue-950 mb-3">
  Cupom de desconto
</h2>

<div className="flex gap-2">
  <input
    className="border p-3 rounded-xl w-full"
    placeholder="Digite seu cupom"
    value={couponCode}
    onChange={(e) => setCouponCode(e.target.value)}
  />

  <button
    type="button"
    className="bg-blue-700 text-white px-4 rounded-xl font-bold hover:bg-blue-600 transition"
    onClick={() => {
      const found = findCoupon(couponCode);

      if (!found) {
        alert("Cupom inválido!");
        setCouponApplied(null);
        setDiscount(0);
        return;
      }

      const discountValue = calculateDiscount(subtotal, found);

      setCouponApplied(found);
      setDiscount(discountValue);

      alert(`Cupom aplicado! Desconto: R$ ${discountValue.toFixed(2)}`);
    }}
  >
    Aplicar
  </button>
</div>

{couponApplied && (
  <p className="text-green-600 font-semibold mt-2">
    Cupom aplicado: {couponApplied.code}
  </p>
)}


<p className="text-gray-600">
  Subtotal: <b>R$ {subtotal.toFixed(2)}</b>
</p>


<p className="text-gray-600">
  Frete: <b>R$ {frete.toFixed(2)}</b>
</p>

{discount > 0 && (
  <p className="text-red-600 font-bold">
    Desconto: - R$ {discount.toFixed(2)}
  </p>
)}




<p className="text-xl font-extrabold mt-2 text-green-700">
  Total: R$ {total.toFixed(2)}
</p>


              
            </div>
          </div>
        )}
      </div>
    </div>
  );
}