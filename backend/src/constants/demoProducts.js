export const DEMO_PRODUCTS = [
  "Visitorz Management System",
  "Younited Communities",
  "Claim Genie",
  "Election Mobilization Platform",
];

export function isDemoProduct(value) {
  return DEMO_PRODUCTS.includes(String(value || "").trim());
}

export function normalizeDemoProducts(input) {
  const list = Array.isArray(input) ? input : [input];
  const unique = [...new Set(list.map((item) => String(item || "").trim()).filter(Boolean))];
  return unique.filter(isDemoProduct);
}
