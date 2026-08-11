import { config } from "../config.js";

function tagValue(body, tag) {
  return body.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1]?.trim() || "-";
}

export function parseRates(xml, currencies = config.currencies) {
  const date = xml.match(/Date="([^"]+)"/)?.[1] ?? "-";

  const matches = [...xml.matchAll(/<Currency[^>]*CurrencyCode="([A-Z]+)"[^>]*>([\s\S]*?)<\/Currency>/g)];

  const rows = matches
    .map(([, code, body]) => {
      if (!currencies.includes(code)) return null;

      const name = tagValue(body, "CurrencyName");
      const unit = tagValue(body, "Unit");

      return {
        code,
        name: name === "-" ? code : name,
        unit: Number(unit === "-" ? 1 : unit),
        forexBuying: tagValue(body, "ForexBuying"),
        forexSelling: tagValue(body, "ForexSelling"),
        banknoteBuying: tagValue(body, "BanknoteBuying"),
        banknoteSelling: tagValue(body, "BanknoteSelling"),
      };
    })
    .filter(Boolean)
    .sort((a, b) => currencies.indexOf(a.code) - currencies.indexOf(b.code));

  return { date, rows };
}

export async function fetchRates() {
  const response = await fetch(config.tcmbUrl);

  if (!response.ok) {
    throw new Error(`TCMB yanıt vermedi: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  const { date, rows } = parseRates(xml);

  if (rows.length === 0) {
    throw new Error("Kur verisi bulunamadı.");
  }

  return { date, rows };
}
