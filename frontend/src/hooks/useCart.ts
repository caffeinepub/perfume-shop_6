import { createContext, useContext, useState, useEffect, useCallback, ReactNode, createElement } from 'react';
import { Perfume, ExternalBlob } from '../backend';

export interface CartItem {
  perfume: Perfume;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (perfume: Perfume, quantity?: number) => void;
  updateQuantity: (perfumeId: bigint, quantity: number) => void;
  removeItem: (perfumeId: bigint) => void;
  clearCart: () => void;
  subtotal: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'scent-co-cart';

function serializeCart(items: CartItem[]): string {
  return JSON.stringify(
    items.map((item) => ({
      perfume: {
        ...item.perfume,
        id: item.perfume.id.toString(),
        price: item.perfume.price.toString(),
        stock: item.perfume.stock.toString(),
        image: item.perfume.image.getDirectURL(),
      },
      quantity: item.quantity,
    }))
  );
}

function deserializeCart(raw: string): CartItem[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return parsed.map((item: any) => ({
      perfume: {
        ...item.perfume,
        id: BigInt(item.perfume.id),
        price: BigInt(item.perfume.price),
        stock: BigInt(item.perfume.stock),
        image: ExternalBlob.fromURL(item.perfume.image),
      },
      quantity: item.quantity,
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = sessionStorage.getItem(CART_STORAGE_KEY);
      if (stored) return deserializeCart(stored);
    } catch {}
    return [];
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(CART_STORAGE_KEY, serializeCart(items));
    } catch {}
  }, [items]);

  const addItem = useCallback((perfume: Perfume, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.perfume.id === perfume.id);
      if (existing) {
        return prev.map((i) =>
          i.perfume.id === perfume.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { perfume, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((perfumeId: bigint, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.perfume.id !== perfumeId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.perfume.id === perfumeId ? { ...i, quantity } : i))
      );
    }
  }, []);

  const removeItem = useCallback((perfumeId: bigint) => {
    setItems((prev) => prev.filter((i) => i.perfume.id !== perfumeId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.perfume.price) * item.quantity,
    0
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const value: CartContextType = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalItems,
  };

  return createElement(CartContext.Provider, { value }, children);
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
