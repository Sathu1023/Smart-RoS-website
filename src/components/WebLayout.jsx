// ============================================================
//  WebLayout.jsx  — Full Desktop / Tablet View
// ============================================================
import React, { useState, useMemo, useEffect } from "react";
import { CATEGORIES, RESTAURANT_INFO } from "../data/menuData";
import { useStore } from "../context/StoreContext";
import CheckoutModal from "./CheckoutModal";
import ReadyNotificationBanner from "./ReadyNotificationBanner";
import * as Icons from "./Icons";
import "../styles/WebLayout.css";

const STOCK_FILTERS = [
  { id: "all",       label: "All" },
  { id: "available", label: "Available" },
  { id: "low",       label: "Low Stock" },
  { id: "specials",  label: "Today's Specials" },
];

function stockTag(item) {
  if (item.stock === 0) {
    return (
      <span className="tag out">
        <Icons.X size={11} /> Sold out
      </span>
    );
  }
  if (item.low) {
    return (
      <span className="tag low">
        <Icons.AlertTriangle size={11} /> Low stock ({item.stock})
      </span>
    );
  }
  return (
    <span className={`tag ${item.stock <= 4 ? "out" : "ok"}`}>
      <Icons.Check size={11} /> {item.stock} left
    </span>
  );
}

function Toast({ msg }) {
  return <div className={`toast ${msg ? "show" : ""}`}>{msg}</div>;
}

function MenuCard({ item, onAdd }) {
  const outOfStock = item.stock === 0;
  return (
    <div className="menu-card">
      {item.best && (
        <span className="best-badge">
          <Icons.Star size={11} color="#f5b82e" /> Bestseller
        </span>
      )}
      <div className="card-img" aria-hidden="true">
        <img src={item.image} alt={item.name} />
      </div>
      <h3>{item.name}</h3>
      <div className="card-row">
        <span className="price">₹{item.price}</span>
        {stockTag(item)}
      </div>
      <button
        className="btn-primary btn-with-icon"
        disabled={outOfStock}
        onClick={() => !outOfStock && onAdd(item)}
      >
        {outOfStock ? (
          "Sold Out"
        ) : (
          <>
            <Icons.Cart size={15} /> Order Now
          </>
        )}
      </button>
    </div>
  );
}

function CartItem({ item, qty, onAdd, onRemove, onDelete }) {
  return (
    <div className="cart-item">
      <div className="cart-thumb">
        <img src={item.image} alt={item.name} />
      </div>
      <div>
        <b style={{ fontSize: 14 }}>{item.name}</b>
        <div className="price" style={{ fontSize: 17 }}>₹{item.price}</div>
        <div className="qty-ctrl">
          <button onClick={() => onRemove(item.id)} aria-label="Less">
            <Icons.Minus size={13} />
          </button>
          <span>{qty}</span>
          <button onClick={() => onAdd(item)} aria-label="More">
            <Icons.Plus size={13} />
          </button>
        </div>
      </div>
      <button className="del-btn" onClick={() => onDelete(item.id)} aria-label="Remove">
        <Icons.Trash size={17} color="#f87171" />
      </button>
    </div>
  );
}

function LiveStock({ menu, onFilterSelect }) {
  const available = menu.filter(i => i.stock > 0 && !i.low).length;
  const lowStock  = menu.filter(i => i.stock > 0 && i.low).length;
  const outStock  = menu.filter(i => i.stock === 0).length;
  return (
    <div className="stats-grid">
      <button type="button" className="stat-card s1" onClick={() => onFilterSelect("available")}>
        <span className="stat-label"><span className="stat-dot g" />Available Now</span>
        <b>{available} Item{available === 1 ? "" : "s"}</b>
      </button>
      <button type="button" className="stat-card s2" onClick={() => onFilterSelect("low")}>
        <span className="stat-label"><span className="stat-dot y" />Running Low</span>
        <b>{lowStock} Item{lowStock === 1 ? "" : "s"}</b>
      </button>
      <div className="stat-card s3">
        <span className="stat-label"><span className="stat-dot r" />Sold Out</span>
        <b>{outStock} Item{outStock === 1 ? "" : "s"}</b>
      </div>
    </div>
  );
}

function OrderTracker({ order }) {
  if (!order) return null;

  const isRejected  = order.status === "rejected";
  const isPreparing = order.status === "preparing" || order.status === "ready";
  const isReady     = order.status === "ready";

  return (
    <div id="status" className="box">
      <div className="card-row" style={{ marginBottom: 8 }}>
        <h3 className="heading-with-icon" style={{ marginBottom: 0 }}>
          <Icons.Package size={19} color="var(--o)" /> Order Status
        </h3>
      </div>
      <div className="card-row" style={{ marginBottom: 6 }}>
        <small className="inline-meta">
          Order #{order.id} ·{" "}
          {order.orderType === "delivery" ? (
            <><Icons.Delivery size={13} /> Delivery</>
          ) : (
            <><Icons.TakeAway size={13} /> Take Away</>
          )}
        </small>
        <span
          className="live-badge"
          style={isRejected ? { color: "#f87171", borderColor: "#7a2020", background: "#2a0f0f" } : undefined}
        >
          {isRejected ? "Rejected" : isReady ? "Ready" : "Live"}
        </span>
      </div>

      <div style={{ fontSize: 12, color: "var(--m)", marginBottom: 8 }}>
        {order.paymentStatus}
      </div>

      {isRejected ? (
        <div style={{ color: "#f87171", fontSize: 13, padding: "8px 0" }}>
          Sorry, this order was rejected by the kitchen. Please call us for details.
        </div>
      ) : (
        <div className="track">
          <div>
            <div className="track-dot done">
              <Icons.Check size={16} color="#4ade80" />
            </div>
            Order<br />Received<br />
            <small style={{ color: "var(--m)" }}>{order.createdAt}</small>
          </div>
          <div>
            <div className={`track-dot ${isReady ? "done" : isPreparing ? "active" : ""}`}>
              {isReady ? <Icons.Check size={16} color="#4ade80" /> : <Icons.Flame size={16} color={isPreparing ? "var(--o)" : "#889"} />}
            </div>
            Preparing<br />
            <small style={{ color: "var(--m)" }}>
              {order.status === "pending"
                ? order.paymentMethod === "cod" && !order.callVerified
                  ? "Call Verify..."
                  : "Waiting Accept"
                : isReady
                ? "Completed"
                : "In Progress"}
            </small>
          </div>
          <div>
            <div className={`track-dot ${isReady ? "done" : ""}`}>
              <Icons.Package size={16} color={isReady ? "#4ade80" : "#889"} />
            </div>
            Ready<br />
            <small style={{ color: "var(--m)" }}>
              {isReady ? `${order.readyNotifiedAt || "Now"}` : "(≈ 8 min)"}
            </small>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WebLayout() {
  const {
    menu,
    cart,
    activeOrder,
    toast,
    showToast,
    setCheckoutOpen,
    theme,
    toggleTheme,
    addToCart,
    removeFromCart,
    deleteFromCart,
  } = useStore();

  const [category,    setCategory]    = useState("All Menu");
  const [stockFilter, setStockFilter] = useState("all");
  const [search,      setSearch]      = useState("");
  const [activeNav,   setActiveNav]   = useState("home");

  const filteredMenu = useMemo(() => {
    return menu.filter(item => {
      const matchCat = category === "All Menu" || item.category === category;
      const matchQ   = item.name.toLowerCase().includes(search.toLowerCase());
      let matchStock = true;
      if (stockFilter === "available") matchStock = item.stock > 0 && !item.low;
      else if (stockFilter === "low")  matchStock = item.stock > 0 && item.low;
      else if (stockFilter === "specials") matchStock = item.best === true;
      return matchCat && matchQ && matchStock;
    });
  }, [menu, category, stockFilter, search]);

  const totalItems = useMemo(() => Object.values(cart).reduce((s, q) => s + q, 0), [cart]);
  const totalPrice = useMemo(
    () => menu.reduce((s, item) => s + (cart[item.id] || 0) * item.price, 0),
    [menu, cart]
  );

  const whatsappHref = useMemo(() => {
    const itemsText = menu
      .filter(i => cart[i.id])
      .map(i => `${cart[i.id]} x ${i.name}`)
      .join(", ");
    const msg = itemsText
      ? `Hi Valai Ilai! My order: ${itemsText} (Total ₹${totalPrice})`
      : "Hi Valai Ilai! I would like to place an order.";
    return `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  }, [menu, cart, totalPrice]);

  const handleCheckoutClick = () => {
    if (totalItems === 0) {
      showToast("Add a dish first");
      return;
    }
    setCheckoutOpen(true);
  };

  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", "menu", "offers", "status"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) setActiveNav(id);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartItems = menu.filter(i => cart[i.id] > 0);

  const navItems = [
    { id: "home",   label: "Home",         Icon: Icons.Home },
    { id: "menu",   label: "Menu",         Icon: Icons.Menu },
    { id: "offers", label: "Offers",       Icon: Icons.Offers },
    { id: "status", label: "Order Status", Icon: Icons.Status },
  ];

  return (
    <>
      {/* ── Header ── */}
      <header className="web-header">
        <div className="logo">
          <img className="logo-img" src={RESTAURANT_INFO.logo} alt={RESTAURANT_INFO.name} />
          <div>
            VALAI ILAI
            <small>{RESTAURANT_INFO.tagline}</small>
          </div>
        </div>

        <nav className="web-nav">
          {navItems.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeNav === id ? "active" : ""}
              onClick={() => setActiveNav(id)}
            >
              <Icon size={16} />
              <span>{label}</span>
            </a>
          ))}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Icons.Sun size={17} /> : <Icons.Moon size={17} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button
            className="cart-btn"
            aria-label="Cart"
            onClick={() => document.getElementById("cart-section")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Icons.Cart size={22} />
            <b className="cart-badge">{totalItems}</b>
          </button>
        </nav>
      </header>

      {/* Live Ready Notification Banner */}
      <ReadyNotificationBanner />

      {/* ── Main wrap ── */}
      <div className="web-wrap" id="home">
        <main>
          {/* Hero */}
          <section className="hero">
            <div>
              <h1>Order Fresh Food <span>Instantly</span></h1>
              <p>Your favorite meals, made fresh, in real time.<br />Check live stock, order instantly, and enjoy!</p>
            </div>
            <div className="pot" aria-hidden="true">
              <img src={RESTAURANT_INFO.heroImage} alt="Chicken Biryani in copper pot" />
            </div>
          </section>

          {/* Search */}
          <div className="search-bar">
            <input
              id="q"
              placeholder="Search for food (e.g., Biryani, Kottu, Noodles...)"
              aria-label="Search food"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button aria-label="Search">
              <Icons.Search size={18} color="#fff" />
            </button>
          </div>

          {/* Categories */}
          <div className="cats">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={category === cat ? "active" : ""}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Stock Filters */}
          <div className="stock-filters" role="group" aria-label="Stock filter">
            <span className="stock-filter-label">
              <Icons.Filter size={14} /> Filter:
            </span>
            {STOCK_FILTERS.map(f => (
              <button
                key={f.id}
                className={`stock-chip ${f.id} ${stockFilter === f.id ? "active" : ""}`}
                onClick={() => setStockFilter(f.id)}
              >
                {f.id === "available" && <Icons.Check size={13} />}
                {f.id === "low" && <Icons.AlertTriangle size={13} />}
                {f.id === "specials" && <Icons.Star size={13} />}
                {f.label}
              </button>
            ))}
          </div>

          {/* Menu section */}
          <div className="section-head" id="menu">
            <h2 className="heading-with-icon">
              <Icons.Flame size={24} color="var(--o)" /> Live Menu
            </h2>
            <span className="pill">Live Stock • Real-Time Menu</span>
          </div>

          <div className="menu-grid">
            {filteredMenu.length === 0 ? (
              <p className="cart-empty" style={{ gridColumn: "1/-1" }}>No dishes match your filter or search.</p>
            ) : (
              filteredMenu.map(item => (
                <MenuCard key={item.id} item={item} onAdd={addToCart} />
              ))
            )}
          </div>

          {/* Bottom section */}
          <div className="bottom-section">
            <div className="box bottom-card">
              <div className="card-row" style={{ marginBottom: 12 }}>
                <h3 className="heading-with-icon" style={{ marginBottom: 0 }}>
                  <Icons.Stock size={20} color="var(--o)" /> Live Stock Summary
                </h3>
                <span className="live-badge">Real-Time</span>
              </div>
              <LiveStock
                menu={menu}
                onFilterSelect={(f) => {
                  setStockFilter(f);
                  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
            <div className="box bottom-card" id="offers">
              <div className="card-row" style={{ marginBottom: 12 }}>
                <h3 className="heading-with-icon" style={{ marginBottom: 0 }}>
                  <Icons.Lightning size={20} color="var(--o)" /> Instant Ordering
                </h3>
                <small style={{ color: "var(--m)" }}>Fast, Easy, Instant!</small>
              </div>
              <div className="order-btns">
                <a className="order-btn wa-btn" href={whatsappHref} target="_blank" rel="noreferrer">
                  <Icons.WhatsApp size={24} color="#fff" />
                  <span className="order-btn-text">Order via WhatsApp</span>
                </a>
                <a className="order-btn call-btn" href={`tel:${RESTAURANT_INFO.phone}`}>
                  <Icons.Phone size={22} color="#fff" />
                  <span className="order-btn-text">Call to Order</span>
                </a>
              </div>
            </div>
          </div>
        </main>

        {/* ── Sidebar ── */}
        <aside className="web-sidebar">
          {/* Cart */}
          <div className="box cart" id="cart-section">
            <div className="card-row" style={{ marginBottom: 8 }}>
              <h3 className="heading-with-icon" style={{ marginBottom: 0 }}>
                <Icons.Cart size={20} color="var(--o)" /> Smart Cart
              </h3>
              <small style={{ color: "var(--m)" }}>({totalItems} items)</small>
            </div>
            {cartItems.length === 0 ? (
              <p className="cart-empty">Your cart is empty. Tap Order Now on a dish.</p>
            ) : (
              cartItems.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  qty={cart[item.id]}
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                  onDelete={deleteFromCart}
                />
              ))
            )}
            <div className="cart-total">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
            <button
              className="btn-primary btn-with-icon"
              style={{ padding: 14, fontSize: 17 }}
              onClick={handleCheckoutClick}
            >
              Checkout Now <Icons.Arrow size={18} />
            </button>
          </div>

          {/* Order tracker */}
          <OrderTracker order={activeOrder} />
        </aside>
      </div>

      <CheckoutModal
        onOrderPlaced={() => {
          document.getElementById("status")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <Toast msg={toast} />
    </>
  );
}
