# TestAgentsV2

A modern, production-ready Next.js application built with TypeScript.

## Features

- ⚡ **Next.js 14** with App Router
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling (ready to configure)
- 📏 **ESLint** for code linting
- 💅 **Prettier** for code formatting
- 🔧 **Path aliases** for clean imports

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint and fix issues automatically
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
├── src/
│   ├── app/           # Next.js App Router pages
│   ├── components/    # Reusable React components
│   ├── lib/          # Utility functions and configurations
│   └── types/        # TypeScript type definitions
├── public/           # Static files
├── .eslintrc.json   # ESLint configuration
├── .prettierrc      # Prettier configuration
├── next.config.js   # Next.js configuration
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json    # TypeScript configuration
```

## Development Guidelines

### Code Style

This project uses ESLint and Prettier for consistent code style. Run the following commands to maintain code quality:

```bash
npm run lint:fix
npm run format
```

### Type Safety

All code should be written in TypeScript with proper type definitions. The project is configured with strict TypeScript settings.

### Import Paths

Use path aliases for cleaner imports:

```typescript
// ✅ Good
import { Button } from '@/components/ui/Button';
import { utils } from '@/lib/utils';

// ❌ Avoid
import { Button } from '../../../components/ui/Button';
```

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - learn about TypeScript
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS

## License

This project is licensed under the MIT License.