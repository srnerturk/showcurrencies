import { config } from "../config.js";

function formatPrice(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "-";
  }

  return value.toFixed(2);
}

export async function fetchGramGold() {
  const response = await fetch(config.goldUrl);

  if (!response.ok) {
    throw new Error(`Gram altın API yanıt vermedi: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const gold = data[config.goldCode];

  if (!gold) {
    throw new Error(`Gram altın verisi bulunamadı: ${config.goldCode}`);
  }

  return {
    code: "GA",
    name: gold.Name === "GRAMALTIN" ? "GRAM ALTIN" : (gold.Name ?? "GRAM ALTIN"),
    unit: 1,
    forexBuying: formatPrice(gold.Buying),
    forexSelling: formatPrice(gold.Selling),
    banknoteBuying: "-",
    banknoteSelling: "-",
  };
}
