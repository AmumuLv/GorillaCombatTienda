import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productos, type Producto } from "@/data/products";

export type CartItem = { id: string; cantidad: number };

type CartContextValue = {
  items: CartItem[];
  detalle: { producto: Producto; cantidad: number }[];
  totalItems: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, cantidad?: number) => void;
  setCantidad: (id: string, cantidad: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "gorilla-combat-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      /* ignora almacenamiento no disponible */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignora almacenamiento no disponible */
    }
  }, [items, hydrated]);

  const add = useCallback((id: string, cantidad = 1) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.id === id);
      if (existe) return prev.map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + cantidad } : i));
      return [...prev, { id, cantidad }];
    });
  }, []);

  const setCantidad = useCallback((id: string, cantidad: number) => {
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, cantidad } : i)),
    );
  }, []);

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const detalle = items
      .map((i) => {
        const producto = productos.find((p) => p.id === i.id);
        return producto ? { producto, cantidad: i.cantidad } : null;
      })
      .filter((x): x is { producto: Producto; cantidad: number } => x !== null);

    return {
      items,
      detalle,
      totalItems: detalle.reduce((acc, d) => acc + d.cantidad, 0),
      subtotal: detalle.reduce((acc, d) => acc + d.cantidad * d.producto.precio, 0),
      open,
      setOpen,
      add,
      setCantidad,
      remove,
      clear,
    };
  }, [items, open, add, setCantidad, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}