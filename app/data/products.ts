export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#d9e7ff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#e8ddff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A focused fitness companion for every day.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#d8f1e4",
    description:
      "Track your movement, sleep, and heart rate with a bright display and a week-long battery.",
    specs: ["7-day battery", "GPS tracking", "Heart-rate monitor", "Water resistant"],
  },
  {
    id: "summit-pack",
    name: "Summit Pack",
    tagline: "A lightweight pack for workdays and weekends.",
    price: 110,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#ffe6cb",
    description:
      "A durable everyday backpack with a padded laptop sleeve and smart storage for essentials.",
    specs: ["20L capacity", "16-inch laptop sleeve", "Water-resistant shell", "Recycled fabric"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "Room-filling sound in a compact package.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#ffdddd",
    description:
      "A portable Bluetooth speaker tuned for clear vocals and rich sound wherever you go.",
    specs: ["Bluetooth 5.3", "12h playtime", "USB-C charging", "IP67 waterproof"],
  },
  {
    id: "cloud-knit",
    name: "Cloud Knit",
    tagline: "Soft, breathable comfort for every step.",
    price: 115,
    category: "Sneakers",
    emoji: "👟",
    accent: "#fff1bd",
    description:
      "Slip into an airy knit sneaker with cushioned support for commutes, errands, and easy miles.",
    specs: ["Seamless knit upper", "Cushioned footbed", "Flexible outsole", "Machine washable"],
  },
  {
    id: "stride-band",
    name: "Stride Band",
    tagline: "Simple health insights, right on your wrist.",
    price: 79,
    category: "Wearables",
    emoji: "📱",
    accent: "#d7efff",
    description:
      "A slim activity band that keeps your daily movement and recovery goals easy to follow.",
    specs: ["10-day battery", "Sleep tracking", "Customizable bands", "Water resistant"],
  },
  {
    id: "pixel-lamp",
    name: "Pixel Lamp",
    tagline: "A little color for your desk setup.",
    price: 59,
    category: "Gadgets",
    emoji: "💡",
    accent: "#f7dcf0",
    description:
      "Set the mood with a compact smart lamp featuring adjustable brightness and playful colors.",
    specs: ["16 million colors", "App control", "USB-C powered", "Adjustable brightness"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
