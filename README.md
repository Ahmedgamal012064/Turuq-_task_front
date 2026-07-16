# Warehouse Moderator App

A Next.js application for warehouse moderators to view profile information and manage product inventory.

## Features

- **Home page** — 5 profile cards (name, age, email, phone, university & graduation year)
- **Side navigation** — persistent sidebar with links to Home, Products, and placeholder pages (Dashboard, Settings)
- **Products page** (`/products`) — fetches and displays all warehouse products from the mock API
- **Product detail page** (`/products/[id]`) — shows product info with an editable form; changes reflect immediately at the top
- **Dark/light mode** — toggle in the sidebar, persisted across sessions via `next-themes`
- **Server components & actions** — data fetching and updates handled on the server

## Getting Started

### Prerequisites

- Node.js 18.18+ (Node 20+ recommended)

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Configuration

Update your personal details in `src/lib/constants.ts` before submitting the assessment.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [next-themes](https://github.com/pacocoursey/next-themes) — theme persistence
- [Lucide React](https://lucide.dev/) — icons

## API

Products are fetched from:

```
https://6776992512a55a9a7d0c4868.mockapi.io/products
```

## Project Structure

```
src/
├── actions/          # Server actions (fetch & update products)
├── app/              # App Router pages
├── components/       # Reusable UI components
└── lib/              # Types, constants, utilities
```
