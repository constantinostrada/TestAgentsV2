import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Card className="max-w-md w-full text-center" variant="elevated">
        <div className="text-6xl mb-6">🔍</div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        
        <p className="text-gray-600 mb-6">
          The page you're looking for doesn't exist. It might have been moved, 
          deleted, or you entered the wrong URL.
        </p>
        
        <div className="space-y-4">
          <Button href="/" variant="primary" className="w-full">
            Go Home
          </Button>
          
          <Button href="/docs" variant="outline" className="w-full">
            View Documentation
          </Button>
        </div>
      </Card>
    </div>
  );
}