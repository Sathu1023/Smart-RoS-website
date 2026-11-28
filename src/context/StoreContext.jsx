// ============================================================
//  StoreContext.jsx — Shared real-time state across Web, Mobile & Admin
//  Syncs across browser tabs via localStorage + storage events.
// ============================================================
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { MENU as DEFAULT_MENU, INITIAL_CART } from "../data/menuData";

const STORAGE_KEYS = {
  MENU:   "valai_ilai_menu_v1",
  CART:   "valai_ilai_cart_v1",
  ORDERS: "valai_ilai_orders_v1",
  ACTIVE: "valai_ilai_active_order_v1",
  THEME:  "valai_ilai_theme_v1",
};

const SAMPLE_ORDERS = [
  {
    id: "V13847",
    createdAt: "10:24 AM",
    orderType: "takeaway", // "takeaway" | "delivery"
    customer: {
      name: "Karthik Raja",
      phone: "9876543210",
      address: "",
      pickupNote: "In 15 mins",
    },
    items: [
      { id: 1, name: "Chicken Biryani", price: 299, qty: 1, image: "/images/biryani.jpg" },
      { id: 3, name: "Veg Noodles", price: 199, qty: 1, image: "/images/noodles.jpg" },
    ],
    total: 498,
    paymentMethod: "online", // "online" | "cod"
    paymentStatus: "Paid (Advance)",
    paymentRef: "UPI-984210",
    callVerified: true,
    status: "preparing", // "pending" | "preparing" | "ready" | "rejected"
    readyNotifiedAt: null,
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [menu, setMenu] = useState(() => readStorage(STORAGE_KEYS.MENU, DEFAULT_MENU));
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, INITIAL_CART));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, SAMPLE_ORDERS));
  const [activeOrderId, setActiveOrderId] = useState(() =>
    readStorage(STORAGE_KEYS.ACTIVE, SAMPLE_ORDERS[0].id)
  );
  const [toast, setToast] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [viewMode, setViewMode] = useState("customer"); // "customer" | "admin"
  const [readyAlert, setReadyAlert] = useState(null);
  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.THEME, "dark"));

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme)); } catch {}
  }, [theme]);

  // Persist changes
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menu)); } catch {}
  }, [menu]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders)); } catch {}
  }, [orders]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.ACTIVE, JSON.stringify(activeOrderId)); } catch {}
  }, [activeOrderId]);

  // Cross-tab sync (if Admin is open in one tab and Customer in another)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEYS.MENU && e.newValue) setMenu(JSON.parse(e.newValue));
      if (e.key === STORAGE_KEYS.ORDERS && e.newValue) {
        const nextOrders = JSON.parse(e.newValue);
        setOrders(nextOrders);
        const active = nextOrders.find((o) => o.id === activeOrderId);
        if (active && active.status === "ready") {
          setReadyAlert(active);
        }
      }
      if (e.key === STORAGE_KEYS.ACTIVE && e.newValue) {
        setActiveOrderId(JSON.parse(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [activeOrderId]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? "" : curr)), 2200);
  }, []);

  // Cart operations
  const addToCart = useCallback(
    (item) => {
      const menuItem = menu.find((m) => m.id === item.id);
      if (!menuItem || menuItem.stock <= 0) return;
      setCart((prev) => {
        const nextQty = Math.min((prev[item.id] || 0) + 1, menuItem.stock);
        return { ...prev, [item.id]: nextQty };
      });
      showToast(`${item.name} added to cart`);
    },
    [menu, showToast]
  );

  const removeFromCart = useCallback((id) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  }, []);

  const deleteFromCart = useCallback((id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  // Place Order (from CheckoutModal)
  const placeOrder = useCallback(
    ({ orderType, customer, paymentMethod, paymentRef }) => {
      const cartItems = menu
        .filter((m) => cart[m.id] > 0)
        .map((m) => ({
          id: m.id,
          name: m.name,
          price: m.price,
          qty: Math.min(cart[m.id], m.stock),
          image: m.image,
        }));

      if (cartItems.length === 0) return null;

      const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const newOrder = {
        id: `V${Math.floor(14000 + Math.random() * 85000)}`,
        createdAt: timeStr,
        orderType,
        customer,
        items: cartItems,
        total,
        paymentMethod,
        paymentStatus:
          paymentMethod === "online" ? "Paid (Advance)" : "Cash on Order (Call Verify Pending)",
        paymentRef: paymentRef || (paymentMethod === "online" ? `PAY-${Date.now().toString().slice(-6)}` : "COD"),
        callVerified: paymentMethod === "online",
        status: "pending", // goes to Shop Admin for Accept / Reject
        readyNotifiedAt: null,
      };

      // Deduct live stock
      setMenu((prev) =>
        prev.map((m) => {
          const ordered = cartItems.find((c) => c.id === m.id);
          if (!ordered) return m;
          const nextStock = Math.max(0, m.stock - ordered.qty);
          return { ...m, stock: nextStock, low: nextStock > 0 && nextStock <= 3 };
        })
      );

      setOrders((prev) => [newOrder, ...prev]);
      setActiveOrderId(newOrder.id);
      setCart({});
      setCheckoutOpen(false);
      showToast(`Order #${newOrder.id} sent to Kitchen Admin!`);
      return newOrder;
    },
    [cart, menu, showToast]
  );

  // Admin actions
  const verifyOrderCall = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                callVerified: true,
                paymentStatus: "Cash on Order (Call Verified ✓)",
              }
            : o
        )
      );
      showToast(`Call verified for Order #${orderId}`);
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, nextStatus) => {
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      let updatedOrder = null;

      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          updatedOrder = {
            ...o,
            status: nextStatus,
            readyNotifiedAt: nextStatus === "ready" ? nowStr : o.readyNotifiedAt,
          };
          return updatedOrder;
        })
      );

      if (nextStatus === "preparing") {
        showToast(`Order #${orderId} Accepted → In Progress`);
      } else if (nextStatus === "ready") {
        showToast(`Order #${orderId} Marked Ready — Customer Notified!`);
        if (orderId === activeOrderId || updatedOrder) {
          setReadyAlert(updatedOrder);
        }
      } else if (nextStatus === "rejected") {
        showToast(`Order #${orderId} Rejected`);
      }
    },
    [activeOrderId, showToast]
  );

  const restockItem = useCallback((id, delta) => {
    setMenu((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextStock = Math.max(0, m.stock + delta);
        return { ...m, stock: nextStock, low: nextStock > 0 && nextStock <= 3 };
      })
    );
  }, []);

  const activeOrder = orders.find((o) => o.id === activeOrderId) || orders[0] || null;

  return (
    <StoreContext.Provider
      value={{
        menu,
        cart,
        orders,
        activeOrder,
        activeOrderId,
        setActiveOrderId,
        toast,
        showToast,
        checkoutOpen,
        setCheckoutOpen,
        viewMode,
        setViewMode,
        readyAlert,
        setReadyAlert,
        theme,
        toggleTheme,
        addToCart,
        removeFromCart,
        deleteFromCart,
        placeOrder,
        verifyOrderCall,
        updateOrderStatus,
        restockItem,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
