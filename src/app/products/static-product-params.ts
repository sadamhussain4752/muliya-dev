const productIdsByRoute: Record<string, string[]> = {
  "diamond-bangles-banglore": range("diamond-bangle", 10),
  "diamond-bracelets-banglore": range("diamond-bracelet", 10),
  "diamond-earrings-banglore": range("diamond-earring", 10),
  "diamond-necklace-banglore": range("diamond-necklace", 10),
  "diamond-pendants-banglore": range("diamond-pendant", 10),
  "diamond-rings-banglore": range("diamond-ring", 10),
  "gold-bangles-banglore": range("bangle", 10),
  "gold-bracelets-banglore": range("bracelet", 10),
  "gold-chain-banglore": range("chain", 10),
  "gold-coins-banglore": range("coin", 12),
  "gold-earrings-banglore": range("earring", 10),
  "gold-haarams-banglore": range("haram", 10),
  "gold-kadaas-banglore": range("kadaa", 10),
  "gold-mangalsutra-banglore": range("mangalsutra", 10),
  "gold-necklaces-banglore": range("necklace", 10),
  "gold-pendants-banglore": range("pendant", 10),
  "gold-rings-banglore": range("ring", 10),
  "silver-jewellery-banglore": [
    ...range("silver-ring", 3),
    ...range("silver-bracelet", 3),
    ...range("silver-watch", 3),
    ...range("silver-pendant", 3),
  ],
};

function range(prefix: string, count: number) {
  return Array.from({ length: count }, (_, index) => {
    return `${prefix}-${String(index + 1).padStart(3, "0")}`;
  });
}

function normalizeRoute(route: string) {
  return route.replace(/bangalore$/, "banglore");
}

export function productStaticParamsForRoute(route: string) {
  const ids = productIdsByRoute[normalizeRoute(route)] ?? [];

  return ids.map((id) => ({ id }));
}
