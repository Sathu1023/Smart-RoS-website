// ============================================================
//  AdminDashboard.jsx — Shop Admin Page
//  Handles Take Away & Delivery orders:
//  Call Verify (for Cash on Order) -> Accept / Reject -> In Progress -> Ready
// ============================================================
import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { RESTAURANT_INFO } from "../data/menuData";
import "../styles/FlowModals.css";

export default function AdminDashboard() {
  const {
    menu,
    orders,
    verifyOrderCall,
    updateOrderStatus,
    restockItem,
    setViewMode,
    setActiveOrderId,
  } = useStore();

  const [filter, setFilter] = useState("all");

  const pendingCount   = orders.filter((o) => o.status === "pending").length;
  const preparingCount = orders.filter((o) => o.status === "preparing").length;
  const readyCount     = orders.filter((o) => o.status === "ready").length;
  const revenue        = orders
    .filter((o) => o.status !== "rejected")
    .reduce((sum, o) => sum + o.total, 0);

  const visibleOrders = orders.filter((o) => (filter === "all" ? true : o.status === filter));

  return (
    <div>
      {/* Top Bar */}
      <header className="web-header" style={{ position: "sticky", top: 0, zIndex: 30 }}>
        <div className="logo">
          <img className="logo-img" src={RESTAURANT_INFO.logo} alt={RESTAURANT_INFO.name} />
          <div>
            VALAI ILAI
            <small>SHOP ADMIN PANEL</small>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
          <span className="live-badge">● Live Kitchen</span>
          <button className="admin-switch-btn" onClick={() => setViewMode("customer")}>
            ← Back to Customer View
          </button>
        </div>
      </header>

      <div className="admin-wrap">
        {/* KPIs */}
        <div className="admin-kpis">
          <div className="admin-kpi">
            <small>Pending Orders</small>
            <b style={{ color: "#f5b82e" }}>{pendingCount}</b>
          </div>
          <div className="admin-kpi">
            <small>Preparing (In Progress)</small>
            <b>{preparingCount}</b>
          </div>
          <div className="admin-kpi">
            <small>Ready & Notified</small>
            <b style={{ color: "#4ade80" }}>{readyCount}</b>
          </div>
          <div className="admin-kpi">
            <small>Active Revenue</small>
            <b>₹{revenue}</b>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="admin-filters">
          {[
            ["all", `All (${orders.length})`],
            ["pending", `⏳ Pending (${pendingCount})`],
            ["preparing", `👨‍🍳 Preparing (${preparingCount})`],
            ["ready", `📦 Ready (${readyCount})`],
            ["rejected", "❌ Rejected"],
          ].map(([key, label]) => (
            <button
              key={key}
              className={`admin-filter-btn ${filter === key ? "active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Orders Grid */}
        <div className="admin-orders-grid">
          {visibleOrders.length === 0 ? (
            <div className="box" style={{ gridColumn: "1 / -1", textAlign: "center", padding: 30 }}>
              No orders in this category.
            </div>
          ) : (
            visibleOrders.map((order) => {
              const isCodUnverified = order.paymentMethod === "cod" && !order.callVerified;

              return (
                <div key={order.id} className={`admin-order-card status-${order.status}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <b style={{ fontSize: 17 }}>Order #{order.id}</b>
                    <small style={{ color: "var(--m)" }}>{order.createdAt}</small>
                  </div>

                  {/* Type + Payment + Status badges */}
                  <div className="badge-row">
                    <span className={`mini-badge ${order.orderType}`}>
                      {order.orderType === "delivery" ? "🛵 Delivery" : "🥡 Take Away"}
                    </span>
                    <span className={`mini-badge ${order.paymentMethod === "online" ? "paid" : "cod"}`}>
                      {order.paymentMethod === "online" ? "✅ Online Paid" : "💵 Cash on Order"}
                    </span>
                    <span className="mini-badge">
                      {order.status === "pending" && "⏳ Pending"}
                      {order.status === "preparing" && "👨‍🍳 In Progress"}
                      {order.status === "ready" && "📦 Ready"}
                      {order.status === "rejected" && "❌ Rejected"}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="admin-customer-box">
                    <div>
                      <strong>👤 {order.customer.name}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>📞 {order.customer.phone}</span>
                      <a
                        href={`tel:${order.customer.phone}`}
                        style={{ color: "var(--o)", fontSize: 12, fontWeight: 600 }}
                      >
                        Call Now ↗
                      </a>
                    </div>
                    {order.orderType === "delivery" && order.customer.address && (
                      <div style={{ color: "var(--m)", marginTop: 4 }}>
                        📍 {order.customer.address}
                      </div>
                    )}
                    {order.orderType === "takeaway" && order.customer.pickupNote && (
                      <div style={{ color: "var(--m)", marginTop: 4 }}>
                        🕒 Pickup: {order.customer.pickupNote}
                      </div>
                    )}
                    <div style={{ marginTop: 4, fontSize: 12, color: order.callVerified ? "#4ade80" : "#fde68a" }}>
                      {order.paymentStatus}
                    </div>
                  </div>

                  {/* Items */}
                  <div className="admin-items-list">
                    {order.items.map((it) => (
                      <div key={it.id} style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>
                          {it.qty} × {it.name}
                        </span>
                        <span>₹{it.price * it.qty}</span>
                      </div>
                    ))}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontWeight: 700,
                        color: "var(--o)",
                        marginTop: 4,
                        paddingTop: 4,
                        borderTop: "1px dashed var(--line)",
                      }}
                    >
                      <span>Total</span>
                      <span>₹{order.total}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="admin-actions">
                    {order.status === "pending" && (
                      <>
                        {isCodUnverified && (
                          <button
                            className="btn-verify"
                            onClick={() => verifyOrderCall(order.id)}
                          >
                            📞 Call & Verify Number ({order.customer.phone})
                          </button>
                        )}
                        <button
                          className="btn-accept"
                          disabled={isCodUnverified}
                          title={isCodUnverified ? "Verify customer phone call first" : "Accept order"}
                          onClick={() => {
                            setActiveOrderId(order.id);
                            updateOrderStatus(order.id, "preparing");
                          }}
                        >
                          {isCodUnverified ? "🔒 Verify Call First" : "✅ Accept Order"}
                        </button>
                        <button
                          className="btn-reject"
                          onClick={() => {
                            setActiveOrderId(order.id);
                            updateOrderStatus(order.id, "rejected");
                          }}
                        >
                          ❌ Reject
                        </button>
                      </>
                    )}

                    {order.status === "preparing" && (
                      <button
                        className="btn-ready"
                        onClick={() => {
                          setActiveOrderId(order.id);
                          updateOrderStatus(order.id, "ready");
                        }}
                      >
                        📦 Mark Ready & Notify Customer 🔔
                      </button>
                    )}

                    {order.status === "ready" && (
                      <div
                        style={{
                          gridColumn: "1 / -1",
                          textAlign: "center",
                          color: "#4ade80",
                          fontSize: 13,
                          fontWeight: 600,
                          padding: "8px 0",
                        }}
                      >
                        ✅ Customer Notified at {order.readyNotifiedAt || "now"}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Live Kitchen Stock Control */}
        <div className="box" style={{ marginTop: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h3>📊 Live Kitchen Stock Control</h3>
            <span className="live-badge">Syncs with Menu</span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 10,
            }}
          >
            {menu.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#0e0907",
                  border: "1px solid var(--line)",
                  borderRadius: 12,
                  padding: "8px 12px",
                }}
              >
                <div style={{ fontSize: 13 }}>
                  <b>{item.name}</b>
                  <div style={{ color: item.stock === 0 ? "#f87171" : "#4ade80", fontSize: 12 }}>
                    {item.stock === 0 ? "Sold out" : `${item.stock} left`}
                  </div>
                </div>
                <div className="qty-ctrl" style={{ marginTop: 0 }}>
                  <button onClick={() => restockItem(item.id, -1)}>−</button>
                  <button onClick={() => restockItem(item.id, 1)}>+</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
