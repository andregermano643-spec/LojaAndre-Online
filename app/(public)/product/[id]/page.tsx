"use client";

import { getFavorites, toggleFavorite } from "@/lib/favorites";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { addToCart } from "@/lib/cart";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id as string;
  const [selectedImage, setSelectedImage] = useState("");
  const [product, setProduct] = useState<any>(null);
  const [selectedVariation, setSelectedVariation] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("products");
    const products = data ? JSON.parse(data) : [];

    const found = products.find((p: any) => p.id === productId);

    if (found) {
      setProduct(found);
      setSelectedImage(found.image || "");
      setSelectedVariation(found.variations[0] || null);
      setFavorite(getFavorites().includes(found.id));
    }
  }, [productId]);

  function handleAddToCart() {
    if (!selectedVariation) {
      alert("Selecione uma variação!");
      return;
    }

    if (selectedVariation.stock <= 0) {
      alert("Produto sem estoque!");
      return;
    }
    if (quantity > selectedVariation.stock) {
  alert("Quantidade maior que o estoque disponível!");
  return;
}

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedVariation.size,
      color: selectedVariation.color,
      quantity,
    });

    alert("Produto adicionado ao carrinho!");
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Carregando produto...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <Link href="/products" className="text-blue-600 hover:underline block mb-6">
          ← Voltar para produtos
        </Link>

        <div className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* IMAGEM */}
          <div className="flex flex-col gap-4">
  {selectedImage ? (
    <img
      src={selectedImage}
      alt={product.name}
      className="w-full h-[500px] object-cover rounded-2xl shadow-lg border"
    />
  ) : (
    <div className="w-full h-[500px] bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
      Sem imagem
    </div>
  )}

  {product.images && product.images.length > 0 && (
    <div className="grid grid-cols-4 gap-3">
      {product.images.map((img: string, index: number) => (
        <button
          key={index}
          type="button"
          onClick={() => setSelectedImage(img)}
          className={`border rounded-xl overflow-hidden hover:border-blue-600 transition ${
            selectedImage === img ? "border-blue-600" : "border-gray-200"
          }`}
        >
          <img src={img} className="w-full h-20 object-cover" />
        </button>
      ))}
    </div>
  )}
</div>
          {/* INFO */}
         <div className="flex flex-col gap-4">
  {/* Nome + Marca */}
  <div>
    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
      {product.name}
    </h1>

    <button
  type="button"
  onClick={() => {
    toggleFavorite(product.id);
    setFavorite(getFavorites().includes(product.id));
  }}
  className={`px-4 py-2 rounded-xl font-bold transition ${
    favorite ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
  }`}
>
  {favorite ? "♥ Favoritado" : "♡ Favoritar"}
</button>

    <p className="text-sm text-gray-500 mt-1">
      Marca: <span className="font-semibold text-gray-700">{product.brand}</span>
    </p>
  </div>

  {/* Categoria + Gênero */}
  <div className="flex flex-wrap gap-2">
    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
      {product.category}
    </span>

    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium capitalize">
      {product.gender}
    </span>
  </div>

  {/* Preço */}
  <div className="flex items-end gap-3">
    <p className="text-4xl font-extrabold text-black">
      R$ {Number(product.price).toFixed(2)}
    </p>

    <p className="text-sm text-gray-500 mb-1">
      em até <span className="font-semibold text-gray-700">12x</span>
    </p>
  </div>

  <hr className="my-2 border-gray-200" />

  {/* Variações */}
  <div>
    <h2 className="text-lg font-bold text-gray-900 mb-3">
      Selecione uma variação
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {product.variations.map((v: any, index: number) => {
        const isSelected =
          selectedVariation?.size === v.size && selectedVariation?.color === v.color;

        const outOfStock = v.stock <= 0;

        return (
          <button
            key={index}
            onClick={() => setSelectedVariation(v)}
            disabled={outOfStock}
            className={`border rounded-xl p-4 text-left transition flex flex-col gap-1
              ${
                isSelected
                  ? "border-black bg-black text-white shadow-md"
                  : "border-gray-200 bg-white hover:border-black hover:shadow-sm"
              }
              ${outOfStock ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            <p className="font-bold text-sm">
              Tamanho: <span className="font-extrabold">{v.size}</span>
            </p>

            <p className="text-sm">
              Cor: <span className="font-semibold">{v.color}</span>
            </p>

            <p className={`text-xs mt-1 ${outOfStock ? "text-red-500" : "text-green-600"}`}>
              {outOfStock ? "Sem estoque" : `Estoque: ${v.stock}`}
            </p>
          </button>
        );
      })}
    </div>
  </div>

  <hr className="my-2 border-gray-200" />

  {/* Quantidade */}
  <div>
    <p className="font-bold text-gray-900 mb-2">Quantidade</p>

    <div className="flex items-center gap-3">
      <button
        type="button"
        className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 font-bold text-xl transition"
        onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
      >
        -
      </button>

      <span className="text-lg font-extrabold w-10 text-center">{quantity}</span>

      <button
        type="button"
        className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 font-bold text-xl transition"
        onClick={() => setQuantity((q) => q + 1)}
      >
        +
      </button>
    </div>
  </div>

  {/* Botão adicionar */}
  <button
    className={`mt-3 w-full p-4 rounded-xl font-bold text-lg transition
      ${
        !selectedVariation || selectedVariation.stock <= 0
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : "bg-black text-white hover:bg-gray-800"
      }
    `}
    onClick={handleAddToCart}
    disabled={!selectedVariation || selectedVariation.stock <= 0}
  >
    Adicionar ao Carrinho
  </button>

  {/* Link carrinho */}
  <Link
    href="/cart"
    className="block text-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
  >
    Ir para o carrinho →
  </Link>
</div>
        </div>
      </div>
    </div>
  );
}