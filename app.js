import { fetchGramGold } from "./src/services/gold.js";
import { fetchRates } from "./src/services/tcmb.js";
import { printError, printLoading, printRatesTable } from "./src/utils/table.js";

async function main() {
  printLoading();

  const [{ date, rows }, gramGold] = await Promise.all([fetchRates(), fetchGramGold()]);

  printRatesTable(date, [...rows, gramGold]);
}

main().catch((error) => {
  printError(error.message);
  process.exit(1);
});
