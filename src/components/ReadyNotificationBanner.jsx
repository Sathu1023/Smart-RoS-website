// ============================================================
//  ReadyNotificationBanner.jsx — Alerts customer when order is Ready
// ============================================================
import React from "react";
import { useStore } from "../context/StoreContext";
import * as Icons from "./Icons";
import "../styles/FlowModals.css";

export default function ReadyNotificationBanner({ mobile = false }) {
  const { activeOrder, readyAlert, setReadyAlert } = useStore();

  const orderToShow =
    readyAlert || (activeOrder && activeOrder.status === "ready" ? activeOrder : null);

  if (!orderToShow) return null;

  return (
    <div className={`ready-banner ${mobile ? "ready-banner-mobile" : ""}`} role="alert">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Icons.Bell size={22} color="#4ade80" />
        <div>
          <strong style={{ color: "#4ade80", fontSize: 14 }}>
            Order #{orderToShow.id} is READY!
          </strong>
          <div style={{ fontSize: 12, color: "#dcfce7" }}>
            {orderToShow.orderType === "delivery"
              ? "Your order is packed and out for delivery."
              : "Your Take Away order is hot and ready at the counter."}
          </div>
        </div>
      </div>
      <button
        onClick={() => setReadyAlert(null)}
        style={{ color: "#bbf7d0", padding: "4px 8px", display: "grid", placeItems: "center" }}
        aria-label="Dismiss notification"
      >
        <Icons.X size={16} />
      </button>
    </div>
  );
}
