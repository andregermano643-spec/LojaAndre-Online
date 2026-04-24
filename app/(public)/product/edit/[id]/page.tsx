"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("masculino");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const [variations, setVariations] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("products");
    const products = data ? JSON.parse(data) : [];

    const product = products.find((p: any) => p.id === productId);

    if (!product) {
      alert("Produto não encontrado!");
      router.push("/admin/products");
      return;
    }

    setName(product.name);
    setBrand(product.brand);
    setCategory(product.category);
    setGender(product.gender);
    setPrice(String(product.price));
    setImage(product.image || "");
    setVariations(product.variations || []);
  }, [productId, router]);

  function handleUpdateVariation(index: number, field: string, value: any) {
    const updated = [...variations];
    updated[index][field] = value;
    setVariations(updated);
  }

  function handleAddVariation() {
    setVariations([...variations, { size: "", color: "", stock: 0 }]);
  }

  function handleRemoveVariation(index: number) {
    const updated = variations.filter((_, i) => i !== index);
    setVariations(updated);
  }

  function handleUpdateProduct(e: any) {
    e.preventDefault();

    const data = localStorage.getItem("products");
    const products = data ? JSON.parse(data) : [];

    const updatedProducts = products.map((p: any) => {
      if (p.id === productId) {
        return {
          ...p,
          name,
          brand,
          category,
          gender,
          price: Number(price),
          image,
          variations,
        };
      }
      return p;
    });

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    alert("Produto atualizado com sucesso!");
    router.push("/admin/products");
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-extrabold mb-8 text-blue-950">
        Editar Produto
      </h1>

      <form
        onSubmit={handleUpdateProduct}
        className="bg-white rounded-2xl shadow-md border border-blue-100 p-6 flex flex-col gap-4"
      >
        <input
          className="border p-3 rounded-xl"
          placeholder="Nome do produto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Marca"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Categoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <select
          className="border p-3 rounded-xl"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="infantil">Infantil</option>
          <option value="unissex">Unissex</option>
        </select>

        <input
          type="number"
          className="border p-3 rounded-xl"
          placeholder="Preço"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        {/* IMAGEM */}
        <div className="flex flex-col gap-2">
          <label className="font-bold text-blue-950">Imagem do Produto</label>

          <input
            type="file"
            accept="image/*"
            className="border p-3 rounded-xl"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              const reader = new FileReader();
              reader.onloadend = () => {
                setImage(reader.result as string);
              };
              reader.readAsDataURL(file);
            }}
          />

          {image && (
            <img
              src={image}
              alt="Preview"
              className="w-full max-w-xs rounded-xl border shadow"
            />
          )}
        </div>

        <hr className="my-4" />

        {/* VARIAÇÕES */}
        <h2 className="text-xl font-bold text-blue-950">Variações</h2>

        <div className="flex flex-col gap-4">
          {variations.map((v, index) => (
            <div
              key={index}
              className="border rounded-xl p-4 bg-slate-50 flex flex-col gap-3"
            >
              <input
                className="border p-3 rounded-xl"
                placeholder="Tamanho (ex: P, M, G)"
                value={v.size}
                onChange={(e) =>
                  handleUpdateVariation(index, "size", e.target.value)
                }
                required
              />

              <input
                className="border p-3 rounded-xl"
                placeholder="Cor"
                value={v.color}
                onChange={(e) =>
                  handleUpdateVariation(index, "color", e.target.value)
                }
                required
              />

              <input
                type="number"
                className="border p-3 rounded-xl"
                placeholder="Estoque"
                value={v.stock}
                onChange={(e) =>
                  handleUpdateVariation(index, "stock", Number(e.target.value))
                }
                required
              />

              <button
                type="button"
                onClick={() => handleRemoveVariation(index)}
                className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition"
              >
                Remover Variação
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAddVariation}
          className="bg-blue-700 text-white p-3 rounded-xl font-bold hover:bg-blue-600 transition"
        >
          + Adicionar Variação
        </button>

        <button
          type="submit"
          className="bg-green-600 text-white p-3 rounded-xl font-bold hover:bg-green-700 transition"
        >
          Salvar Alterações
        </button>
      </form>
    </div>
  );
}