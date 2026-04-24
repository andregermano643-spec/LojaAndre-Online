export function decreaseStock(cartItems: any[]) {
  const data = localStorage.getItem("products");
  const products = data ? JSON.parse(data) : [];

  const updatedProducts = products.map((product: any) => {
    const itemsFromThisProduct = cartItems.filter(
      (item: any) => item.id === product.id
    );

    if (itemsFromThisProduct.length === 0) return product;

    const updatedVariations = product.variations.map((variation: any) => {
      const foundItem = itemsFromThisProduct.find(
        (item: any) =>
          item.size === variation.size && item.color === variation.color
      );

      if (!foundItem) return variation;

      return {
        ...variation,
        stock: variation.stock - foundItem.quantity,
      };
    });

    return {
      ...product,
      variations: updatedVariations,
    };
  });

  localStorage.setItem("products", JSON.stringify(updatedProducts));
}
export function validateStock(cartItems: any[]) {
  const data = localStorage.getItem("products");
  const products = data ? JSON.parse(data) : [];

  for (const item of cartItems) {
    const product = products.find((p: any) => p.id === item.id);

    if (!product) {
      return `Produto não encontrado: ${item.name}`;
    }

    const variation = product.variations.find(
      (v: any) => v.size === item.size && v.color === item.color
    );

    if (!variation) {
      return `Variação não encontrada: ${item.name} (${item.size}/${item.color})`;
    }

    if (variation.stock < item.quantity) {
      return `Estoque insuficiente para ${item.name} (${item.size}/${item.color}). Disponível: ${variation.stock}`;
    }
  }

  return null; // estoque ok
}