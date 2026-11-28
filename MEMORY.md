# Valai Ilai 3D Kitchen — Project Memory (`PROJECT_MEMORY.md`)

> **Last Updated:** 2026-11-27  
> **Project Root:** `d:\Intern OFF\ROS\valai-ilai-react`  
> **Stack:** React `^18.2.0`, `react-dom` `^18.2.0`, `react-scripts` `5.0.1` (Create React App, vanilla CSS with CSS custom properties)

---

## 1. Project Purpose
Customer-facing restaurant ordering web & mobile-responsive promo/template application for **Valai Ilai 3D Kitchen**, featuring real-time stock visibility, dual Desktop/Mobile layouts, Dark/Light themes, and a full 3-step checkout flow.

---

## 2. Current File Structure
- `public/images/` — Extracted real food & branding JPEGs:
  - `logo.jpg`, `hero-pot.jpg`, `biryani.jpg`, `kottu.jpg`, `noodles.jpg`, `grilled.jpg`, `cake.jpg`
- `src/index.js` — React 18 root entry
- `src/App.jsx` — Wraps app in `StoreProvider`; switches between `MobileLayout` (`<= 640px`), `WebLayout` (`> 640px`), and `AdminDashboard` (`viewMode === "admin"`)
- `src/data/menuData.js` — `MENU` (5 items with `stock`, `low`, `best`, `category`, `image`), `CATEGORIES`, `INITIAL_CART` (`{ 1: 1, 3: 1 }`), `RESTAURANT_INFO` (phone `+94000000000`, whatsapp `94000000000`)
- `src/context/StoreContext.jsx` — Shared state (`menu`, `cart`, `orders`, `activeOrder`, `theme`, `checkoutOpen`, `readyAlert`, `toast`) with `localStorage` persistence + cross-tab `storage` sync
- `src/components/Icons.jsx` — Custom SVG icon library (`Home`, `Menu`, `Cart`, `Status`, `Account`, `WhatsApp` with transparent cutout mask, `Phone`, `Search`, `Check`, `X`, `Star`, `TakeAway`, `Delivery`, `Online`, `Cash`, `Bell`, `Stock`, `Filter`, `Info`, `Flame`, `Trash`, `Plus`, `Minus`, `Package`, `AlertTriangle`, `CheckCircle`, `Offers`, `Lightning`, `Arrow`, `Sun`, `Moon`)
- `src/components/WebLayout.jsx` — Desktop/tablet customer UI
- `src/components/MobileLayout.jsx` — Mobile customer UI with bottom navigation (`Home`, `Menu`, `Cart`, `Status`, `Account`) and slide-up `CartSheet`
- `src/components/CheckoutModal.jsx` — 3-step checkout modal (Order Type -> Details -> Card+OTP / COD)
- `src/components/ReadyNotificationBanner.jsx` — Live green alert banner when active order status becomes `"ready"`
- `src/components/AdminDashboard.jsx` — Existing prototype admin view (not exposed in customer UI; kept for future separate admin app)
- `src/styles/global.css` — CSS variables, Dark & `[data-theme="light"]` tokens, shared tags/badges/buttons/toast
- `src/styles/WebLayout.css` — Desktop layout + light mode overrides
- `src/styles/MobileLayout.css` — Mobile layout + bottom nav + light mode overrides
- `src/styles/FlowModals.css` — Checkout modal, card/OTP inputs, ready banner, and light mode overrides

---

## 3. Completed Work (Done So Far)
1. **HTML-to-React Conversion:** Converted original single-file HTML/MD design into modular React components with real food photography extracted to `public/images/`.
2. **Real-Time Menu, Search & Stock Filters:**
   - Category filter tabs (`All Menu`, `Biryani`, `Kottu`, `Noodles`, `Grilled`, `Dessert`).
   - Stock filter chips (`All`, `Available`, `Low Stock`, `Today's Specials`).
   - Live Stock Summary (`Available Now`, `Running Low`, `Sold Out`) with clickable quick-filters on desktop.
3. **Smart Cart & Live Order Tracker:**
   - Add/remove/delete cart items with stock-cap enforcement and automatic stock deduction on order placement.
   - Live 3-stage Order Tracker (`Order Received` -> `Preparing` -> `Ready`) + `ReadyNotificationBanner`.
4. **3-Step Checkout & Payment Flow:**
   - **Step 1:** `Take Away` vs `Home Delivery` (`+₹30`), rendered side-by-side (`1fr 1fr`) on both Web and Mobile.
   - **Step 2:** Name, Phone, Address / Pickup Note with validation.
   - **Step 3:** **Card Payment** (`Visa`, `Mastercard`, `RuPay` + formatted Card Number, `MM/YY` Expiry, CVV, Cardholder Name + **6-digit OTP verification** step with demo hint `123456` & Resend OTP) OR **Cash on Delivery** (Call Verification notice). UPI/GPay removed.
5. **Professional SVG Icons & Direct Redirects:**
   - Replaced all cartoon emojis with crisp SVG icons (`Icons.jsx`).
   - Web has side-by-side `Order via WhatsApp` & `Call to Order` buttons; Mobile has centered circular `WhatsApp` & `Call` icon actions.
   - WhatsApp redirects directly to `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=...` with cart summary.
6. **Customer/Admin Separation:**
   - Removed all Shop Admin buttons from `WebLayout.jsx` and `MobileLayout.jsx`.
7. **Dark Mode & Light Mode:**
   - Added theme toggle switch (`Sun`/`Moon`) in both Web and Mobile headers, persisted in `localStorage` (`valai_ilai_theme_v1`).
8. **Latest Verified Build:**
   - `npm run build` passed with exit code `0` (`58.26 kB` JS, `5.82 kB` CSS gzipped).

---

## 4. Planned / Future Work (To Do Next)
- [ ] **Separate Shop Admin Mobile App:** Build a dedicated standalone mobile-first Shop Admin app (order accept/reject, COD call verify workflow, kitchen in-progress/ready status updates, live stock restocking) connected to shared backend/API.
- [ ] **Real Restaurant Contact Config:** Replace placeholder `phone` (`+94000000000`) and `whatsapp` (`94000000000`) in `src/data/menuData.js` with live business numbers.
- [ ] **Backend & Live Payment/OTP Integration:** Connect `StoreContext` orders, stock, and card OTP verification to a real backend database (e.g., Firebase / REST API / WebSocket) and live payment gateway instead of `localStorage` demo state.
- [ ] **PWA / Deployment Setup:** Configure manifest, icons, and hosting deployment for customer web + mobile views.

---

## 5. Key Decisions Log
- **Why no UPI/GPay?** User explicitly requested only **Card Payment (Visa/Mastercard/RuPay + Expiry/CVV + OTP)** and **Cash on Delivery (with Call Verification)**.
- **Why no Admin button in Customer UI?** Admin will be delivered as a **separate mobile app**, so customer UI must stay clean.
- **Why different WhatsApp/Call styles on Web vs Mobile?** User requested wide buttons on Web (`Order via WhatsApp` / `Call to Order`) and compact circular icons only on Mobile view.

(End of file - total 71 lines)

### [2026-11-28 05:55] Created design folder structure and UI screens
- **Task:** Create SuperAdminDashboard, SuperAdminWebsite, RestaurantAdminMobile, RestaurantAdminWeb files and directories as per user request.
- **Files changed:** D:/Intern OFF/ROS/design/super admin/website/SuperAdminDashboard.jsx; D:/Intern OFF/ROS/design/super admin/website/SuperAdminWebsite.jsx; D:/Intern OFF/ROS/design/restaurant admin mobile view/mobile/RestaurantAdminMobile.jsx; D:/Intern OFF/ROS/design/restaurant admin mobile view/web/RestaurantAdminWeb.jsx
- **What changed:** Added four React component files with basic scaffold code and created corresponding directories.
- **Why:** To provide UI design scaffolding for Super Admin and Restaurant Admin mobile/web views.
- **Verified:** Files written successfully (no errors).
- **Pending / Notes:** none