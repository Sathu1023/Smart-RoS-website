// ============================================================
//  App.jsx — Root: StoreProvider + Web / Mobile / Shop Admin
// ============================================================
import React, { useState, useEffect } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import WebLayout      from "./components/WebLayout";
import MobileLayout   from "./components/MobileLayout";
import AdminDashboard from "./components/AdminDashboard";
import "./styles/global.css";

const MOBILE_BREAKPOINT = 640;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= MOBILE_BREAKPOINT);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

function AppContent() {
  const isMobile = useIsMobile();
  const { viewMode } = useStore();

  if (viewMode === "admin") {
    return <AdminDashboard />;
  }
  return isMobile ? <MobileLayout /> : <WebLayout />;
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
