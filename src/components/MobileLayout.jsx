// ============================================================
//  MobileLayout.jsx  — Mobile App View
// ============================================================
import React, { useState, useMemo } from "react";
import { CATEGORIES, RESTAURANT_INFO } from "../data/menuData";
import { useStore } from "../context/StoreContext";
import CheckoutModal from "./CheckoutModal";
import ReadyNotificationBanner from "./ReadyNotificationBanner";
import * as Icons from "./Icons";
import "../styles/MobileLayout.css";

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
        <Icons.X size={10} /> Sold out
      </span>
    );
  }
  if (item.low) {
    return (
      <span className="tag low">
        <Icons.AlertTriangle size={10} /> Low ({item.stock})
      </span>
    );
  }
  return (
    <span className={`tag ${item.stock <= 4 ? "out" : "ok"}`}>
      <Icons.Check size={10} /> {item.stock} left
    </span>
  );
}

function Toast({ msg }) {
  return <div className={`toast ${msg ? "show" : ""}`}>{msg}</div>;
}

function CartSheet({ menu, cart, onClose, onAdd, onRemove, onDelete, totalItems, totalPrice, onCheckout }) {
  const cartItems = menu.filter(i => cart[i.id] > 0);
  return (
    <div className="mobile-cart-panel" onClick={onClose}>
      <div className="mobile-cart-sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 className="heading-with-icon" style={{ fontSize: 18, marginBottom: 0 }}>
            <Icons.Cart size={18} color="var(--o)" /> Smart Cart ({totalItems} items)
          </h3>
          <button onClick={onClose} aria-label="Close" style={{ padding: 4 }}>
            <Icons.X size={20} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="cart-empty" style={{ textAlign: "center", padding: "20px 0" }}>
            Your cart is empty. Tap Order Now on a dish.
          </p>
        ) : (
          cartItems.map(item => (
            <div className="mobile-cart-item" key={item.id}>
              <div className="mobile-cart-thumb">
                <img src={item.image} alt={item.name} />
              </div>
              <div>
                <b style={{ fontSize: 13 }}>{item.name}</b>
                <div className="price" style={{ fontSize: 16 }}>₹{item.price}</div>
                <div className="qty-ctrl">
                  <button onClick={() => onRemove(item.id)} aria-label="Less">
                    <Icons.Minus size={12} />
                  </button>
                  <span style={{ fontWeight: 700 }}>{cart[item.id]}</span>
                  <button onClick={() => onAdd(item)} aria-label="More">
                    <Icons.Plus size={12} />
                  </button>
                </div>
              </div>
              <button className="del-btn" onClick={() => onDelete(item.id)} aria-label="Remove">
                <Icons.Trash size={17} color="#f87171" />
              </button>
            </div>
          ))
        )}

        <div className="cart-total" style={{ marginTop: 14 }}>
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>
        <button className="btn-primary btn-with-icon" style={{ padding: 14, fontSize: 16 }} onClick={onCheckout}>
          Checkout Now <Icons.Arrow size={17} />
        </button>
      </div>
    </div>
  );
}

function MobileMenuCard({ item, onAdd }) {
  const out = item.stock === 0;
  return (
    <div className="mobile-card">
      {item.best && (
        <span className="mobile-best-badge">
          <Icons.Star size={10} color="#f5b82e" /> Bestseller
        </span>
      )}
      <div className="mobile-card-img" aria-hidden="true">
        <img src={item.image} alt={item.name} />
      </div>
      <h3>{item.name}</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 4 }}>
        <span className="price">₹{item.price}</span>
        {stockTag(item)}
      </div>
      <button
        className="btn-primary btn-with-icon"
        disabled={out}
        onClick={() => !out && onAdd(item)}
      >
        {out ? (
          "Sold Out"
        ) : (
          <>
            <Icons.Cart size={14} /> Order Now
          </>
        )}
      </button>
    </div>
  );
}

export default function MobileLayout() {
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

  const [activeTab,   setActiveTab]   = useState("home");
  const [category,    setCategory]    = useState("All Menu");
  const [stockFilter, setStockFilter] = useState("all");
  const [search,      setSearch]      = useState("");
  const [cartOpen,    setCartOpen]    = useState(false);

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
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const available = menu.filter(i => i.stock > 0 && !i.low).length;
  const lowStock  = menu.filter(i => i.stock > 0 && i.low).length;
  const outStock  = menu.filter(i => i.stock === 0).length;

  const isRejected  = activeOrder?.status === "rejected";
  const isPreparing = activeOrder?.status === "preparing" || activeOrder?.status === "ready";
  const isReady     = activeOrder?.status === "ready";

  const renderStockFilters = () => (
    <div className="mobile-stock-filters" role="group" aria-label="Stock filter">
      {STOCK_FILTERS.map(f => (
        <button
          key={f.id}
          className={`stock-chip ${f.id} ${stockFilter === f.id ? "active" : ""}`}
          onClick={() => setStockFilter(f.id)}
        >
          {f.id === "available" && <Icons.Check size={12} />}
          {f.id === "low" && <Icons.AlertTriangle size={12} />}
          {f.id === "specials" && <Icons.Star size={12} />}
          {f.label}
        </button>
      ))}
    </div>
  );

  const renderOrderButtons = (extraStyle) => (
    <div className="mobile-order-icons" style={extraStyle}>
      <a
        className="order-icon-link wa"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Order via WhatsApp"
        title="Order via WhatsApp"
      >
        <span className="order-icon-circle wa-btn">
          <Icons.WhatsApp size={24} color="#fff" />
        </span>
        <small>WhatsApp</small>
      </a>
      <a
        className="order-icon-link call"
        href={`tel:${RESTAURANT_INFO.phone}`}
        aria-label="Call to Order"
        title="Call to Order"
      >
        <span className="order-icon-circle call-btn">
          <Icons.Phone size={22} color="#fff" />
        </span>
        <small>Call</small>
      </a>
    </div>
  );

  const bottomTabs = [
    { tab: "home",    label: "Home",    Icon: Icons.Home },
    { tab: "menu",    label: "Menu",    Icon: Icons.Menu },
    { tab: "cart",    label: "Cart",    Icon: Icons.Cart },
    { tab: "status",  label: "Status",  Icon: Icons.Status },
    { tab: "account", label: "Account", Icon: Icons.Account },
  ];

  return (
    <div className="mobile-app">
      {/* Header */}
      <header className="mobile-header">
        <div className="mobile-logo">
          <img src={RESTAURANT_INFO.logo} alt={RESTAURANT_INFO.name} />
          <div>
            VALAI ILAI<small>{RESTAURANT_INFO.tagline}</small>
          </div>
        </div>
        <button
          className="theme-toggle-btn mobile-theme-btn"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === "dark" ? <Icons.Sun size={16} /> : <Icons.Moon size={16} />}
        </button>
        <button
          className="mobile-cart-btn"
          onClick={() => setCartOpen(true)}
          aria-label="Open cart"
        >
          <Icons.Cart size={22} />
          <b className="mobile-cart-badge">{totalItems}</b>
        </button>
      </header>

      {/* Ready Notification Banner */}
      <ReadyNotificationBanner mobile />

      {/* ── HOME tab ── */}
      {activeTab === "home" && (
        <>
          <div className="mobile-hero">
            <div className="mobile-pot" aria-hidden="true">
              <img src={RESTAURANT_INFO.heroImage} alt="Chicken Biryani in copper pot" />
            </div>
            <h1>Order Fresh Food <span>Instantly</span></h1>
            <p>Your favorite meals, made fresh, in real time.<br />Check live stock, order instantly, and enjoy!</p>
          </div>

          <div className="mobile-search">
            <input
              placeholder="Search for food (e.g., Biryani, Kottu...)"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button aria-label="Search">
              <Icons.Search size={17} color="#fff" />
            </button>
          </div>

          <div className="mobile-cats">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={category === cat ? "active" : ""}
                onClick={() => setCategory(cat)}
              >{cat}</button>
            ))}
          </div>

          {renderStockFilters()}

          <div className="mobile-section-head">
            <h2 className="heading-with-icon">
              <Icons.Flame size={20} color="var(--o)" /> Live Menu
            </h2>
            <span className="pill">Live Stock • Real-Time</span>
          </div>

          <div className="mobile-grid">
            {filteredMenu.length === 0
              ? <p className="cart-empty" style={{ gridColumn: "1/-1", textAlign: "center" }}>No dishes match your filter or search.</p>
              : filteredMenu.map(item => (
                  <MobileMenuCard key={item.id} item={item} onAdd={addToCart} />
                ))
            }
          </div>

          <div className="mobile-section-head" style={{ marginTop: 10 }}>
            <h2 className="heading-with-icon">
              <Icons.Stock size={19} color="var(--o)" /> Live Stock Summary
            </h2>
            <span className="live-badge">Real-Time</span>
          </div>
          <div className="mobile-stats">
            <div className="stat-card s1">Available Now<b>{available} Items</b></div>
            <div className="stat-card s2">Running Low<b>{lowStock} Item{lowStock === 1 ? "" : "s"}</b></div>
            <div className="stat-card s3">Sold Out<b>{outStock} Item{outStock === 1 ? "" : "s"}</b></div>
          </div>

          {renderOrderButtons()}
        </>
      )}

      {/* ── MENU tab ── */}
      {activeTab === "menu" && (
        <>
          <div className="mobile-search">
            <input
              placeholder="Search for food (e.g., Biryani, Kottu...)"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button aria-label="Search">
              <Icons.Search size={17} color="#fff" />
            </button>
          </div>
          <div className="mobile-cats">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={category === cat ? "active" : ""}
                onClick={() => setCategory(cat)}
              >{cat}</button>
            ))}
          </div>
          {renderStockFilters()}
          <div className="mobile-section-head">
            <h2 className="heading-with-icon">
              <Icons.Flame size={20} color="var(--o)" /> Live Menu
            </h2>
            <span className="pill">Live Stock • Real-Time</span>
          </div>
          <div className="mobile-grid">
            {filteredMenu.length === 0
              ? <p className="cart-empty" style={{ gridColumn: "1/-1", textAlign: "center" }}>No dishes match your filter or search.</p>
              : filteredMenu.map(item => (
                  <MobileMenuCard key={item.id} item={item} onAdd={addToCart} />
                ))
            }
          </div>
          <div style={{ height: 16 }} />
        </>
      )}

      {/* ── CART tab ── */}
      {activeTab === "cart" && (
        <div style={{ padding: 16 }}>
          <h2 className="heading-with-icon" style={{ fontSize: 20, fontStyle: "italic", marginBottom: 12 }}>
            <Icons.Cart size={20} color="var(--o)" /> Smart Cart ({totalItems} items)
          </h2>
          {menu.filter(i => cart[i.id] > 0).length === 0 ? (
            <p className="cart-empty" style={{ textAlign: "center", padding: "40px 0" }}>
              Your cart is empty. Tap Order Now on a dish.
            </p>
          ) : (
            menu.filter(i => cart[i.id] > 0).map(item => (
              <div className="mobile-cart-item" key={item.id}>
                <div className="mobile-cart-thumb">
                  <img src={item.image} alt={item.name} />
                </div>
                <div>
                  <b style={{ fontSize: 13 }}>{item.name}</b>
                  <div className="price" style={{ fontSize: 16 }}>₹{item.price}</div>
                  <div className="qty-ctrl">
                    <button onClick={() => removeFromCart(item.id)} aria-label="Less">
                      <Icons.Minus size={12} />
                    </button>
                    <span style={{ fontWeight: 700 }}>{cart[item.id]}</span>
                    <button onClick={() => addToCart(item)} aria-label="More">
                      <Icons.Plus size={12} />
                    </button>
                  </div>
                </div>
                <button className="del-btn" onClick={() => deleteFromCart(item.id)} aria-label="Remove">
                  <Icons.Trash size={17} color="#f87171" />
                </button>
              </div>
            ))
          )}
          <div className="cart-total"><span>Total</span><span>₹{totalPrice}</span></div>
          <button className="btn-primary btn-with-icon" style={{ padding: 14, fontSize: 16 }} onClick={handleCheckoutClick}>
            Checkout Now <Icons.Arrow size={17} />
          </button>
        </div>
      )}

      {/* ── STATUS tab ── */}
      {activeTab === "status" && (
        <div style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h2 className="heading-with-icon" style={{ fontSize: 20, fontStyle: "italic" }}>
              <Icons.Package size={20} color="var(--o)" /> Order Status
            </h2>
            <span className="live-badge">{isRejected ? "Rejected" : isReady ? "Ready" : "Live"}</span>
          </div>
          {activeOrder ? (
            <div className="box" style={{ marginBottom: 12 }}>
              <small className="inline-meta" style={{ color: "var(--m)" }}>
                Order #{activeOrder.id} ·{" "}
                {activeOrder.orderType === "delivery" ? (
                  <><Icons.Delivery size={13} /> Delivery</>
                ) : (
                  <><Icons.TakeAway size={13} /> Take Away</>
                )}
              </small>
              <div style={{ fontSize: 12, color: "var(--m)", marginTop: 4 }}>{activeOrder.paymentStatus}</div>
              {isRejected ? (
                <div style={{ color: "#f87171", fontSize: 13, padding: "12px 0" }}>
                  Order was rejected by kitchen. Please call us.
                </div>
              ) : (
                <div className="mobile-track">
                  <div>
                    <div className="mobile-track-dot done">
                      <Icons.Check size={15} color="#4ade80" />
                    </div>
                    Order<br />Received<br /><small style={{ color: "var(--m)" }}>{activeOrder.createdAt}</small>
                  </div>
                  <div>
                    <div className={`mobile-track-dot ${isReady ? "done" : isPreparing ? "active" : ""}`}>
                      {isReady ? <Icons.Check size={15} color="#4ade80" /> : <Icons.Flame size={15} color={isPreparing ? "var(--o)" : "#889"} />}
                    </div>
                    Preparing<br />
                    <small style={{ color: "var(--m)" }}>
                      {activeOrder.status === "pending" ? "Waiting" : isReady ? "Done" : "In Progress"}
                    </small>
                  </div>
                  <div>
                    <div className={`mobile-track-dot ${isReady ? "done" : ""}`}>
                      <Icons.Package size={15} color={isReady ? "#4ade80" : "#889"} />
                    </div>
                    Ready<br />
                    <small style={{ color: "var(--m)" }}>
                      {isReady ? `${activeOrder.readyNotifiedAt || "Now"}` : "(≈ 8 min)"}
                    </small>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="cart-empty">No active orders yet.</p>
          )}
          {renderOrderButtons({ padding: 0 })}
        </div>
      )}

      {/* ── ACCOUNT tab ── */}
      {activeTab === "account" && (
        <div style={{ padding: 16 }}>
          <h2 className="heading-with-icon" style={{ fontSize: 20, fontStyle: "italic", marginBottom: 16 }}>
            <Icons.Account size={20} color="var(--o)" /> My Account
          </h2>
          <div className="box" style={{ marginBottom: 12 }}>
            <h3 className="heading-with-icon" style={{ marginBottom: 8, fontSize: 16 }}>
              <Icons.Info size={17} color="var(--o)" /> Restaurant Info
            </h3>
            <p style={{ color: "var(--m)", fontSize: 14, lineHeight: 1.7 }}>
              {RESTAURANT_INFO.name} — {RESTAURANT_INFO.tagline}<br />
              {RESTAURANT_INFO.address}<br />
              <span className="inline-meta" style={{ marginTop: 4 }}>
                <Icons.Status size={14} /> {RESTAURANT_INFO.openHours}
              </span>
            </p>
          </div>
          {renderOrderButtons({ padding: 0 })}
        </div>
      )}

      {/* ── Bottom Nav ── */}
      <nav className="mobile-tabs" aria-label="Mobile">
        {bottomTabs.map(({ tab, label, Icon }) => (
          <a
            key={tab}
            href="#!"
            className={activeTab === tab ? "active" : ""}
            onClick={e => { e.preventDefault(); setActiveTab(tab); }}
          >
            <b>
              <Icon size={20} />
              {tab === "cart" && totalItems > 0 && (
                <span className="tab-dot">{totalItems}</span>
              )}
            </b>
            <span>{label}</span>
          </a>
        ))}
      </nav>

      {cartOpen && (
        <CartSheet
          menu={menu}
          cart={cart}
          onClose={() => setCartOpen(false)}
          onAdd={addToCart}
          onRemove={removeFromCart}
          onDelete={deleteFromCart}
          totalItems={totalItems}
          totalPrice={totalPrice}
          onCheckout={handleCheckoutClick}
        />
      )}

      <CheckoutModal onOrderPlaced={() => setActiveTab("status")} />
      <Toast msg={toast} />
    </div>
  );
}
