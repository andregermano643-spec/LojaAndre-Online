export type CartItem = {
  id: string; // id do produto
  name: string;
  price: number;
  image?: string;
  size: string;
  color: string;
  quantity: number;
};

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addToCart(item: CartItem) {
  const cart = getCart();

  // Verifica se já existe produto com mesma variação (tamanho e cor)
  const existingIndex = cart.findIndex(
    (p) =>
      p.id === item.id &&
      p.size === item.size &&
      p.color === item.color
  );

  if (existingIndex !== -1) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveCart(cart);
}

export function removeFromCart(id: string, size: string, color: string) {
  const cart = getCart();

  const updated = cart.filter(
    (item) => !(item.id === id && item.size === size && item.color === color)
  );

  saveCart(updated);
}

export function updateQuantity(id: string, size: string, color: string, quantity: number) {
  const cart = getCart();

  const updated = cart.map((item) => {
    if (item.id === id && item.size === size && item.color === color) {
      return { ...item, quantity };
    }
    return item;
  });

  saveCart(updated);
}

export function clearCart() {
  localStorage.removeItem("cart");
}