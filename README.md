# PayRange

IT job board where every listing shows its salary range. Built with Next.js 16 (App Router, Cache Components), React 19 and Tailwind CSS 4.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
cp apps/web/.env.example apps/web/.env.local
```

Run the API and the website in two terminals:

```bash
npm run api
```

```bash
npm run dev
```

The website runs at http://localhost:3000 and the API at http://localhost:4000.

## Structure

- `apps/web`: Next.js website
- `apps/api`: small Node.js API with generated sample data

## Scripts

| Command | Description |
|---|---|
| `npm run build` | Production build (the API must be running) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run format` | Prettier |
