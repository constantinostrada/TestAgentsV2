import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TestAgentsV2',
  description: 'A modern Next.js application built with TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
