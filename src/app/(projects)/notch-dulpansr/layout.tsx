import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dulpans Notch — App Dulpansr',
  description:
    'Dynamic Island, Dock, Top Bar, Control Center, dan widget untuk Windows.',
};

export default function DulpansNotchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen bg-[#080b12] text-white">{children}</div>;
}
