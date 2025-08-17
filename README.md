# FokusDonk Frontend

This project is the frontend for the FokusDonk application, built with [Bun](https://bun.sh/), [TypeScript](https://www.typescriptlang.org/), [ReactJS](https://react.dev/), and [Tailwind CSS](https://www.tailwindcss.com/).

## Live URL

- <https://fokusdonk.pragusga.com/>

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended)
- Node.js (optional, if you prefer npm/yarn)

### Running the Frontend Locally

1. **Clone the repository:**

```sh
git clone https://github.com/pragusga25/fokusdonk-fe.git
cd fokusdonk-fe
```

2. **Copy environment variables:**

Create a `.env` file in the project root and copy the contents from `.env.example`:

```sh
cp .env.example .env
```

At minimum, your `.env` should contain:

```
VITE_BASE_API_URL=http://localhost:3000/api
```

3. **Install dependencies with Bun:**

```sh
bun install
```

4. **Start the development server:**

```sh
bun dev
```

5. Open [http://localhost:8080](http://localhost:8080) to view the app in your browser.

> **Note:** You can also use `npm install` and `npm run dev` if you prefer Node.js, but Bun is recommended for best performance.

## Project Structure

- `src/` — Main source code (components, pages, hooks, services, etc.)
- `public/` — Static assets
- `index.html` — Main HTML file
- `tailwind.config.ts` — Tailwind CSS configuration

## Tech Stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Bun](https://bun.sh/)
- [shadcn/ui](https://ui.shadcn.com/)
