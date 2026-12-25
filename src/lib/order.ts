import { type CartItem } from "@/lib/cart";

export type CheckoutInfo = {
  name: string;
  phone: string;
  email: string;
  postalCode: string;
  address: string;
  addressDetail: string;
  memo: string;
};

export type PendingOrder = {
  items: CartItem[];
  customer: CheckoutInfo;
  subtotal: number;
  shipping: number;
  total: number;
};

export const ORDER_STORAGE_KEY = "yunjoarchive-pending-order";
