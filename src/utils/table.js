import { c } from "./colors.js";

function visibleLength(text) {
  return String(text).replace(/\x1b\[[0-9;]*m/g, "").length;
}

function pad(value, width, align = "left") {
  const text = String(value ?? "-");
  const len = visibleLength(text);
  if (len >= width) return text;
  const space = " ".repeat(width - len);
  return align === "right" ? space + text : text + space;
}

function price(value, width, tone = "green") {
  if (value === "-" || value == null || value === "") return pad(c.dim("-"), width, "right");
  const colored = tone === "gold" ? c.gold(value) : tone === "yellow" ? c.yellow(value) : c.green(value);
  return pad(colored, width, "right");
}

function codeLabel(code) {
  if (code === "GA") return c.gold(c.bold(code));
  return c.cyan(c.bold(code));
}

function frame(widths, left, mid, right, fill = "─") {
  return c.soft(left + widths.map((w) => fill.repeat(w + 2)).join(mid) + right);
}

function rowLine(cells) {
  return `${c.soft("│")}${cells.map((cell) => ` ${cell} `).join(c.soft("│"))}${c.soft("│")}`;
}

export function printRatesTable(date, rows) {
  const cols = [
    { key: "code", title: "Kod", width: 4, align: "left" },
    { key: "unit", title: "Birim", width: 5, align: "right" },
    { key: "buy", title: "Alış", width: 10, align: "right" },
    { key: "sell", title: "Satış", width: 10, align: "right" },
    { key: "eBuy", title: "Ef. Alış", width: 10, align: "right" },
    { key: "eSell", title: "Ef. Satış", width: 10, align: "right" },
    { key: "name", title: "Ad", width: 16, align: "left" },
  ];

  const widths = cols.map((col) => col.width);

  const headerCells = cols.map((col) => pad(c.bold(col.title), col.width, col.align));

  console.log();
  console.log(`  ${c.title(c.bold("◈ showmoney"))}  ${c.dim("döviz & gram altın")}`);
  console.log(`  ${c.soft("tarih")} ${c.white(c.bold(date))}`);
  console.log();
  console.log(`  ${frame(widths, "╭", "┬", "╮")}`);
  console.log(`  ${rowLine(headerCells)}`);
  console.log(`  ${frame(widths, "├", "┼", "┤")}`);

  for (const row of rows) {
    const buyTone = row.code === "GA" ? "gold" : "green";
    const sellTone = row.code === "GA" ? "gold" : "yellow";
    const name = row.code === "GA" ? c.gold(row.name) : c.white(row.name);

    const cells = [
      pad(codeLabel(row.code), cols[0].width),
      pad(c.dim(String(row.unit)), cols[1].width, "right"),
      price(row.forexBuying, cols[2].width, buyTone),
      price(row.forexSelling, cols[3].width, sellTone),
      price(row.banknoteBuying, cols[4].width, buyTone),
      price(row.banknoteSelling, cols[5].width, sellTone),
      pad(name, cols[6].width),
    ];

    console.log(`  ${rowLine(cells)}`);
  }

  console.log(`  ${frame(widths, "╰", "┴", "╯")}`);
  console.log(`  ${c.dim("yeşil: alış  ·  sarı: satış  ·  altın: GA")}\n`);
}

export function printLoading(message = "Kurlar çekiliyor...") {
  process.stdout.write(`  ${c.cyan("◉")} ${c.dim(message)}\n`);
}

export function printError(message) {
  console.error(`\n  ${c.red(c.bold("✖"))} ${c.red(message)}\n`);
}
