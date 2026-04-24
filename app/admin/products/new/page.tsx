"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("masculino");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [mainImage, setMainImage] = useState<string>("");

  const [variations, setVariations] = useState<any[]>([
    { size: "", color: "", stock: 0 },
  ]);

  function addVariation() {
    setVariations([...variations, { size: "", color: "", stock: 0 }]);
  }

  function updateVariation(index: number, field: string, value: any) {
    const updated = [...variations];
    updated[index][field] = value;
    setVariations(updated);
  }

  function removeVariation(index: number) {
    if (variations.length === 1) return;
    const updated = variations.filter((_, i) => i !== index);
    setVariations(updated);
  }

  function saveProduct(e: any) {
    e.preventDefault();

    const data = localStorage.getItem("products");
    const products = data ? JSON.parse(data) : [];

    const newProduct = {
      id: crypto.randomUUID(),
      name,
      brand,
      category,
      gender,
      type,
      price: Number(price),
      images,
      image: mainImage,
    
      variations,
      createdAt: new Date().toISOString(),
      
    };

    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    router.push("/admin/products");
  }

  return (
    <div>
      <h1 className="text-4xl font-extrabold mb-8 text-black">Novo Produto</h1>

      <form
        onSubmit={saveProduct}
        className="bg-white p-6 rounded-xl shadow flex flex-col gap-4 max-w-2xl"
      >
        <input
          className="border p-3 rounded"
          placeholder="Nome do produto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded"
          placeholder="Marca (Nike, Adidas...)"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded"
          placeholder="Categoria (Camisas, Calças...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <div className="flex flex-col gap-3">
  <label className="font-bold text-blue-950">Imagens do Produto</label>

  <input
    type="file"
    accept="image/*"
    multiple
    className="border p-3 rounded-xl"
    onChange={(e) => {
      const files = e.target.files;
      if (!files) return;

      const newImages: string[] = [];

      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);

          if (newImages.length === files.length) {
            const updated = [...images, ...newImages];
            setImages(updated);

            if (!mainImage && updated.length > 0) {
              setMainImage(updated[0]);
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }}
  />

  {images.length > 0 && (
    <div className="grid grid-cols-3 gap-3">
      {images.map((img, index) => (
        <button
          type="button"
          key={index}
          onClick={() => setMainImage(img)}
          className={`border rounded-xl overflow-hidden ${
            mainImage === img ? "border-blue-600" : "border-gray-200"
          }`}
        >
          <img src={img} className="w-full h-24 object-cover" />
        </button>
      ))}
    </div>
  )}

  {mainImage && (
    <p className="text-sm text-gray-500">
      Clique em uma imagem para definir como principal.
    </p>
  )}
</div>

        <select
          className="border p-3 rounded"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="infantil">Infantil</option>
          <option value="unissex">Unissex</option>
        </select>

        <input
          className="border p-3 rounded"
          placeholder="Tipo (Camisa, Calça, Jaqueta...)"
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded"
          placeholder="Preço"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded"
          placeholder="URL da imagem (opcional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <hr />

        <div className="flex justify-between items-center">
          <h2 className="font-bold text-lg">
            Variações (Tamanho / Cor / Estoque)
          </h2>

          <button
            type="button"
            onClick={addVariation}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            + Adicionar
          </button>
        </div>

        {variations.map((v, index) => (
          <div
            key={index}
            className="border p-4 rounded flex flex-col gap-3 bg-gray-50"
          >
            <input
              className="border p-2 rounded"
              placeholder="Tamanho (P, M, G...)"
              value={v.size}
              onChange={(e) => updateVariation(index, "size", e.target.value)}
              required
            />

            <input
              className="border p-2 rounded"
              placeholder="Cor (Preto, Branco...)"
              value={v.color}
              onChange={(e) => updateVariation(index, "color", e.target.value)}
              required
            />

            <input
              className="border p-2 rounded"
              placeholder="Estoque"
              type="number"
              value={v.stock}
              onChange={(e) =>
                updateVariation(index, "stock", Number(e.target.value))
              }
              required
            />

            <button
              type="button"
              onClick={() => removeVariation(index)}
              className="text-red-600 hover:underline"
            >
              Remover
            </button>
          </div>
        ))}

        <button className="bg-green-600 text-white p-3 rounded hover:bg-green-700">
          Salvar Produto
        </button>
      </form>
    </div>
  );
}