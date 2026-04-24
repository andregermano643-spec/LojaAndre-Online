export function getFavorites(): string[] {
  const data = localStorage.getItem("favorites");
  return data ? JSON.parse(data) : [];
}

export function addFavorite(productId: string) {
  const favorites = getFavorites();

  if (!favorites.includes(productId)) {
    favorites.push(productId);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
}

export function removeFavorite(productId: string) {
  const favorites = getFavorites().filter((id) => id !== productId);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

export function isFavorite(productId: string): boolean {
  const favorites = getFavorites();
  return favorites.includes(productId);
}

export function toggleFavorite(productId: string) {
  if (isFavorite(productId)) {
    removeFavorite(productId);
  } else {
    addFavorite(productId);
  }
}