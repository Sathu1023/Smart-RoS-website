# Valai Ilai 3D Kitchen — React App

> Order Fresh Food Instantly · Live Stock · WhatsApp Orders

---

## Quick Start

```bash
cd valai-ilai-react
npm install
npm start
```

App opens at **http://localhost:3000**

---

## Project Structure

```
valai-ilai-react/
├── public/
│   └── index.html                 # HTML shell
├── src/
│   ├── index.js                   # React root
│   ├── App.jsx                    # Auto-switches Web ↔ Mobile
│   │
│   ├── components/
│   │   ├── WebLayout.jsx          # Desktop/Tablet layout (≥ 641 px)
│   │   └── MobileLayout.jsx       # Mobile layout (≤ 640 px)
│   │
│   ├── data/
│   │   └── menuData.js            # ⭐ Edit menu items here
│   │
│   ├── hooks/
│   │   └── useCart.js             # Reusable cart hook
│   │
│   └── styles/
│       ├── global.css             # Shared CSS variables & resets
│       ├── WebLayout.css          # Desktop-specific styles
│       └── MobileLayout.css       # Mobile-specific styles
│
├── promo-email-template.html      # Restaurant partnership email
└── package.json
```

---

## Responsive Behavior

| Screen width   | View shown       |
|---------------|------------------|
| ≥ 641 px      | **WebLayout**    |
| ≤ 640 px      | **MobileLayout** |

Switching happens automatically via `useIsMobile()` in `App.jsx`.

---

## Editing Menu Items

Open **`src/data/menuData.js`** and edit the `MENU` array:

```js
{ id: 1, name: "Chicken Biryani", price: 299, stock: 12, category: "Biryani", emoji: "🍛", best: true }
```

| Field      | Description                     |
|------------|---------------------------------|
| `id`       | Unique number                   |
| `name`     | Dish name                       |
| `price`    | Price in ₹                      |
| `stock`    | Available qty (0 = sold out)    |
| `category` | Must match one in `CATEGORIES`  |
| `emoji`    | Used as placeholder image       |
| `best`     | Shows ⭐ Best Seller badge       |

---

## WhatsApp Integration

Update `RESTAURANT_INFO.whatsapp` in `menuData.js` with your number:

```js
whatsapp: "+919876543210",   // country code + number, no spaces
```

Clicking **"Order via WhatsApp"** sends a pre-formatted cart message to this number.

---

## Promo Email

`promo-email-template.html` — a standalone HTML email to send to restaurant partners.

Open in browser or paste into an email client (Gmail → Compose → paste HTML source).

---

## Build for Production

```bash
npm run build
```

Output in `/build` — deploy to any static host (Netlify, Vercel, Firebase).
