// Replace empty business details with verified information before accepting enquiries.
export const restaurant = {
  name: "AM Restaurant",
  logo: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: [] as { day: string; time: string }[],
  mapUrl: "",
  social: [] as { name: string; url: string }[],
  currency: "ZAR",
  locale: "en-ZA",
  reservation: {
    maxGuests: 20,
    timeStart: "09:00",
    timeEnd: "22:00",
    timeStep: 1800,
  },
  // Services are illustrative and must be confirmed by the restaurant.
  events: [
    "Birthday celebrations",
    "Family gatherings",
    "Romantic dinners",
    "Corporate dining",
    "Private functions",
    "Group dining",
  ],
  testimonials: [] as { quote: string; name: string }[],
};
export const categories = [
  "All dishes",
  "Starters",
  "Mains",
  "From the grill",
  "Burgers",
  "Pasta",
  "Salads",
  "Desserts",
  "Drinks",
];
export type Dish = {
  name: string;
  description: string;
  category: string;
  image: string;
  price: number | null;
  dietary?: string;
  available: boolean;
};
export const menu: Dish[] = [
  {
    name: "Flame-grilled steak",
    description:
      "A beautifully seared cut, herb butter, seasonal greens and golden potatoes.",
    category: "From the grill",
    image: "steak",
    price: null,
    available: true,
  },
  {
    name: "Creamy mushroom pasta",
    description:
      "Pasta tossed with earthy mushrooms, a creamy sauce and fresh herbs.",
    category: "Pasta",
    image: "pasta",
    price: null,
    dietary: "Vegetarian",
    available: true,
  },
  {
    name: "The house burger",
    description:
      "A grilled patty, crisp lettuce and tomato in a toasted brioche bun.",
    category: "Burgers",
    image: "burger",
    price: null,
    available: true,
  },
  {
    name: "Garden-fresh salad",
    description:
      "Colourful seasonal leaves, crunchy vegetables and a bright citrus dressing.",
    category: "Salads",
    image: "salad",
    price: null,
    dietary: "Vegetarian",
    available: true,
  },
  {
    name: "Rustic bruschetta",
    description:
      "Toasted bread with ripe tomatoes, basil and a drizzle of olive oil.",
    category: "Starters",
    image: "starter",
    price: null,
    dietary: "Vegetarian",
    available: true,
  },
  {
    name: "Herb-roasted chicken",
    description:
      "Golden roasted chicken served with seasonal vegetables and pan jus.",
    category: "Mains",
    image: "chicken",
    price: null,
    available: true,
  },
  {
    name: "Chocolate indulgence",
    description: "A rich chocolate dessert for a wonderfully sweet finish.",
    category: "Desserts",
    image: "dessert",
    price: null,
    available: true,
  },
  {
    name: "Something refreshing",
    description:
      "A colourful fruit cooler with citrus, fresh mint and plenty of ice.",
    category: "Drinks",
    image: "drink",
    price: null,
    available: true,
  },
];
export const gallery = [
  {
    image: "interior",
    title: "A warmly lit dining room",
    category: "Atmosphere",
  },
  { image: "steak", title: "A plate made to savour", category: "Food" },
  { image: "table", title: "Good company starts here", category: "Atmosphere" },
  {
    image: "pasta",
    title: "Simple ingredients, beautiful flavour",
    category: "Food",
  },
  { image: "chef", title: "Care in every detail", category: "Kitchen" },
  { image: "drink", title: "A refreshing moment", category: "Food" },
];
export const photo = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.jpg`;
