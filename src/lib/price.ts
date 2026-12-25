export function formatPrice(price?: number) {
  if (price == null || Number.isNaN(price)) return undefined;
  return `${price.toLocaleString("ko-KR")}원`;
}
