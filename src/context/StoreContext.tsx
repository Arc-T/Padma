"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { PRODUCTS, Product } from "@/data/products";
import {
  DemoAddress,
  DemoOrder,
  DemoUserProfile,
  DEMO_DISCOUNT_CODES,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  INITIAL_USER_PROFILE,
} from "@/data/account";
import { toPersianDigits } from "@/lib/persian";

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "info" | "error";
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
  addresses: DemoAddress[];
  userProfile: DemoUserProfile;
  discountCode: string | null;
  discountPercent: number;
  toast: ToastMessage | null;
  cartCount: number;
  cartSubtotal: number;
  productDiscountTotal: number;
  couponDiscountTotal: number;
  shippingCost: number;
  freeShippingThreshold: number;
  finalTotal: number;
  hydrated: boolean;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyDiscountCode: (code: string) => { ok: boolean; message: string };
  removeDiscountCode: () => void;
  placeOrder: (params: {
    recipient: string;
    phone: string;
    address: string;
    deliveryLabel: string;
    paymentLabel: string;
  }) => DemoOrder;
  addAddress: (address: Omit<DemoAddress, "id">) => void;
  removeAddress: (id: string) => void;
  updateProfile: (profile: Partial<DemoUserProfile>) => void;
  showToast: (text: string, tone?: "success" | "info" | "error") => void;
  getProduct: (productId: string) => Product | undefined;
}

const FREE_SHIPPING_THRESHOLD = 1500000;
const STANDARD_SHIPPING = 50000;
const STORAGE_KEY = "padma_store_state_v1";

const DEFAULT_CART: CartItem[] = [
  { productId: "prod-rosewater", quantity: 1 },
  { productId: "prod-moisturizer", quantity: 1 },
];

const DEFAULT_WISHLIST: string[] = [
  "prod-rose-soap",
  "prod-argan",
  "prod-moisturizer",
];

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [wishlist, setWishlist] = useState<string[]>(DEFAULT_WISHLIST);
  const [orders, setOrders] = useState<DemoOrder[]>(INITIAL_ORDERS);
  const [addresses, setAddresses] = useState<DemoAddress[]>(INITIAL_ADDRESSES);
  const [userProfile, setUserProfile] = useState<DemoUserProfile>(INITIAL_USER_PROFILE);
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.addresses)) setAddresses(parsed.addresses);
        if (parsed.userProfile) setUserProfile(parsed.userProfile);
        if (parsed.discountCode) {
          setDiscountCode(parsed.discountCode);
          setDiscountPercent(Number(parsed.discountPercent || 0));
        }
      }
    } catch {
      // Ignore storage read issues in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          wishlist,
          orders,
          addresses,
          userProfile,
          discountCode,
          discountPercent,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [cart, wishlist, orders, addresses, userProfile, discountCode, discountPercent, hydrated]);

  const showToast = useCallback((text: string, tone: "success" | "info" | "error" = "success") => {
    const id = Date.now();
    setToast({ id, text, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  }, []);

  const getProduct = useCallback((productId: string) => {
    return PRODUCTS.find((p) => p.id === productId);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      if (!product.inStock) {
        showToast("این محصول در حال حاضر ناموجود است.", "error");
        return;
      }
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [...prev, { productId, quantity }];
      });
      showToast(`«${product.name}» به سبد خرید اضافه شد.`, "success");
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      if (product) {
        showToast(`«${product.name}» از سبد خرید حذف شد.`, "info");
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setDiscountCode(null);
    setDiscountPercent(0);
    showToast("سبد خرید خالی شد.", "info");
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`«${product.name}» از علاقه‌مندی‌ها حذف شد.`, "info");
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`«${product.name}» به علاقه‌مندی‌ها اضافه شد.`, "success");
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);

  const productDiscountTotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    if (!p || !p.originalPrice || p.originalPrice <= p.price) return sum;
    return sum + (p.originalPrice - p.price) * item.quantity;
  }, 0);

  const couponDiscountTotal =
    discountPercent > 0 ? Math.round((cartSubtotal * discountPercent) / 100) : 0;

  const shippingCost =
    cart.length === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;

  const finalTotal = Math.max(0, cartSubtotal - couponDiscountTotal + shippingCost);

  const applyDiscountCode = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      const found = DEMO_DISCOUNT_CODES.find((c) => c.code === normalized);
      if (!found) {
        return { ok: false, message: "کد تخفیف واردشده معتبر نیست. (کدهای نمونه: PADMA10 یا BAHAR20)" };
      }
      if (cartSubtotal < found.minOrder) {
        return {
          ok: false,
          message: `حداقل مبلغ سفارش برای این کد ${toPersianDigits(found.minOrder.toLocaleString())} تومان است.`,
        };
      }
      setDiscountCode(found.code);
      setDiscountPercent(found.percent);
      showToast(`کد تخفیف ${found.code} با موفقیت اعمال شد.`, "success");
      return { ok: true, message: `${found.title} اعمال شد.` };
    },
    [cartSubtotal, showToast]
  );

  const removeDiscountCode = useCallback(() => {
    setDiscountCode(null);
    setDiscountPercent(0);
    showToast("کد تخفیف حذف شد.", "info");
  }, [showToast]);

  const placeOrder = useCallback(
    (params: {
      recipient: string;
      phone: string;
      address: string;
      deliveryLabel: string;
      paymentLabel: string;
    }): DemoOrder => {
      const firstProd = cart.length > 0 ? PRODUCTS.find((p) => p.id === cart[0].productId) : PRODUCTS[0];
      const names = cart
        .map((i) => {
          const p = PRODUCTS.find((prod) => prod.id === i.productId);
          return p ? `${p.name} (${toPersianDigits(i.quantity)} عدد)` : "";
        })
        .filter(Boolean)
        .join(" + ");

      const randomNum = 100250 + orders.length;
      const newOrder: DemoOrder = {
        id: `#${toPersianDigits(randomNum)}`,
        date: "۱۴۰۴/۰۹/۲۰",
        status: "processing",
        statusLabel: "در حال پردازش",
        total: finalTotal,
        thumbnail: firstProd?.image || "/images/prod-rosewater.jpg",
        itemsSummary: names || "سفارش محصولات طبیعی پادما",
        shippingAddress: params.address,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setDiscountCode(null);
      setDiscountPercent(0);
      setUserProfile((prev) => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + 45 }));
      showToast(`سفارش ${newOrder.id} با موفقیت ثبت شد!`, "success");
      return newOrder;
    },
    [cart, finalTotal, orders.length, showToast]
  );

  const addAddress = useCallback(
    (address: Omit<DemoAddress, "id">) => {
      const created: DemoAddress = { ...address, id: `addr-${Date.now()}` };
      setAddresses((prev) => [...prev, created]);
      showToast("آدرس جدید ذخیره شد.", "success");
    },
    [showToast]
  );

  const removeAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast("آدرس حذف شد.", "info");
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (partial: Partial<DemoUserProfile>) => {
      setUserProfile((prev) => ({ ...prev, ...partial }));
      showToast("اطلاعات کاربری با موفقیت به‌روزرسانی شد.", "success");
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        addresses,
        userProfile,
        discountCode,
        discountPercent,
        toast,
        cartCount,
        cartSubtotal,
        productDiscountTotal,
        couponDiscountTotal,
        shippingCost,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        finalTotal,
        hydrated,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyDiscountCode,
        removeDiscountCode,
        placeOrder,
        addAddress,
        removeAddress,
        updateProfile,
        showToast,
        getProduct,
      }}
    >
      {children}
      {/* Floating Persian Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-xl transition-all animate-fade-up"
          style={{
            backgroundColor:
              toast.tone === "error"
                ? "#8E1F40"
                : toast.tone === "info"
                  ? "#243B23"
                  : "#2D4C2B",
            borderColor: "rgba(215, 184, 114, 0.45)",
            color: "#FBF7EE",
          }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#E5C16C]" />
          <span>{toast.text}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
