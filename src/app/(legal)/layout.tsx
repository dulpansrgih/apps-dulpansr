import Link from 'next/link';

const links = [
  { href: '/privacy', label: 'Privasi' },
  { href: '/terms', label: 'Syarat & Ketentuan' },
  { href: '/disclaimer', label: 'Penafian' },
  { href: '/cookies', label: 'Cookie' },
  { href: '/copyright', label: 'Hak Cipta' },
];

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900 dark:bg-[#0b1019] dark:text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 sm:px-8">
        <header className="flex items-center justify-between border-b border-slate-200 py-5 dark:border-white/10">
          <Link href="/" className="text-sm font-bold tracking-wide">
            App Dulpansr
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-slate-500 transition hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
          >
            Kembali ke beranda
          </Link>
        </header>

        <main className="flex-1 py-12 sm:py-16">{children}</main>

        <footer className="border-t border-slate-200 py-6 dark:border-white/10">
          <nav aria-label="Dokumen legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs text-slate-500 transition hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} App Dulpansr
          </p>
        </footer>
      </div>
    </div>
  );
}
