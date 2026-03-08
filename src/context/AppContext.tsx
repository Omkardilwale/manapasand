"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from "react";
import type { MenuItem } from "@/data/menu";

export interface Address {
  id: string;
  label: string;
  address: string;
  landmark?: string;
  city: string;
  pincode: string;
  phone: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  address: Address;
  placedAt: string;
  etaMinutes: number;
}

const ORDERS_STORAGE_KEY = "manapasand_orders";

function getStoredOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = sessionStorage.getItem(ORDERS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveOrdersToStorage(orders: Order[]) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }
}

interface AppContextType {
  isLoggedIn: boolean;
  mobile: string;
  login: (mobile: string) => void;
  logout: () => void;
  addresses: Address[];
  addAddress: (addr: Omit<Address, "id">) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem, qty?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  cartTotal: number;
  clearCart: () => void;
  currentOrder: Order | null;
  placeOrder: (address: Address) => void;
  orders: Order[];
}

const STORAGE_KEYS = {
  loggedIn: "manapasand_logged_in",
  mobile: "manapasand_mobile",
  addresses: "manapasand_addresses",
  cart: "manapasand_cart",
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobile, setMobile] = useState("");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setOrders(getStoredOrders());
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLoggedIn(localStorage.getItem(STORAGE_KEYS.loggedIn) === "true");
      setMobile(localStorage.getItem(STORAGE_KEYS.mobile) || "");
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.addresses);
        if (saved) setAddresses(JSON.parse(saved));
      } catch {}
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.cart);
        if (saved) setCart(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const login = useCallback((m: string) => {
    setIsLoggedIn(true);
    setMobile(m);
    localStorage.setItem(STORAGE_KEYS.loggedIn, "true");
    localStorage.setItem(STORAGE_KEYS.mobile, m);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setMobile("");
    localStorage.removeItem(STORAGE_KEYS.loggedIn);
    localStorage.removeItem(STORAGE_KEYS.mobile);
  }, []);

  const addAddress = useCallback((addr: Omit<Address, "id">) => {
    const newAddr: Address = {
      ...addr,
      id: `addr_${Date.now()}`,
    };
    setAddresses((prev) => {
      const next = [...prev, newAddr];
      localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(next));
      return next;
    });
  }, []);

  const addToCart = useCallback((item: MenuItem, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      let next: CartItem[];
      if (existing) {
        next = prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + qty } : i
        );
      } else {
        next = [...prev, { ...item, quantity: qty }];
      }
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.id !== itemId);
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        const next = prev.filter((i) => i.id !== itemId);
        localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next));
        return next;
      }
      const next = prev.map((i) =>
        i.id === itemId ? { ...i, quantity: qty } : i
      );
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem(STORAGE_KEYS.cart);
  }, []);

  const placeOrder = useCallback((address: Address) => {
    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const etaMinutes = 25 + Math.floor(Math.random() * 15);
    const order: Order = {
      id: `ORD${Date.now()}`,
      items: [...cart],
      total,
      address,
      placedAt: new Date().toISOString(),
      etaMinutes,
    };
    setCurrentOrder(order);
    setOrders((prev) => {
      const next = [order, ...prev];
      saveOrdersToStorage(next);
      return next;
    });
    clearCart();
  }, [cart, clearCart]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        mobile,
        login,
        logout,
        addresses,
        addAddress,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartTotal,
        clearCart,
        currentOrder,
        placeOrder,
        orders,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
