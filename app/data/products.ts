export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  accent: string;
  image: string;
  imageAlt: string;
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
    accent: "#d9e7ff",
    image: "/products/wave-runner.jpg",
    imageAlt: "Pair of white canvas sneakers with lace-up fronts",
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
    accent: "#e8ddff",
    image: "/products/pulse-buds.jpg",
    imageAlt: "Wireless earbuds and charging case displayed with the product box",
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
    accent: "#d8f1e4",
    image: "/products/orbit-watch.jpg",
    imageAlt: "Smartwatch with a dark screen and light-colored band",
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
    accent: "#ffe6cb",
    image: "/products/summit-pack.jpg",
    imageAlt: "Dark everyday backpack with a structured, padded design",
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
    accent: "#ffdddd",
    image: "/products/echo-speaker.jpg",
    imageAlt: "Two compact cylindrical Bluetooth speakers",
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
    accent: "#fff1bd",
    image: "/products/cloud-knit.jpg",
    imageAlt: "Pair of navy canvas sneakers with white soles",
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
    accent: "#d7efff",
    image: "/products/stride-band.jpg",
    imageAlt: "Green fitness tracker band shown close up",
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
    accent: "#f7dcf0",
    image: "/products/pixel-lamp.jpg",
    imageAlt: "Colorful illuminated smart lamp on a bedside table",
    description:
      "Set the mood with a compact smart lamp featuring adjustable brightness and playful colors.",
    specs: ["16 million colors", "App control", "USB-C powered", "Adjustable brightness"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
