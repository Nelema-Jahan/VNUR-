# TanStack Start App

A full-stack React application built with TanStack Start, Supabase, and shadcn/ui.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (SSR React)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Auth & Database**: [Supabase](https://supabase.com)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
- **State Management**: [TanStack Query](https://tanstack.com/query)
- **Forms**: [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev)
- **Deployment**: [Cloudflare Workers](https://workers.cloudflare.com) (optional)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) >= 18 or [Bun](https://bun.sh)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd tanstack-start-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and fill in your Supabase project credentials (find them in your [Supabase dashboard](https://app.supabase.com) under Project Settings → API).

4. **Start the development server**

   ```bash
   npm run dev
   # or
   bun dev
   ```

   Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## Deploying to Cloudflare Workers

1. Install Wrangler: `npm install -g wrangler`
2. Login: `wrangler login`
3. Set secrets: `wrangler secret put VITE_SUPABASE_URL` and `wrangler secret put VITE_SUPABASE_PUBLISHABLE_KEY`
4. Build and deploy: `npm run build && wrangler deploy`

## Project Structure

```
src/
├── components/        # Reusable UI components
│   └── ui/           # shadcn/ui primitives
├── hooks/            # Custom React hooks
├── lib/              # Utilities (utils.ts, supabase client, etc.)
├── routes/           # TanStack Router file-based routes
├── styles.css        # Global styles + Tailwind
└── server.ts         # SSR server entry point
```
