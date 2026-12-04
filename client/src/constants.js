// Shared lists used by many components.

export const CURRENCY = "$";

// Each category is an "aisle" in the store.
export const CATEGORIES = [
  { name: "Fruits", number: 1 },
  { name: "Vegetables", number: 2 },
  { name: "Dairy", number: 3 },
  { name: "Bakery", number: 4 },
  { name: "Meat", number: 5 },
  { name: "Drinks", number: 6 },
  { name: "Snacks", number: 7 },
  { name: "Household", number: 8 },
];

export const UNITS = ["kg", "piece", "pack", "litre"];

export const EMOJI_CHOICES = [
  "🛒", "🍎", "🍌", "🍇", "🍊", "🍓", "🍉", "🥑", "🍅", "🥕", "🥒", "🥬", "🧅", "🥔",
  "🥛", "🧀", "🥚", "🧈", "🍞", "🥐", "🍗", "🥩", "🐟", "🧃", "🥤", "☕", "🍫", "🍪",
  "🥜", "🍿", "🧴", "🧻", "🧼",
];

// Sort options. "compare" is the function given to array.sort().
export const SORT_OPTIONS = [
  { value: "name-asc", label: "Name: A → Z", compare: (a, b) => a.name.localeCompare(b.name) },
  { value: "name-desc", label: "Name: Z → A", compare: (a, b) => b.name.localeCompare(a.name) },
  { value: "price-asc", label: "Price: low → high", compare: (a, b) => a.price - b.price },
  { value: "price-desc", label: "Price: high → low", compare: (a, b) => b.price - a.price },
];

export function getAisle(categoryName) {
  return CATEGORIES.find((category) => category.name === categoryName) ?? { name: categoryName, number: "?" };
}
