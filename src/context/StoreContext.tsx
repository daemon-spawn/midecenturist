'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type Store = {
  cart: number[];
  inCart: (id: number) => boolean;
  toggleCart: (id: number) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
};

const StoreContext = createContext<Store | null>(null);

/** Cart contents plus the open state of the cart drawer and the menu overlay. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleCart = useCallback((id: number) => {
    setCart((c) => {
      const has = c.includes(id);
      if (!has) setCartOpen(true); // adding a piece opens the drawer
      return has ? c.filter((x) => x !== id) : [...c, id];
    });
  }, []);

  const value = useMemo<Store>(
    () => ({ cart, inCart: (id) => cart.includes(id), toggleCart, cartOpen, setCartOpen, menuOpen, setMenuOpen }),
    [cart, toggleCart, cartOpen, menuOpen],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
