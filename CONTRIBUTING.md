# Contributing

Thanks for your interest in contributing to money-query.

## Development setup

1. Fork and clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env
   ```

4. Run the app:

   ```bash
   npm start
   ```

For global CLI testing:

```bash
npm link
showmoney
```

## Contribution workflow

1. Create a branch (`feature/...`, `fix/...`, or `docs/...`).
2. Make your change; keep the scope small and focused.
3. Verify the output locally with `npm start` / `showmoney`.
4. Open a pull request and briefly explain what changed and why.

## Code style

- Follow the existing file layout and naming conventions.
- Use Node.js 18+ ESM (`import` / `export`).
- Avoid unnecessary dependencies; prefer built-in `fetch` and existing helpers.
- Keep user-facing error messages clear and in Turkish (to match the current CLI language).
- Never commit `.env`; only update `.env.example` when needed.

## Pull request checklist

- [ ] The change serves a single purpose
- [ ] README / `.env.example` updated if needed
- [ ] Verified locally with no errors
- [ ] No secrets or personal `.env` contents included

## Reporting bugs

When opening an issue, include:

- Node.js version (`node -v`)
- Operating system
- Expected vs actual behavior
- Error output, if any

## Code of conduct

Everyone participating in this project is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
