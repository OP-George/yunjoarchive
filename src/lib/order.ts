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
  id?: string;
  items: CartItem[];
  customer: CheckoutInfo;
  subtotal: number;
  shipping: number;
  total: number;
};

export type OrderStatus = "pending_payment" | "paid" | "cancelled";

export type OrderRecord = PendingOrder & {
  id: string;
  userId: string | null;
  status: OrderStatus;
  createdAt: string;
};

export const ORDER_STORAGE_KEY = "yunjoarchive-pending-order";
