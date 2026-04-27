import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "./cart";

export type OrderStatus = "Placed" | "Preparing" | "Out for Delivery" | "Delivered";

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: CartItem[];
  total: number;
  address: string;
  area: string;
  payment: "UPI" | "Card" | "COD";
  status: OrderStatus;
  createdAt: number;
}

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  placeId: string;
  placeName: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
  status: "Confirmed" | "Cancelled" | "Completed";
  createdAt: number;
}

interface OrdersState {
  orders: Order[];
  reservations: Reservation[];
  placeOrder: (o: Omit<Order, "id" | "createdAt" | "status">) => Order;
  updateStatus: (id: string, status: OrderStatus) => void;
  addReservation: (r: Omit<Reservation, "id" | "createdAt" | "status">) => Reservation;
  cancelReservation: (id: string) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      reservations: [],
      placeOrder: (o) => {
        const order: Order = { ...o, id: crypto.randomUUID(), createdAt: Date.now(), status: "Placed" };
        set({ orders: [order, ...get().orders] });
        return order;
      },
      updateStatus: (id, status) =>
        set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
      addReservation: (r) => {
        const res: Reservation = { ...r, id: crypto.randomUUID(), createdAt: Date.now(), status: "Confirmed" };
        set({ reservations: [res, ...get().reservations] });
        return res;
      },
      cancelReservation: (id) =>
        set({
          reservations: get().reservations.map((r) =>
            r.id === id ? { ...r, status: "Cancelled" } : r
          ),
        }),
    }),
    { name: "nashik-bites-orders" }
  )
);
