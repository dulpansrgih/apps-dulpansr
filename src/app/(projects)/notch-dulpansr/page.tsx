import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Command,
  LayoutDashboard,
  Music2,
  PanelsTopLeft,
  Sparkles,
  Wifi,
} from 'lucide-react';

const features = [
  {
    icon: PanelsTopLeft,
    title: 'Dynamic Notch',
    description:
      'Akses status, notifikasi, kontrol media, dan HUD langsung dari bagian atas layar.',
  },
  {
    icon: LayoutDashboard,
    title: 'Dock & Launchpad',
    description:
      'Atur aplikasi favorit, jendela aktif, dan pintasan dalam dock yang bisa disesuaikan.',
  },
  {
    icon: Wifi,
    title: 'Control Center',
    description:
      'Buka kontrol cepat dan pengaturan perangkat dari satu panel yang ringkas.',
  },
  {
    icon: CalendarDays,
    title: 'Desktop Widgets',
    description:
      'Tampilkan informasi dan widget pilihan di desktop sesuai alur kerja Anda.',
  },
];

export default function DulpansNotchPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.18),transparent_55%)]" />

      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke beranda
        </Link>
        <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
          DULPANS NOTCH
        </span>
      </nav>

      <section className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 md:grid-cols-[1fr_0.85fr] md:pb-32 md:pt-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/[0.07] px-3 py-1.5 text-xs font-medium text-sky-200">
            <Sparkles className="h-3.5 w-3.5" />
            Windows 10 / 11 · v0.2.6
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-7xl">
            Your desktop,
            <br />
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              in flow.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Sentuhan modern untuk Windows. Satukan Dynamic Island, dock, top bar,
            control center, dan widget dalam satu pengalaman desktop yang terasa
            lebih personal.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100"
            >
              Kenali fiturnya
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
            >
              Lihat pengalaman
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-600">
            Aplikasi desktop untuk Windows · Dibuat oleh Dulpansr
          </p>
        </div>

        <div
          id="experience"
          className="relative mx-auto w-full max-w-md scroll-mt-24"
        >
          <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-3 shadow-2xl shadow-blue-950/40">
            <div className="rounded-[1.5rem] border border-white/[0.08] bg-[#0b0e16] p-5 sm:p-6">
              <div className="mx-auto flex h-12 w-56 items-center justify-between rounded-b-2xl border border-white/10 bg-black px-5 shadow-lg shadow-black/40">
                <span className="flex items-center gap-2 text-xs font-medium text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  100%
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-white/20 bg-slate-800" />
                  <span className="text-[10px] text-slate-400">10:27</span>
                </span>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Good afternoon</p>
                  <p className="mt-1 text-lg font-semibold">Make it yours.</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                  <Command className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                  <CalendarDays className="h-4 w-4 text-violet-300" />
                  <p className="mt-5 text-xs text-slate-400">Today</p>
                  <p className="mt-1 text-sm font-semibold">Stay in rhythm</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                  <Music2 className="h-4 w-4 text-sky-300" />
                  <p className="mt-5 text-xs text-slate-400">Now playing</p>
                  <p className="mt-1 text-sm font-semibold">Your soundtrack</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                  <Wifi className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-medium">Everything at a glance</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    One calm place for your desktop
                  </p>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>
          <p className="relative mt-4 text-center text-xs text-slate-600">
            Concept preview · Dulpans Notch for Windows
          </p>
        </div>
      </section>

      <section
        id="features"
        className="relative scroll-mt-12 border-t border-white/[0.07] bg-white/[0.015] px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Satu desktop, banyak kemungkinan
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Hal penting, selalu dekat.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Dirancang agar informasi dan kontrol yang sering Anda gunakan
              terasa lebih mudah dijangkau.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:border-sky-300/20 hover:bg-white/[0.045]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/10 bg-sky-300/[0.07] text-sky-200">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-sky-400/[0.07] to-violet-400/[0.04] p-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-lg font-semibold">Dulpans Notch v0.2.6</p>
              <p className="mt-1 text-sm text-slate-400">
                Aplikasi desktop Windows dari Dulpansr.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10"
            >
              Kembali ke beranda
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.07] px-5 py-8 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Dulpansr · Dulpans Notch
      </footer>
    </main>
  );
}
