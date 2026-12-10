import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'App Dulpansr',
  description:
    'Jelajahi Extension, Tray Windows, Drive Server, dan project Dulpans Notch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
