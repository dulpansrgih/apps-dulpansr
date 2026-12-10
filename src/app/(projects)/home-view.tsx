'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  HardDrive,
  KeyRound,
  Mail,
  Monitor,
  Moon,
  Pin,
  Puzzle,
  Sun,
  Wifi,
} from 'lucide-react';
import { Dukungan } from './dukungan';

type Language = 'id' | 'en';

const THEME_STORAGE_KEY = 'app-dulpansr-theme';

function subscribeToTheme(onChange: () => void) {
  window.addEventListener('app-dulpansr-theme-change', onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener('app-dulpansr-theme-change', onChange);
    window.removeEventListener('storage', onChange);
  };
}

function getThemeSnapshot() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

function getScrollSnapshot() {
  return window.scrollY > 12;
}

function getServerScrollSnapshot() {
  return false;
}

const translations = {
  id: {
    windows: 'WINDOWS 10 / 11  ·  V0.2.6',
    brandName: 'Dulpansr App',
    platformSupport: 'Platform yang didukung',
    platformWindows: 'WINDOWS 10 / 11',
    platformBrowser: 'CHROME · EDGE · BRAVE',
    platformAndroid: 'ANDROID 8+',
    introLead:
      'Jelajahi produk, pilih yang sesuai dengan perangkatmu, dan lihat panduan untuk memulai.',
    notchStory:
      'menambahkan pusat kontrol dan widget yang membuat desktop Windows terasa lebih personal.',
    trayStory:
      'membantu memantau jaringan, mengatur tugas, menyimpan catatan, dan menjaga fokus dari system tray.',
    extensionStory:
      'menghadirkan alat privasi serta produktivitas di Chrome, Edge, dan Brave.',
    driveStory:
      'menjadikan Android sebagai penyimpanan pribadi yang bisa diakses lewat web atau WebDAV.',
    licensingSummary:
      'Daftar atau masuk ke akun Dulpansr.co untuk membuka Dashboard dan mengelola lisensi. Sinkronisasi Tray Windows memerlukan lisensi aktif; key diperoleh melalui admin.',
    accountSummary:
      'Layanan akun menggunakan SSO (Single Sign-On), dengan cookie untuk menjaga sesi masuk. Preferensi tema beranda ini disimpan secara lokal di browser.',
    contactEyebrow: 'BANTUAN & INFORMASI',
    contactTitle: 'Ada yang ingin kamu pastikan dulu?',
    contactBody:
      'Tanyakan tentang fungsi aplikasi, panduan instalasi, atau kendala akses. Kami akan membantu mengarahkanmu ke informasi dan langkah yang sesuai.',
    contactAction: 'Hubungi Dulpansr',
    pinned: 'PINNED · PROJECT UNGGULAN',
    notchTitle: 'Dulpans Notch',
    notchDescription:
      'Satukan Dynamic Notch, Dock, Top Bar, Control Center, dan widget untuk pengalaman desktop Windows yang lebih personal.',
    notchMeta: 'Windows 10 / 11 · cek fitur dan info rilis di halaman produk.',
    productDetails: 'Lihat detail produk',
    peek: 'Tampilan sekilas',
    services: 'Produk untuk tiap perangkat',
    servicesEyebrow: 'JELAJAHI EKOSISTEM',
    servicesIntro:
      'Pilih produk sesuai perangkatmu. Informasi platform dan cara memulai tersedia di setiap kartu.',
    swipeHint: 'GESER UNTUK LIHAT LAINNYA',
    extension: 'Extension',
    extensionPlatform: 'CHROME · EDGE · BRAVE',
    extensionDescription:
      'Kumpulan ekstensi untuk fokus browsing, privasi, Google Workspace, dan akses katalog Exprem.',
    extensionInstall:
      'Atur fitur, unduh paket .zip, ekstrak, lalu muat lewat Developer mode di browser.',
    extensionAction: 'Panduan & instalasi',
    tray: 'Tray Windows',
    trayPlatform: 'WINDOWS 10 / 11 · X64',
    trayDescription:
      'Pantau jaringan, susun tugas, simpan catatan, dan atur sesi fokus langsung dari Windows tray.',
    trayInstall:
      'Aplikasi berjalan sebagai executable mandiri x64, bukan installer MSI. Cek status rilis dan panduan di halaman proyek.',
    trayAction: 'Lihat Tray Windows',
    drive: 'Drive Server',
    drivePlatform: 'ANDROID 8+ · WEB · WEBDAV',
    driveDescription:
      'Jadikan Android sebagai penyimpanan pribadi, lalu kelola file melalui browser atau aplikasi WebDAV.',
    driveInstall:
      'Pasang APK, pilih penyimpanan, atur Vault, lalu mulai server. APK terbaru adalah build uji/debug, belum dari Play Store.',
    docs: 'Dokumentasi',
    download: 'Rilis APK (build uji)',
    dashboard: 'Dashboard',
    legal: 'INFORMASI',
    privacy: 'Privasi',
    terms: 'Syarat & Ketentuan',
    disclaimer: 'Penafian',
    cookies: 'Cookie',
    copyright: 'Hak Cipta',
    credit: 'Dibuat dengan perhatian oleh Dulpansr.',
    language: 'Bahasa',
    theme: 'Tema',
    light: 'Terang',
    dark: 'Gelap',
  },
  en: {
    windows: 'WINDOWS 10 / 11  ·  V0.2.6',
    brandName: 'Dulpansr App',
    platformSupport: 'Supported platforms',
    platformWindows: 'WINDOWS 10 / 11',
    platformBrowser: 'CHROME · EDGE · BRAVE',
    platformAndroid: 'ANDROID 8+',
    introLead:
      'Explore the products, choose one for your device, and find its getting-started guide.',
    notchStory:
      'brings a control center and widgets to make your Windows desktop more personal.',
    trayStory:
      'helps monitor network activity, organize tasks, keep notes, and stay focused from the system tray.',
    extensionStory:
      'brings privacy and productivity tools to Chrome, Edge, and Brave.',
    driveStory:
      'turns Android into personal storage accessible through the web or WebDAV.',
    licensingSummary:
      'Register or sign in to your Dulpansr.co account to open the Dashboard and manage licenses. Tray Windows sync requires an active license; keys are issued by an admin.',
    accountSummary:
      'Account services use SSO (Single Sign-On), with cookies to maintain sign-in sessions. This homepage stores its theme preference locally in your browser.',
    contactEyebrow: 'HELP & INFORMATION',
    contactTitle: 'Need help deciding where to start?',
    contactBody:
      'Ask about product features, installation guidance, or account access. We will point you to the right information and next steps.',
    contactAction: 'Contact Dulpansr',
    pinned: 'PINNED · FEATURED PROJECT',
    notchTitle: 'Dulpans Notch',
    notchDescription:
      'Bring Dynamic Notch, Dock, Top Bar, Control Center, and widgets together for a more personal Windows desktop.',
    notchMeta: 'Windows 10 / 11 · see features and release details on the product page.',
    productDetails: 'Explore product',
    peek: 'A quick look',
    services: 'A product for every device',
    servicesEyebrow: 'EXPLORE THE ECOSYSTEM',
    servicesIntro:
      'Choose a product for your device. Platform details and getting-started guidance are included with each.',
    swipeHint: 'SWIPE TO EXPLORE',
    extension: 'Extension',
    extensionPlatform: 'CHROME · EDGE · BRAVE',
    extensionDescription:
      'A collection of extensions for focused browsing, privacy, Google Workspace, and the Exprem catalog.',
    extensionInstall:
      'Customize features, download the .zip package, extract it, then load it through browser Developer mode.',
    extensionAction: 'Guide & installation',
    tray: 'Tray Windows',
    trayPlatform: 'WINDOWS 10 / 11 · X64',
    trayDescription:
      'Monitor network activity, organize tasks, save notes, and focus directly from the Windows tray.',
    trayInstall:
      'Runs as a standalone x64 executable, not an MSI installer. Check release status and guidance on the project page.',
    trayAction: 'Visit project page',
    drive: 'Drive Server',
    drivePlatform: 'ANDROID 8+ · WEB · WEBDAV',
    driveDescription:
      'Turn Android into personal storage, then manage files through a browser or a WebDAV app.',
    driveInstall:
      'Install the APK, choose storage, configure Vault, then start the server. The latest APK is a debug/test build, not a Play Store release.',
    docs: 'Documentation',
    download: 'APK release (test build)',
    dashboard: 'Dashboard',
    legal: 'INFORMATION',
    privacy: 'Privacy',
    terms: 'Terms',
    disclaimer: 'Disclaimer',
    cookies: 'Cookies',
    copyright: 'Copyright',
    credit: 'Made with care by Dulpansr.',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
  },
} as const;

const legalLinks = [
  { href: '/privacy', key: 'privacy' },
  { href: '/terms', key: 'terms' },
  { href: '/disclaimer', key: 'disclaimer' },
  { href: '/cookies', key: 'cookies' },
  { href: '/copyright', key: 'copyright' },
] as const;

export function HomeView() {
  const [language, setLanguage] = useState<Language>('id');
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const hasScrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrollSnapshot,
    getServerScrollSnapshot,
  );
  const copy = translations[language];
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className="home-page relative min-h-screen bg-[#f5f7fb] text-slate-900 transition-colors duration-300 dark:bg-[#0b1019] dark:text-slate-100">
      <header
        className={`sticky top-0 z-30 mx-auto w-full max-w-6xl px-5 transition-all duration-300 sm:px-8 ${
          hasScrolled
            ? 'bg-transparent backdrop-blur-md dark:bg-transparent'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div
          className={`flex h-16 items-center justify-between gap-4 border-b transition-colors duration-300 ${
            hasScrolled
              ? 'border-slate-200/70 dark:border-white/10'
              : 'border-transparent'
          }`}
        >
          <Link href="/" className="inline-flex items-center gap-3" aria-label="App Dulpansr">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#101b2c] text-white shadow-sm dark:bg-white dark:text-[#101b2c]">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                <path
                  d="M6.5 5.5h5.2a6.5 6.5 0 1 1 0 13H6.5z"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d="M10 9.5h2a2.5 2.5 0 1 1 0 5h-2"
                  fill="none"
                  stroke="#3b82f6"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              App Dulpansr
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <div
              aria-label={copy.language}
              className="flex h-9 items-center rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <button
                type="button"
                aria-pressed={language === 'id'}
                onClick={() => setLanguage('id')}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                  language === 'id'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                aria-pressed={language === 'en'}
                onClick={() => setLanguage('en')}
                className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                  language === 'en'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              aria-label={`${copy.theme}: ${darkMode ? copy.dark : copy.light}`}
              aria-pressed={darkMode}
              onClick={() => {
                window.localStorage.setItem(
                  THEME_STORAGE_KEY,
                  darkMode ? 'light' : 'dark',
                );
                window.dispatchEvent(new Event('app-dulpansr-theme-change'));
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-blue-200"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-6xl flex-col px-5 sm:px-8">
        <section className="home-narrative mx-auto w-full max-w-5xl pb-9 pt-10 sm:pb-12 sm:pt-16">
          <div className="home-platform-notes-wrap relative mb-5">
            <div
              role="region"
              className="home-platform-notes flex w-full flex-nowrap gap-2 overflow-x-auto overscroll-x-contain pb-2 touch-pan-x"
              aria-label={copy.platformSupport}
              tabIndex={0}
            >
              {[copy.platformWindows, copy.platformBrowser, copy.platformAndroid].map(
                (platform) => (
                  <span
                    key={platform}
                    className="home-platform-note inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 text-[9px] font-bold tracking-[0.12em] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    <span className="home-platform-dot h-1.5 w-1.5 rounded-full bg-blue-500" />
                    {platform}
                  </span>
                ),
              )}
            </div>
            <span
              aria-hidden="true"
              className="home-platform-scroll-hint pointer-events-none absolute right-0 top-1/2 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-blue-700 shadow-sm dark:border-white/10 dark:bg-[#111a27]/95 dark:text-blue-300"
            >
              <ArrowRight className="home-swipe-arrow h-3.5 w-3.5" />
            </span>
          </div>
          <h1 className="mb-4 max-w-4xl">
            <span className="home-brand-wordmark block font-display text-[2.4rem] font-semibold leading-tight tracking-tight sm:text-5xl">
              {copy.brandName}
            </span>
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-700 dark:text-slate-300 sm:text-lg sm:leading-8">
            {copy.introLead}
          </p>
          <div className="home-product-narrative mt-5 max-w-4xl space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
            <p>
              <strong className="home-copy-highlight">{copy.notchTitle}</strong>{' '}
              {copy.notchStory}{' '}
              <strong className="home-copy-highlight">{copy.tray}</strong>{' '}
              {copy.trayStory}
            </p>
            <p>
              <strong className="home-copy-highlight">{copy.extension}</strong>{' '}
              {copy.extensionStory}{' '}
              <strong className="home-copy-highlight">{copy.drive}</strong>{' '}
              {copy.driveStory}
            </p>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
            {copy.licensingSummary}
          </p>
          <p className="mt-2 max-w-4xl text-xs leading-5 text-slate-500 dark:text-slate-500 sm:text-sm sm:leading-6">
            {copy.accountSummary}
          </p>
          <div className="home-action-group mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.dulpansr.co/dashboard/lisensi"
                target="_blank"
                rel="noopener noreferrer"
                className="home-cta home-cta-primary home-dashboard-cta group"
              >
                <KeyRound className="h-4 w-4" />
                {copy.dashboard}
                <ArrowUpRight className="home-product-link-icon h-4 w-4" />
              </a>
              <Dukungan language={language} />
            </div>
          </div>
        </section>

        <Link
          href="/notch-dulpansr"
          aria-label={copy.notchTitle}
          className="home-featured-card home-card-reveal home-reveal-delay-1 relative block isolate overflow-hidden rounded-[1.75rem] bg-[#101b2c] text-white shadow-[0_24px_70px_rgba(15,35,65,0.16)]"
        >
          <div
            aria-hidden="true"
            className="home-orbit pointer-events-none absolute -right-32 -top-56 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/[0.07] sm:-right-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-40 -z-10 h-[27rem] w-[27rem] rounded-full border border-white/[0.07]"
          />
          <div className="grid min-h-[23rem] md:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col items-start p-5 sm:p-8 lg:p-10">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-200">
                <Pin className="h-3 w-3 -rotate-45" />
                {copy.pinned}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                <Monitor className="h-3.5 w-3.5 text-blue-300" />
                {copy.windows}
              </span>
              <h2 className="font-display mt-1 text-4xl font-medium tracking-[-0.035em] sm:text-5xl">
                {copy.notchTitle}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                {copy.notchDescription}
              </p>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                <p className="text-[11px] text-slate-500">{copy.notchMeta}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200">
                  {copy.productDetails}
                  <ArrowUpRight className="home-product-link-icon h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="relative flex min-h-56 items-center justify-center overflow-hidden border-t border-white/[0.08] bg-gradient-to-br from-[#1a2a42] to-[#101a29] p-5 sm:min-h-64 sm:p-8 md:border-l md:border-t-0">
              <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="home-float relative w-full max-w-md rounded-2xl border border-white/[0.13] bg-[#0a101a]/90 p-3 shadow-2xl shadow-black/30">
                <div className="mx-auto -mt-3 flex h-9 w-40 items-center justify-between rounded-b-xl border border-white/10 bg-black px-4">
                  <span className="flex items-center gap-1.5 text-[9px] font-medium text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    82%
                  </span>
                  <span className="h-1 w-8 rounded-full bg-white/15" />
                  <span className="font-mono text-[9px] text-slate-400">10:27</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 p-2 pt-5">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.045] p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-200">
                      <Wifi className="h-4 w-4" />
                    </span>
                    <p className="mt-5 text-[10px] font-medium text-slate-400">CONTROL CENTER</p>
                    <div className="mt-2 h-1.5 w-20 rounded-full bg-white/20" />
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.045] p-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-400/10 text-violet-200">
                      <Monitor className="h-4 w-4" />
                    </span>
                    <p className="mt-5 text-[10px] font-medium text-slate-400">DESKTOP WIDGETS</p>
                    <div className="mt-2 h-1.5 w-16 rounded-full bg-white/20" />
                  </div>
                </div>
                <div className="mx-auto mt-1 flex h-10 w-52 items-center justify-center gap-2 rounded-t-xl border border-white/10 bg-white/[0.06]">
                  <span className="h-5 w-5 rounded-md bg-white/25" />
                  <span className="h-5 w-5 rounded-md bg-white/15" />
                  <span className="h-5 w-5 rounded-md bg-white/25" />
                  <span className="h-5 w-5 rounded-md bg-white/15" />
                  <span className="ml-1 h-5 w-px bg-white/15" />
                  <span className="h-5 w-5 rounded-md bg-white/15" />
                </div>
              </div>
              <span className="absolute bottom-5 right-6 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                {copy.peek}
              </span>
            </div>
          </div>
        </Link>

        <section
          aria-label={copy.services}
          className="home-reveal home-reveal-delay-2 pb-10 pt-10 sm:pt-14"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                {copy.servicesEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {copy.services}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
                {copy.servicesIntro}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="shrink-0 text-xs font-mono text-slate-400">
                02 — 04
              </span>
              <span className="home-swipe-hint inline-flex items-center gap-2 text-[9px] font-bold tracking-[0.12em] text-blue-700 dark:text-blue-300 sm:hidden">
                {copy.swipeHint}
                <ArrowRight className="home-swipe-arrow h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="home-project-carousel -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-4 touch-pan-x sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3">
            <article className="home-service-card group flex min-h-[24rem] w-[84vw] min-w-[17rem] max-w-[23rem] shrink-0 snap-start flex-col rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.035] sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink sm:snap-none sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="project-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-700 dark:border-violet-300/10 dark:bg-violet-300/[0.08] dark:text-violet-300">
                  <Puzzle className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-slate-500 dark:border-white/10 dark:text-slate-400">
                  {copy.extensionPlatform}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{copy.extension}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {copy.extensionDescription}
              </p>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500 dark:border-white/[0.08] dark:text-slate-500">
                {copy.extensionInstall}
              </p>
              <a
                href="https://www.dulpansr.co/extension"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-blue-700 dark:text-blue-300"
              >
                {copy.extensionAction}
                <ArrowUpRight className="home-product-link-icon h-4 w-4" />
              </a>
            </article>

            <article className="home-service-card group flex min-h-[24rem] w-[84vw] min-w-[17rem] max-w-[23rem] shrink-0 snap-start flex-col rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.035] sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink sm:snap-none sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="project-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-700 dark:border-cyan-300/10 dark:bg-cyan-300/[0.08] dark:text-cyan-300">
                  <Monitor className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-slate-500 dark:border-white/10 dark:text-slate-400">
                  {copy.trayPlatform}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{copy.tray}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {copy.trayDescription}
              </p>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500 dark:border-white/[0.08] dark:text-slate-500">
                {copy.trayInstall}
              </p>
              <a
                href="https://wn.dulpansr.co"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-blue-700 dark:text-blue-300"
              >
                {copy.trayAction}
                <ArrowUpRight className="home-product-link-icon h-4 w-4" />
              </a>
            </article>

            <article className="home-service-card group flex min-h-[24rem] w-[84vw] min-w-[17rem] max-w-[23rem] shrink-0 snap-start flex-col rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.035] sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink sm:snap-none sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="project-icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-700 dark:border-indigo-300/10 dark:bg-indigo-300/[0.08] dark:text-indigo-300">
                  <HardDrive className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-slate-500 dark:border-white/10 dark:text-slate-400">
                  {copy.drivePlatform}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{copy.drive}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {copy.driveDescription}
              </p>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500 dark:border-white/[0.08] dark:text-slate-500">
                {copy.driveInstall}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                <a
                  href="https://drive.dulpansr.co/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300"
                >
                  {copy.docs}
                  <ArrowUpRight className="home-product-link-icon h-4 w-4" />
                </a>
                <a
                  href="https://github.com/dulpansrgih/drive-dulpansr/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-300"
                >
                  <Download className="h-4 w-4" />
                  {copy.download}
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="home-contact-panel mb-10 grid gap-5 rounded-[1.5rem] border border-slate-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.035] sm:mb-14 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
              {copy.contactEyebrow}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {copy.contactTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              {copy.contactBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.dulpansr.co/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="home-cta home-cta-primary group"
            >
              <Mail className="h-4 w-4" />
              {copy.contactAction}
              <ArrowUpRight className="home-product-link-icon h-4 w-4" />
            </a>
          </div>
        </section>

        <footer className="mt-auto border-t border-slate-200 py-6 dark:border-white/10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                {copy.legal}
              </p>
              <nav aria-label={copy.legal} className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {legalLinks.map(({ href, key }) => (
                  <Link
                    key={href}
                    href={href}
                    className="text-xs text-slate-500 transition hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                  >
                    {copy[key]}
                  </Link>
                ))}
              </nav>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} App Dulpansr · {copy.credit}
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
