import heroImg from "./assets/hero.png";
import toteImg from "./assets/tote.png";

export const MARA_TOTE_IMAGE = toteImg;

export const PRODUCTS = [
  {
    id: "prod-1",
    name: "Cloud Runner Sneaker",
    category: "Footwear",
    subtitle: "Footwear · Recycled mesh",
    description:
      "Featherweight everyday trainer crafted from recycled ocean-bound mesh with a responsive bio-EVA midsole.",
    price: 129,
    originalPrice: null,
    badge: { text: "Bestseller", variant: "lime" },
    isNew: false,
    isSale: false,
    rating: 4.8,
    reviewsCount: 142,
    defaultColor: "Chalk",
    defaultSize: "EU 39",
    sizes: ["EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42"],
    colors: [
      { hex: "#F4F3EF", name: "Chalk" },
      { hex: "#141414", name: "Obsidian" },
      { hex: "#C9B9A6", name: "Sand" },
    ],
    bgTint: "#CBD5C0",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "prod-2",
    name: "Mara Leather Tote",
    category: "Bags",
    subtitle: "Bags · Italian pebbled leather",
    description:
      "Structured carryall hand-finished in full-grain Italian pebbled leather with a 15-inch laptop sleeve.",
    price: 189,
    originalPrice: 249,
    badge: { text: "Save 24%", variant: "red" },
    isNew: false,
    isSale: true,
    rating: 4.9,
    reviewsCount: 218,
    defaultColor: "Caramel",
    defaultSize: "Standard",
    sizes: ["Standard", "Mini"],
    colors: [
      { hex: "#B66E41", name: "Caramel" },
      { hex: "#141414", name: "Espresso Black" },
    ],
    bgTint: "#E7DED5",
    image: MARA_TOTE_IMAGE,
  },
  {
    id: "prod-3",
    name: "Halo ANC Headphones",
    category: "Tech",
    subtitle: "Audio · 40h battery life",
    description:
      "Studio-grade hybrid active noise cancellation wrapped in breathable lambskin memory-foam ear cushions.",
    price: 249,
    originalPrice: null,
    badge: { text: "New", variant: "lime" },
    isNew: true,
    isSale: false,
    rating: 4.7,
    reviewsCount: 89,
    defaultColor: "Oat",
    defaultSize: "Wireless",
    sizes: ["Wireless"],
    colors: [
      { hex: "#EAE6DF", name: "Oat" },
      { hex: "#2C2C2C", name: "Graphite" },
    ],
    bgTint: "#D6E2EC",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "prod-4",
    name: "Sōlo Classic 36mm",
    category: "Watches",
    subtitle: "Watches · Sapphire glass",
    description:
      "Minimalist Swiss-movement timepiece featuring scratch-resistant sapphire crystal and vegetable-tanned strap.",
    price: 168,
    originalPrice: null,
    badge: null,
    isNew: false,
    isSale: false,
    rating: 4.9,
    reviewsCount: 106,
    defaultColor: "Tan / Gold",
    defaultSize: "36mm",
    sizes: ["36mm", "40mm"],
    colors: [
      { hex: "#B87A4B", name: "Tan / Gold" },
      { hex: "#141414", name: "Black / Silver" },
    ],
    bgTint: "#F3D9DE",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "look-1",
    name: "Isla Linen Shirt",
    category: "Apparel",
    subtitle: "Apparel · 100% European flax",
    description:
      "Relaxed-drape button-down woven from pre-washed Belgian flax that softens with every wear.",
    price: 98,
    originalPrice: 128,
    badge: { text: "New in", variant: "lime" },
    isNew: true,
    isSale: true,
    rating: 4.8,
    reviewsCount: 301,
    defaultColor: "Oatmeal",
    defaultSize: "M",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { hex: "#DDD3C5", name: "Oatmeal" },
      { hex: "#141414", name: "Charcoal" },
      { hex: "#FFFFFF", name: "Ivory" },
    ],
    bgTint: "#E7DFD5",
    image: heroImg,
  },
  {
    id: "look-2",
    name: "Riva Cat-Eye Shades",
    category: "Accessories",
    subtitle: "Accessories · UV400 acetate",
    description:
      "Sculpted bio-acetate frames with polarized CR-39 lenses and custom five-barrel hinges.",
    price: 85,
    originalPrice: 110,
    badge: { text: "Save 23%", variant: "red" },
    isNew: true,
    isSale: true,
    rating: 4.7,
    reviewsCount: 77,
    defaultColor: "Tortoise",
    defaultSize: "One Size",
    sizes: ["One Size"],
    colors: [
      { hex: "#5C3A21", name: "Tortoise" },
      { hex: "#141414", name: "Jet Black" },
      { hex: "#D8C5B0", name: "Champagne" },
    ],
    bgTint: "#B8CEE0",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "look-4",
    name: "Terra Speckled Vase",
    category: "Home",
    subtitle: "Home · Hand-thrown stoneware",
    description:
      "Matte mineral-glazed stoneware vessel thrown in small batches for dried stems or fresh branches.",
    price: 64,
    originalPrice: null,
    badge: null,
    isNew: true,
    isSale: false,
    rating: 4.8,
    reviewsCount: 158,
    defaultColor: "Raw Clay",
    defaultSize: "Medium",
    sizes: ["Small", "Medium", "Large"],
    colors: [
      { hex: "#E5DFD5", name: "Raw Clay" },
      { hex: "#8D7F71", name: "Warm Taupe" },
    ],
    bgTint: "#C9B09A",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "prod-5",
    name: "Nordic Merino Scarf",
    category: "Accessories",
    subtitle: "Accessories · Extra-fine wool",
    description:
      "Generously proportioned brushed merino wrap loomed for effortless warmth across transitional seasons.",
    price: 72,
    originalPrice: 95,
    badge: { text: "Save 24%", variant: "red" },
    isNew: false,
    isSale: true,
    rating: 4.9,
    reviewsCount: 64,
    defaultColor: "Stone",
    defaultSize: "200 × 45cm",
    sizes: ["200 × 45cm"],
    colors: [
      { hex: "#D8D2C8", name: "Stone" },
      { hex: "#3A3835", name: "Slate" },
    ],
    bgTint: "#DFDDD6",
    image:
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1000&q=80",
  },
];

export const COMPLETE_THE_LOOK_IDS = ["look-1", "look-2", "prod-4", "look-4"];

export const GIFT_CARD_PRODUCT = {
  id: "gift-card-50",
  name: "lumé. Digital Gift Card",
  category: "Accessories",
  subtitle: "Gift card · Instant email delivery",
  description:
    "Give them the freedom to choose. Delivered instantly by email with a personalized note and zero expiration.",
  price: 50,
  originalPrice: null,
  badge: { text: "Gift", variant: "lime" },
  isNew: true,
  isSale: false,
  rating: 5.0,
  reviewsCount: 84,
  defaultColor: "Lime Edition",
  defaultSize: "$50",
  sizes: ["$25", "$50", "$100", "$150"],
  colors: [
    { hex: "#D8F950", name: "Lime Edition" },
    { hex: "#141414", name: "Noir Edition" },
  ],
  bgTint: "#141414",
  image: MARA_TOTE_IMAGE,
};

export const getColorHex = (color) =>
  typeof color === "string" ? color : color?.hex || "#141414";

export const getColorName = (product, colorOrHex) => {
  if (!colorOrHex) return product?.defaultColor || "Standard";
  if (typeof colorOrHex === "object")
    return colorOrHex.name || product?.defaultColor || "Standard";
  const match = product?.colors?.find(
    (c) => (typeof c === "object" ? c.hex : c) === colorOrHex
  );
  return typeof match === "object"
    ? match.name
    : product?.defaultColor || "Standard";
};
