import type { Product } from "../types/product";

export const productCategories = [
  "All",
  "Tech",
  "Style",
  "Home",
  "Everyday",
] as const;

export const products: Product[] = [
  {
    id: "studio-headphones",
    number: 1,
    name: "Studio wireless headphones",
    category: "Tech",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Wireless headphones in a warm yellow color",
    productUrl: "https://www.amazon.in/",
    retailer: "Amazon",
    color: "peach",
  },
  {
    id: "everyday-tote",
    number: 2,
    name: "The everyday carryall",
    category: "Style",
    imageUrl:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Structured leather handbag",
    productUrl: "https://www.flipkart.com/",
    retailer: "Flipkart",
    color: "lilac",
  },
  {
    id: "retro-sneakers",
    number: 3,
    name: "Retro colour-pop sneakers",
    category: "Style",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Bright red sneaker against a red backdrop",
    productUrl: "https://www.flipkart.com/",
    retailer: "Flipkart",
    color: "lemon",
  },
  {
    id: "glow-table-lamp",
    number: 4,
    name: "Soft-glow bedside lamp",
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Minimal modern table lamp",
    productUrl: "https://www.amazon.in/",
    retailer: "Amazon",
    color: "mint",
  },
  {
    id: "instant-camera",
    number: 5,
    name: "Pocket instant camera",
    category: "Tech",
    imageUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Compact camera ready for a day out",
    productUrl: "https://www.amazon.in/",
    retailer: "Amazon",
    color: "lilac",
  },
  {
    id: "daily-water-bottle",
    number: 6,
    name: "The all-day water bottle",
    category: "Everyday",
    imageUrl:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Reusable stainless steel water bottle",
    productUrl: "https://www.flipkart.com/",
    retailer: "Flipkart",
    color: "mint",
  },
  {
    id: "minimal-watch",
    number: 7,
    name: "A little golden hour watch",
    category: "Style",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
    imageAlt: "Minimal wristwatch with a light face",
    productUrl: "https://www.amazon.in/",
    retailer: "Amazon",
    color: "peach",
  },
];
