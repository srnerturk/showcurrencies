import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

dotenv.config({ path: path.join(rootDir, ".env") });

function required(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Eksik ortam değişkeni: ${name}`);
  }
  return value;
}

function parseCurrencies(value) {
  const currencies = value
    .split(",")
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);

  if (currencies.length === 0) {
    throw new Error("CURRENCIES en az bir para birimi içermelidir.");
  }

  return currencies;
}

export const config = {
  tcmbUrl: required("TCMB_URL"),
  currencies: parseCurrencies(required("CURRENCIES")),
  goldUrl: required("GOLD_URL"),
  goldCode: required("GOLD_CODE").toUpperCase(),
};
