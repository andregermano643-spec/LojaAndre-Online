"use client";

import { useEffect, useState } from "react";

type Coupon = {
  code: string;
  type: "PERCENT" | "FIXED";
  value: number;
};

export default function CouponsAdminPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [code, setCode] = useState("");
  const [type, setType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [value, setValue] = useState("");

  function loadCoupons() {
    const data = localStorage.getItem("coupons");
    const list = data ? JSON.parse(data) : [];
    setCoupons(list);
  }

  useEffect(() => {
    loadCoupons();
  }, []);

  function saveCoupons(updated: Coupon[]) {
    localStorage.setItem("coupons", JSON.stringify(updated));
    setCoupons(updated);
  }

  function addCoupon(e: any) {
    e.preventDefault();

    if (!code.trim()) {
      alert("Digite o código do cupom!");
      return;
    }

    if (!value || Number(value) <= 0) {
      alert("Digite um valor válido!");
      return;
    }

    const exists = coupons.find(
      (c) => c.code.toUpperCase() === code.toUpperCase()
    );

    if (exists) {
      alert("Esse cupom já existe!");
      return;
    }

    const newCoupon: Coupon = {
      code: code.toUpperCase(),
      type,
      value: Number(value),
    };

    const updated = [...coupons, newCoupon];
    saveCoupons(updated);

    setCode("");
    setType("PERCENT");
    setValue("");

    alert("Cupom criado com sucesso!");
  }

  function deleteCoupon(couponCode: string) {
    const updated = coupons.filter((c) => c.code !== couponCode);
    saveCoupons(updated);
  }

  return (
    <div>
      <h1 className="text-4xl font-extrabold mb-8 text-blue-950">
        Cupons de Desconto
      </h1>

      {/* FORMULÁRIO */}
      <form
        onSubmit={addCoupon}
        className="bg-white p-6 rounded-2xl shadow-md border border-blue-100 max-w-xl flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-blue-950">Criar novo cupom</h2>

        <input
          className="border p-3 rounded-xl"
          placeholder="Código do cupom (ex: DESCONTO10)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />

        <select
          className="border p-3 rounded-xl"
          value={type}
          onChange={(e) => setType(e.target.value as any)}
        >
          <option value="PERCENT">Porcentagem (%)</option>
          <option value="FIXED">Valor fixo (R$)</option>
        </select>

        <input
          className="border p-3 rounded-xl"
          type="number"
          placeholder={type === "PERCENT" ? "Ex: 10" : "Ex: 30"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />

        <button className="bg-blue-700 text-white p-3 rounded-xl font-bold hover:bg-blue-600 transition">
          Criar Cupom
        </button>
      </form>

      {/* LISTA */}
      <div className="mt-10 bg-white p-6 rounded-2xl shadow-md border border-blue-100">
        <h2 className="text-xl font-bold text-blue-950 mb-4">
          Cupons cadastrados
        </h2>

        {coupons.length === 0 ? (
          <p className="text-gray-500">Nenhum cupom criado ainda.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="border rounded-xl p-4 flex flex-col md:flex-row justify-between md:items-center gap-3 bg-slate-50"
              >
                <div>
                  <p className="font-extrabold text-blue-950 text-lg">
                    {c.code}
                  </p>

                  <p className="text-gray-600 text-sm">
                    Tipo:{" "}
                    <b>
                      {c.type === "PERCENT"
                        ? `Desconto de ${c.value}%`
                        : `Desconto de R$ ${c.value.toFixed(2)}`}
                    </b>
                  </p>
                </div>

                <button
                  onClick={() => deleteCoupon(c.code)}
                  className="bg-red-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-red-700 transition"
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}