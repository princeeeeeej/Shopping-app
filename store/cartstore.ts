import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartStore } from "./types";



export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item, qty = 1) => {
        const exists = get().items.find((i) => i.id === item.id);
        if (exists) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + qty } : i,
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, { ...item, quantity: qty }],
          }));
        }
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: qty } : i,
          ),
        })),
    }),
    { name: "cart-storage" },
  ),
);
