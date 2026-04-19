# My Learning App

A modern Next.js learning application demonstrating key concepts including data fetching strategies, caching mechanisms, and interactive components. This project is built with the latest Next.js 16, React 19, and TypeScript.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features & Learning Demos](#features--learning-demos)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Development Setup](#development-setup)
- [Key Features Explained](#key-features-explained)
- [Tools & Configuration](#tools--configuration)
- [Learning Resources](#learning-resources)

## 🎯 Project Overview

This is a Next.js learning application designed to explore and demonstrate:
- Different data fetching strategies in Next.js (force-cache, ISR, no-store)
- Server-side rendering and static generation
- Interactive client components with React hooks
- Modern styling with Tailwind CSS
- Type safety with TypeScript

## 🛠 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.2.4 | React framework for production |
| **React** | 19.2.4 | UI library |
| **TypeScript** | ^5 | Type-safe JavaScript |
| **Tailwind CSS** | ^4 | Utility-first CSS framework |
| **ESLint** | ^9 | Code quality & linting |
| **pnpm** | v10.33.0 | Package manager |

## 📁 Project Structure

```
my-learning-app/
├── public/                    # Static assets
├── src/
│   └── app/
│       ├── page.tsx          # Home page
│       ├── layout.tsx        # Root layout
│       ├── globals.css       # Global styles
│       ├── component-demo/   # Interactive components demo
│       │   ├── Counter.tsx   # Counter component (client-side)
│       │   └── page.tsx      # Component demo page
│       └── fetch-demo/       # Data fetching strategies demo
│           ├── force-cache/  # Static content (build-time snapshot)
│           ├── isr/          # Incremental Static Regeneration
│           └── no-store/     # Dynamic content (on-demand rendering)
├── package.json              # Dependencies & scripts
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
└── eslint.config.mjs         # ESLint rules
```

## 🚀 Features & Learning Demos

### 1. **Fetch Demo** (`/fetch-demo`)
Demonstrates three different caching strategies for server-side data fetching:

- **force-cache** - Builds a static snapshot at build time (like AEM Dispatcher cache)
- **isr** - Incremental Static Regeneration with scheduled revalidation
- **no-store** - Dynamic rendering on-demand (always fresh data)

### 2. **Component Demo** (`/component-demo`)
Interactive React component demonstrations:

- **Counter Component** - Client-side state management with React hooks
- Real-time UI updates and event handling

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm v10+ installed (or use npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-learning-app
```

2. Install dependencies:
```bash
pnpm install
```

## 📝 Available Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start development server (http://localhost:3000) |
| `pnpm build` | Create optimized production build |
| `pnpm start` | Run production server |
| `pnpm lint` | Run ESLint code quality checks |

### Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app in your browser. The page will auto-reload when you edit files.

### Production Build

```bash
pnpm build
pnpm start
```

## 🔧 Development Setup

### Code Formatting

This project uses **Prettier** for automatic code formatting through the VS Code extension.

**Global VS Code Settings:**
```json
{
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

**Format Files:**
- Keyboard Shortcut: `Shift + Alt + F` (Windows/Linux) or `Shift + Option + F` (macOS)
- Command Palette: `Ctrl + Shift + P` → "Format Document"

### Editor Setup

1. Install the **Prettier** extension in VS Code
2. Global HTML formatter is configured in VS Code user settings
3. TypeScript support is built-in with `tsconfig.json`

## 🎓 Key Features Explained

### Data Fetching Strategies

#### 1. **Force Cache** (Static Build Snapshot)
- Data is fetched once at build time
- Results are cached indefinitely
- No dynamic revalidation
- **Use case:** Rarely changing content
- **Analogy:** AEM Dispatcher cache (frozen until next deploy)

#### 2. **ISR** (Incremental Static Regeneration)
- Page is pre-rendered at build time
- Automatically revalidates at set intervals
- Updates in background, users see cached version
- **Use case:** Content that updates periodically

#### 3. **No Store** (Dynamic Rendering)
- Content is rendered on-demand per request
- Always returns fresh data
- No caching
- **Use case:** User-specific or frequently changing content

### Client Components

**Counter Component** demonstrates:
- React `useState` hook for state management
- Event handling and re-rendering
- Client-side interactivity

## ⚙️ Tools & Configuration

### TypeScript Configuration
- `tsconfig.json` - Strict type checking enabled
- Path aliases support
- JSX transformation configured for React

### Tailwind CSS
- Modern utility-first approach
- PostCSS v4 integration
- Responsive design support

### ESLint
- Next.js linting rules
- TypeScript support
- Code quality checks

## 📚 Learning Resources

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Next.js Data Fetching Strategies](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [ISR in Next.js](https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration)

## 🔗 Useful Links

- [Next.js GitHub Repository](https://github.com/vercel/next.js)
- [Vercel Deployment](https://vercel.com)
- [Next.js Learning Path](https://nextjs.org/learn)

## 📄 License

This is a learning project. Feel free to use it for educational purposes.
