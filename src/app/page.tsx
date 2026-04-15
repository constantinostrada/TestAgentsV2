import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to{' '}
            <span className="text-blue-600">TestAgentsV2</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            A modern, production-ready Next.js application built with TypeScript.
            Get started by editing{' '}
            <code className="bg-gray-100 px-2 py-1 rounded font-mono text-sm">
              src/app/page.tsx
            </code>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card
              title="⚡ Next.js 14"
              description="Built with the latest Next.js features including App Router and Server Components."
            />
            <Card
              title="🔷 TypeScript"
              description="Fully typed codebase for better developer experience and fewer runtime errors."
            />
            <Card
              title="🎨 Modern Styling"
              description="Ready for Tailwind CSS integration with clean, responsive design patterns."
            />
            <Card
              title="📏 Code Quality"
              description="ESLint and Prettier configured for consistent, high-quality code."
            />
            <Card
              title="🔧 Developer Tools"
              description="Hot reload, type checking, and path aliases for efficient development."
            />
            <Card
              title="🚀 Production Ready"
              description="Optimized build configuration and deployment-ready setup."
            />
          </div>

          <div className="space-x-4">
            <Button href="/docs" variant="primary">
              Get Started
            </Button>
            <Button 
              href="https://github.com" 
              variant="secondary"
              external
            >
              View on GitHub
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}