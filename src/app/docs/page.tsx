import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Documentation
            </h1>
            <p className="text-xl text-gray-600">
              Learn how to use and extend TestAgentsV2
            </p>
          </div>

          <div className="grid gap-8 mb-8">
            <Card
              title="🚀 Getting Started"
              description="Learn the basics of setting up and running your TestAgentsV2 application."
            >
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Quick Start</h4>
                <div className="bg-gray-100 rounded p-4 font-mono text-sm">
                  <div>npm install</div>
                  <div>npm run dev</div>
                </div>
                <p className="text-sm text-gray-600">
                  Open http://localhost:3000 to view your application
                </p>
              </div>
            </Card>

            <Card
              title="📁 Project Structure"
              description="Understand the organization of files and directories in your project."
            >
              <div className="bg-gray-100 rounded p-4 font-mono text-sm">
                <div>src/</div>
                <div>&nbsp;&nbsp;├── app/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;# Next.js App Router</div>
                <div>&nbsp;&nbsp;├── components/&nbsp;&nbsp;&nbsp;# Reusable components</div>
                <div>&nbsp;&nbsp;├── lib/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;# Utility functions</div>
                <div>&nbsp;&nbsp;└── types/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;# TypeScript definitions</div>
              </div>
            </Card>

            <Card
              title="🔧 Development"
              description="Guidelines and best practices for developing with this stack."
            >
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Code Quality</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Use the built-in linting and formatting tools:
                  </p>
                  <div className="bg-gray-100 rounded p-4 font-mono text-sm space-y-1">
                    <div>npm run lint:fix</div>
                    <div>npm run format</div>
                    <div>npm run type-check</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Path Aliases</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Use clean import paths with configured aliases:
                  </p>
                  <div className="bg-gray-100 rounded p-4 font-mono text-sm">
                    <div>import Button from &apos;@/components/ui/Button&apos;</div>
                    <div>import {'{ cn }'} from &apos;@/lib/utils&apos;</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card
              title="🎨 Styling"
              description="Information about the styling system and customization options."
            >
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  This project is configured with Tailwind CSS for utility-first styling. 
                  The configuration includes custom color schemes, animations, and responsive design utilities.
                </p>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Custom CSS Variables</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Extend the color system using CSS variables in your global styles:
                  </p>
                  <div className="bg-gray-100 rounded p-4 font-mono text-sm">
                    <div>:root {'{'}
                    <br />&nbsp;&nbsp;--primary: 210 100% 50%;
                    <br />&nbsp;&nbsp;--secondary: 220 14% 96%;
                    <br />{'}'}</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center">
            <Button href="/" variant="outline">
              ← Back to Home
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}