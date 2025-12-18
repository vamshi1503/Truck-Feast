export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: "burgers" | "tacos" | "sides" | "drinks";
  image?: string;
  popular?: boolean;
  dietary?: ("spicy" | "veg" | "gf")[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "The Neon Smash",
    description: "Double smashed patty, american cheese, caramelized onions, house neon sauce, brioche bun.",
    price: 12.99,
    category: "burgers",
    popular: true,
  },
  {
    id: 2,
    name: "Midnight Tacos",
    description: "Three corn tortillas, carne asada, onion, cilantro, salsa verde, lime.",
    price: 10.99,
    category: "tacos",
    popular: true,
    dietary: ["gf"],
  },
  {
    id: 3,
    name: "Cyber Fries",
    description: "Crispy fries topped with liquid cheese, bacon bits, green onions, and ranch drizzle.",
    price: 8.99,
    category: "sides",
    popular: true,
    dietary: ["gf"],
  },
  {
    id: 4,
    name: "Spicy Chicken Sando",
    description: "Buttermilk fried chicken, spicy slaw, pickles, toasted bun.",
    price: 11.99,
    category: "burgers",
    dietary: ["spicy"],
  },
  {
    id: 5,
    name: "Baja Fish Tacos",
    description: "Beer battered cod, cabbage slaw, chipotle mayo, pico de gallo.",
    price: 11.99,
    category: "tacos",
    dietary: ["spicy"],
  },
  {
    id: 6,
    name: "Street Corn Cup",
    description: "Roasted corn, cotija cheese, mayo, tajin, lime.",
    price: 5.99,
    category: "sides",
    dietary: ["veg", "gf", "spicy"],
  },
  {
    id: 7,
    name: "Neon Lemonade",
    description: "House-made blue raspberry lemonade.",
    price: 4.50,
    category: "drinks",
    dietary: ["veg", "gf"],
  },
  {
    id: 8,
    name: "Mexican Coke",
    description: "Glass bottle.",
    price: 3.50,
    category: "drinks",
    dietary: ["veg", "gf"],
  },
];
