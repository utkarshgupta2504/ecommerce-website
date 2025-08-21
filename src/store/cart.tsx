"use client";
import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { Product } from "@/types/product";

export type CartItem = { id: number; qty: number; product: Product };

type State = { items: Record<number, CartItem> };

type Action =
  | { type: "ADD"; product: Product; qty?: number }
  | { type: "REMOVE"; id: number }
  | { type: "DECREMENT"; id: number }
  | { type: "LOAD"; state: State };

const CartContext = createContext<{
  state: State;
  add: (p: Product, qty?: number) => void;
  remove: (id: number) => void;
  decrement: (id: number) => void;
} | null>(null);

const STORAGE_KEY = "ea.cart.v1";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const existing = state.items[action.product.id];
      const nextQty = (existing?.qty || 0) + (action.qty || 1);
      return {
        items: {
          ...state.items,
          [action.product.id]: { id: action.product.id, qty: nextQty, product: action.product },
        },
      };
    }
    case "REMOVE": {
      const rest = { ...state.items };
      delete rest[action.id];
      return { items: rest };
    }
    case "DECREMENT": {
      const existing = state.items[action.id];
      if (!existing) return state;
      const nextQty = existing.qty - 1;
      if (nextQty <= 0) {
        const rest = { ...state.items };
        delete rest[action.id];
        return { items: rest };
      }
      return {
        items: {
          ...state.items,
          [action.id]: { ...existing, qty: nextQty },
        },
      };
    }
    case "LOAD":
      return action.state;
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: {} });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "LOAD", state: JSON.parse(raw) });
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const value = useMemo(
    () => ({
      state,
      add: (p: Product, qty?: number) => dispatch({ type: "ADD", product: p, qty }),
      remove: (id: number) => dispatch({ type: "REMOVE", id }),
      decrement: (id: number) => dispatch({ type: "DECREMENT", id }),
    }),
    [state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
