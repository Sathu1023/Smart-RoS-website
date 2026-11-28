---
trigger: always_on
---

# Valai Ilai 3D Kitchen — Workspace Rules & Memory

Whenever working in `valai-ilai-react`, automatically follow these project rules and memory:

1. **Always read `PROJECT_RULES.md` and the last 10 entries of `MEMORY.md`** at the project root (`d:\Intern OFF\ROS\valai-ilai-react\`) before making any code changes.
2. **Follow `Edit Boundary (STRICT)` and `Memory Log (MANDATORY)`** in `PROJECT_RULES.md` on every task:
   - Edit ONLY the explicitly named file(s)/lines; ask first if no location was named or if another file needs changes.
   - Never add new files, packages, or folders unless explicitly requested.
   - Append a strict-format log entry to `MEMORY.md` after every change (never edit or delete old entries).
3. **Core Project Non-Negotiables:**
   - Keep **Web (`WebLayout.jsx`)** and **Mobile (`MobileLayout.jsx`)** changes cleanly scoped; never break one while fixing the other.
   - **Never** add Shop Admin buttons or links to the customer UI (`WebLayout.jsx` / `MobileLayout.jsx`); Shop Admin is a separate future mobile app.
   - Use **SVG icons from `src/components/Icons.jsx`** (no cartoon emojis) and real food photos from `public/images/*.jpg`.
   - Keep **`.option-grid`** side-by-side (`1fr 1fr`) on both Web and Mobile.
   - Keep **Payment Step 3** strictly to **Card Payment (Visa/Mastercard/RuPay + Number/Expiry/CVV + OTP)** and **Cash on Delivery (Call Verify)** — no UPI/GPay.
   - Support both **Dark Mode** and **Light Mode (`[data-theme="light"]`)** on every UI change.
   - Use `;` instead of `&&` in Windows PowerShell commands, and run `npm run build` to verify every edit.
