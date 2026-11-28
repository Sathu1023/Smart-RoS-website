// ============================================================
//  Valai Ilai 3D Kitchen — Menu Data
//  Add / edit items here; UI updates automatically.
// ============================================================

export const MENU = [
  { id: 1, name: "Chicken Biryani",        price: 299, stock: 12, category: "Biryani", image: "/images/biryani.jpg", best: true,  low: false },
  { id: 2, name: "Chicken Kottu",          price: 249, stock: 4,  category: "Kottu",   image: "/images/kottu.jpg",   best: false, low: false },
  { id: 3, name: "Veg Noodles",            price: 199, stock: 2,  category: "Noodles", image: "/images/noodles.jpg", best: false, low: true  },
  { id: 4, name: "Grilled Chicken (Half)", price: 349, stock: 8,  category: "Grilled", image: "/images/grilled.jpg", best: false, low: false },
  { id: 5, name: "Chocolate Lava Cake",    price: 179, stock: 0,  category: "Dessert", image: "/images/cake.jpg",    best: false, low: false },
];

export const CATEGORIES = [
  "All Menu", "Biryani", "Kottu", "Noodles", "Grilled", "Dessert"
];

export const INITIAL_CART = { 1: 1, 3: 1 };

export const RESTAURANT_INFO = {
  name:      "Valai Ilai",
  tagline:   "3D KITCHEN",
  logo:      "/images/logo.jpg",
  heroImage: "/images/hero-pot.jpg",
  phone:     "+94000000000",
  whatsapp:  "94000000000",
  address:   "123, Main Street, Chennai – 600001",
  openHours: "10:00 AM – 10:00 PM",
  instagram: "https://instagram.com/valaiilai",
  facebook:  "https://facebook.com/valaiilai",
};
