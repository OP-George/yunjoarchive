export type CartItem = {
  id: number;
  title: string;
  detailSlug: string;
  imageSrc: string;
  price: number;
  quantity: number;
};

export const CART_STORAGE_KEY = "yunjoarchive-cart";

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
