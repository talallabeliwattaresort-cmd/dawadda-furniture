import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Product } from '../data/kadallaData';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedFinish?: string;
}

export interface StoreActionsValue {
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setActiveProduct: (product: Product | null) => void;
  addToCart: (product: Product, quantity?: number, finish?: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
}

export interface StoreDataValue {
  cart: CartItem[];
  wishlist: string[];
  wishlistSet: ReadonlySet<string>;
  cartCount: number;
  cartSubtotal: number;
  isWishlisted: (productId: string) => boolean;
}

export interface StoreOverlayValue {
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  activeProduct: Product | null;
}

type StoreContextValue = StoreActionsValue & StoreDataValue & StoreOverlayValue;

const StoreActionsContext = createContext<StoreActionsValue | null>(null);
const StoreDataContext = createContext<StoreDataValue | null>(null);
const StoreOverlayContext = createContext<StoreOverlayValue | null>(null);

const CART_STORAGE_KEY = 'kadalla_cart_v1';
const WISHLIST_STORAGE_KEY = 'kadalla_wishlist_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const addToCart = useCallback((product: Product, quantity = 1, finish?: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
          selectedFinish: finish ?? next[idx].selectedFinish,
        };
        return next;
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedFinish: finish ?? product.woodOrMaterial,
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist]);

  const isWishlisted = useCallback(
    (productId: string) => wishlistSet.has(productId),
    [wishlistSet]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  // Completely stable actions reference — never triggers consumer re-renders
  const actionsValue = useMemo<StoreActionsValue>(
    () => ({
      setCartOpen,
      setWishlistOpen,
      setSearchOpen,
      setActiveProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
    }),
    [addToCart, clearCart, removeFromCart, toggleWishlist, updateQuantity]
  );

  const dataValue = useMemo<StoreDataValue>(
    () => ({
      cart,
      wishlist,
      wishlistSet,
      cartCount,
      cartSubtotal,
      isWishlisted,
    }),
    [cart, cartCount, cartSubtotal, isWishlisted, wishlist, wishlistSet]
  );

  const overlayValue = useMemo<StoreOverlayValue>(
    () => ({
      isCartOpen,
      isWishlistOpen,
      isSearchOpen,
      activeProduct,
    }),
    [activeProduct, isCartOpen, isSearchOpen, isWishlistOpen]
  );

  return (
    <StoreActionsContext.Provider value={actionsValue}>
      <StoreDataContext.Provider value={dataValue}>
        <StoreOverlayContext.Provider value={overlayValue}>
          {children}
        </StoreOverlayContext.Provider>
      </StoreDataContext.Provider>
    </StoreActionsContext.Provider>
  );
};

export function useStoreActions(): StoreActionsValue {
  const ctx = useContext(StoreActionsContext);
  if (!ctx) throw new Error('useStoreActions must be used inside StoreProvider');
  return ctx;
}

export function useStoreData(): StoreDataValue {
  const ctx = useContext(StoreDataContext);
  if (!ctx) throw new Error('useStoreData must be used inside StoreProvider');
  return ctx;
}

export function useStoreOverlays(): StoreOverlayValue {
  const ctx = useContext(StoreOverlayContext);
  if (!ctx) throw new Error('useStoreOverlays must be used inside StoreProvider');
  return ctx;
}

export function useStore(): StoreContextValue {
  const actions = useStoreActions();
  const data = useStoreData();
  const overlays = useStoreOverlays();
  return useMemo(
    () => ({ ...actions, ...data, ...overlays }),
    [actions, data, overlays]
  );
}
