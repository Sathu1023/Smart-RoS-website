# Valai Ilai 3D Kitchen — Project Rules (`PROJECT_RULES.md`)

> **Audience:** All AI coding assistants (Antigravity, Cursor, Claude Code, Codex, Copilot) and human developers working on this repository.  
> **Mandatory:** Read the last 10 entries of [`MEMORY.md`](./MEMORY.md) before starting any task, and append an entry to [`MEMORY.md`](./MEMORY.md) after every change.

---

## Edit Boundary (STRICT)
- Change ONLY the file(s) and function/lines I explicitly name in the task.
- If I did not name a location, ASK me which file/place first. Do not pick one yourself.
- Never edit any other file, even if it looks related or broken.
- If a change elsewhere is needed to complete the task, STOP and ask for permission.
- Never add new files, packages, or folders unless I say so.

## Memory Log (MANDATORY)
- After EVERY change, append an entry to `MEMORY.md` before replying.
- Never skip logging. Never edit or delete old entries, only append.
- Before starting any task, read the last 10 entries of `MEMORY.md` for context.
- If you changed something and did not log it, the task is NOT complete.
- Entry format (strict):

```markdown
### [YYYY-MM-DD HH:MM] Short title
- **Task:** what I asked
- **Files changed:** path/file.ext (lines or function name)
- **What changed:** 1-2 lines
- **Why:** reason
- **Verified:** how it was checked (test/build/manual) or "not verified"
- **Pending / Notes:** anything I must decide, else "none"
```

---

## 1. Architecture & Code Separation
1. **Two Distinct Customer Views (`<= 640px` Mobile vs Desktop/Tablet):**
   - Desktop/Tablet UI lives in `src/components/WebLayout.jsx` + `src/styles/WebLayout.css`.
   - Mobile UI lives in `src/components/MobileLayout.jsx` + `src/styles/MobileLayout.css`.
   - Switching happens via `MOBILE_BREAKPOINT = 640` in `src/App.jsx`.
   - **Never** break Desktop layout while fixing Mobile layout, and vice versa.
2. **Single Source of Truth (`StoreContext`):**
   - All shared state (`menu`, `cart`, `orders`, `activeOrder`, `theme`, `checkoutOpen`, `readyAlert`, `toast`) MUST come from `useStore()` in `src/context/StoreContext.jsx`.
   - Cross-tab synchronization uses `localStorage` + `storage` events (`valai_ilai_*_v1` keys).
3. **Customer App vs Shop Admin Separation (STRICT):**
   - **NEVER** add Shop Admin buttons, links, or entry points into `WebLayout.jsx` or `MobileLayout.jsx`.
   - Shop Admin is planned as a **separate mobile app**. (`AdminDashboard.jsx` remains in the repo only for future extraction/testing via `viewMode`.)

---

## 2. UI, Design & Icon Rules
1. **No Cartoon Emojis in UI Controls:**
   - **Always** use the crisp SVG icon components from `src/components/Icons.jsx` for buttons, navbars, badges, status trackers, and modals.
   - Do **not** use emoji placeholders (`🍔`, `🛒`, `📞`, `💬`, `🔍`, etc.) for food photos or UI icons.
2. **Real Food Photography:**
   - All dishes and thumbs MUST render real images from `public/images/*.jpg` via `<img src={item.image} alt={item.name} />`.
3. **WhatsApp & Call Actions (Web vs Mobile):**
   - **Web (`WebLayout.jsx`):** Render side-by-side rectangular buttons (`Order via WhatsApp` and `Call to Order`) with white SVG icons inline on the left.
   - **Mobile (`MobileLayout.jsx`):** Render centered circular icon actions (`52px` green WhatsApp circle & orange Call circle) with short labels below.
   - **Direct Redirects:** WhatsApp MUST use `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=...` and Call MUST use `tel:${RESTAURANT_INFO.phone}` from `src/data/menuData.js`.
4. **Checkout Option Grid on Mobile:**
   - `.option-grid` (Take Away vs Home Delivery, Card Payment vs Cash on Delivery) MUST stay **side-by-side (`1fr 1fr`)** on both Desktop and Mobile (`max-width: 720px`).
5. **Dark Mode & Light Mode:**
   - Default theme is `"dark"` (`#0b0807` espresso background, `#ff8a1f` primary orange).
   - Both `WebLayout.jsx` and `MobileLayout.jsx` headers MUST include the theme toggle switch (`theme` / `toggleTheme`) synced to `document.documentElement[data-theme]`.
   - Every new component or style MUST support both Dark Mode and `[data-theme="light"]`.

---

## 3. Order & Payment Flow Rules
1. **3-Step Checkout (`src/components/CheckoutModal.jsx`):**
   - **Step 1:** Order Type — `Take Away` (`₹0` fee) or `Home Delivery` (`+₹30` fee).
   - **Step 2:** Customer Details — Full Name, 10-digit Phone Number, and Delivery Address (for delivery) or Pickup Note (for takeaway).
   - **Step 3:** Payment — **ONLY two methods are allowed**:
     1. **Card Payment** (`Visa`, `Mastercard`, `RuPay` selector -> Card Number, Expiry `MM/YY`, CVV, Cardholder Name -> **OTP Verification** step -> Place Order).
     2. **Cash on Delivery** (Call Verification notice using customer's phone -> Place Cash Order).
   - **Do NOT** re-add UPI / GPay / PhonePe / Credit-app options unless explicitly requested.

---

## 4. Build & Verification Rules
1. **Windows PowerShell Environment:**
   - Use `;` (not `&&`) when chaining commands in PowerShell.
2. **Mandatory Build Check:**
   - After any code or CSS edit, run `npm run build` inside `valai-ilai-react/` and verify exit code `0` with zero errors before finishing.
3. **Documentation Integrity:**
   - Follow the `## Memory Log (MANDATORY)` rule above and append an entry to `MEMORY.md` after every change (never edit or delete old entries).
