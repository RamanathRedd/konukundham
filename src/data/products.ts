import type { Product } from "../types/product";

export const productCategories = [
  "All",
  // "Tech",
  // "Style",
  "Home",
  "Everyday",
] as const;

export const products: Product[] = [
  {
    id: "bike-break-lock",
    number: 2,
    name: "Bike Break Lock",
    category: "Everyday",
    imageUrl:
      "https://deodap.in/cdn/shop/files/01_211f032b-22d9-43cd-8cc5-24ac6b6a69f7.jpg?v=1796303046&width=1920",
    imageAlt: "Bike break lock",
    productUrl:
      "https://www.flipkart.com/imad-hadle-bar-lock-handle-disc-brake-lever/p/itm1eb6869206434?pid=BLKH5YKJ5HZPCNWZ&lid=LSTBLKH5YKJ5HZPCNWZYG3H9Y&marketplace=FLIPKART&cmpid=content_bike-lock_8965229628_gmc&yts_program=a&affExtParam1=YT3--FuPs35fLF9d0fz3bP8FYKaczo30gu2rkI1gKnd5lvCtKzRfJ_w10HYfZ6C_5X7Evi8LzoYmak8bXDT0cNulofVuLkNaKg&affid=ytflipkart&nonce=6427681172708764852&expiry=1797856506&sig=AZsbpkiKU8w5b9ezLF8NStinnmPkQvIMDhGoGUJTtZZoFK_Z2A&_refId=&_appId=WA",
    retailer: "Flipkart",
    color: "lilac",
  },
  {
    id: "royal-enfield-bike",
    number: 1,
    name: "Royal Enfield Classic 350 Bullet Bike Scale Model",
    category: "Home",
    imageUrl:
      "https://rukmini1.flixcart.com/image/1500/1500/xif0q/vehicle-pull-along/2/g/w/new-royal-enfield-1-15-scale-model-classic-350-bullet-bike-sr-resized-original-imahhzfsgxwfyfsb.jpeg?q=70",
    imageAlt: "Royal Enfield Classic 350 Bullet Bike Scale Model",
    productUrl: "https://dl.flipkart.com/s/29g5TyNNNN",
    retailer: "Flipkart",
    color: "peach",
  },
  // {
  //   id: "retro-sneakers",
  //   number: 5,
  //   name: "Retro colour-pop sneakers",
  //   category: "Style",
  //   imageUrl:
  //     "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
  //   imageAlt: "Bright red sneaker against a red backdrop",
  //   productUrl: "https://www.flipkart.com/",
  //   retailer: "Flipkart",
  //   color: "lemon",
  // },
  // {
  //   id: "glow-table-lamp",
  //   number: 4,
  //   name: "Soft-glow bedside lamp",
  //   category: "Home",
  //   imageUrl:
  //     "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",
  //   imageAlt: "Minimal modern table lamp",
  //   productUrl: "https://www.amazon.in/",
  //   retailer: "Amazon",
  //   color: "mint",
  // },
  // {
  //   id: "instant-camera",
  //   number: 3,
  //   name: "Pocket instant camera",
  //   category: "Tech",
  //   imageUrl:
  //     "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85",
  //   imageAlt: "Compact camera ready for a day out",
  //   productUrl: "https://www.amazon.in/",
  //   retailer: "Amazon",
  //   color: "lilac",
  // },
  // {
  //   id: "daily-water-bottle",
  //   number: 2,
  //   name: "The all-day water bottle",
  //   category: "Everyday",
  //   imageUrl:
  //     "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
  //   imageAlt: "Reusable stainless steel water bottle",
  //   productUrl: "https://www.flipkart.com/",
  //   retailer: "Flipkart",
  //   color: "mint",
  // },
  // {
  //   id: "minimal-watch",
  //   number: 1,
  //   name: "A little golden hour watch",
  //   category: "Style",
  //   imageUrl:
  //     "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
  //   imageAlt: "Minimal wristwatch with a light face",
  //   productUrl: "https://www.amazon.in/",
  //   retailer: "Amazon",
  //   color: "peach",
  // },
];
