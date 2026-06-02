export function placeholderImage(productName, productId) {
  const label = encodeURIComponent((productName || 'Produkt').slice(0, 22));
  return `https://placehold.co/1000x1000/ffffff/475569?text=${label}&font=source-sans-pro`;
}
