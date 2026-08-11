# money-query

Display **TCMB exchange rates** and **gram gold** prices as a table in your terminal.

```
  ◈ showmoney  döviz & gram altın
  tarih 08/11/2026

  ╭──────┬───────┬────────────┬────────────┬────────────┬────────────┬──────────────────╮
  │ Kod  │ Birim │       Alış │      Satış │   Ef. Alış │  Ef. Satış │ Ad               │
  ├──────┼───────┼────────────┼────────────┼────────────┼────────────┼──────────────────┤
  │ USD  │     1 │      ...   │      ...   │      ...   │      ...   │ US DOLLAR        │
  │ EUR  │     1 │      ...   │      ...   │      ...   │      ...   │ EURO             │
  │ GBP  │     1 │      ...   │      ...   │      ...   │      ...   │ POUND STERLING   │
  │ GA   │     1 │      ...   │      ...   │          - │          - │ GRAM ALTIN       │
  ╰──────┴───────┴────────────┴────────────┴────────────┴────────────┴──────────────────╯
```

## Features

- Forex buying / selling and banknote (effective) rates from the TCMB daily XML feed
- Gram gold (Truncgil API) in the same table
- Colorized, aligned terminal output (`NO_COLOR` supported)
- Configurable currencies and source URLs via `.env`

## Requirements

- [Node.js](https://nodejs.org/) **18+**

## Installation

```bash
git clone https://github.com/<username>/money-query.git
cd money-query
npm install
cp .env.example .env
```

To use it as a global command:

```bash
npm link
```

To remove it:

```bash
npm unlink -g money-query
```

## Usage

From the project directory:

```bash
npm start
```

Or from anywhere after `npm link`:

```bash
showmoney
```

## Configuration

Copy `.env.example` to `.env` and adjust as needed:

| Variable     | Description                                      | Example                                            |
| ------------ | ------------------------------------------------ | -------------------------------------------------- |
| `TCMB_URL`   | TCMB exchange rate XML URL                       | `https://www.tcmb.gov.tr/kurlar/today.xml`         |
| `CURRENCIES` | Currencies to display (comma-separated)          | `USD,EUR,GBP`                                      |
| `GOLD_URL`   | Gram gold JSON API URL                           | `https://finans.truncgil.com/v4/today.json`        |
| `GOLD_CODE`  | Gram gold key in the API response                | `GRA`                                              |

Disable colors:

```bash
NO_COLOR=1 showmoney
```

## Project structure

```
money-query/
├── app.js                 # Main entry point
├── bin/showmoney.js       # CLI binary
├── src/
│   ├── config.js          # Environment variables
│   ├── services/
│   │   ├── tcmb.js        # TCMB fetch & parse
│   │   └── gold.js        # Gram gold fetch
│   └── utils/
│       ├── colors.js      # ANSI color helpers
│       └── table.js       # Table rendering
├── .env.example
└── package.json
```

## Data sources

- [TCMB daily rates](https://www.tcmb.gov.tr/kurlar/today.xml)
- [Truncgil finance API](https://finans.truncgil.com/v4/today.json) (gram gold)

This project is not an official TCMB or Truncgil product; data is fetched from those services.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) before you start.

## Security

For vulnerability reports, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
