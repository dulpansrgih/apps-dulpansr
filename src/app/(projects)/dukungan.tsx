'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Heart, QrCode, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { donationConfig } from '../../lib/donate';

interface DukunganProps {
  language: 'id' | 'en';
}

const translations = {
  id: {
    button: 'Dukung Dulpansr',
    title: 'Dukungan sukarela',
    intro:
      'Jika Anda berkenan, dukungan sukarela dapat disampaikan lewat QRIS berikut. Tidak ada kewajiban untuk memberi dukungan.',
    scanTitle: 'Kode QRIS (opsional)',
    scanQris: 'Kode ini dapat dipindai melalui aplikasi pembayaran yang mendukung QRIS.',
    confirmation:
      'Anda dapat mengonfirmasi dukungan Anda kepada kami melalui',
    anonymous:
      'Untuk mengirim pesan tanpa identitas, pilih “Kirim Ide / Anonim”, lalu “Anonymous Message”.',
    unavailable:
      'Metode dukungan belum tersedia. Silakan hubungi Dulpansr melalui',
    contact: 'chat ini',
    close: 'Tutup',
  },
  en: {
    button: 'Support Dulpansr',
    title: 'Voluntary support',
    intro:
      'If you wish, you can offer voluntary support through QRIS below. There is no obligation to contribute.',
    scanTitle: 'QRIS code (optional)',
    scanQris: 'This code can be scanned with a payment app that supports QRIS.',
    confirmation: 'You can confirm your support with us through',
    anonymous:
      'To send a message without identifying yourself, choose “Kirim Ide / Anonim”, then “Anonymous Message”.',
    unavailable:
      'Support is not available yet. Please contact Dulpansr through',
    contact: 'this chat',
    close: 'Close',
  },
} as const;

const qrBrandMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#101b2c"/><path d="M17 13h15a19 19 0 1 1 0 38H17z" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/><path d="M28 24h4a8 8 0 1 1 0 16h-4" fill="none" stroke="#60a5fa" stroke-linecap="round" stroke-width="5"/></svg>',
)}`;

export function Dukungan({ language }: DukunganProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copy = translations[language];
  const qrisPayload = donationConfig.qris.trim();
  const hasDonationMethods = Boolean(qrisPayload);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="home-cta home-cta-support group"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-600 transition-colors group-hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:group-hover:bg-rose-400/25">
          <Heart className="home-support-heart h-4 w-4 transition-transform group-hover:scale-110" />
        </span>
        <span>{copy.button}</span>
        <ArrowRight className="ml-1 h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 dark:text-slate-500" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="donation-title"
        onClose={() => setIsOpen(false)}
        className="donation-dialog m-auto max-h-[min(90vh,52rem)] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-[0_24px_70px_rgba(2,6,23,0.22)] dark:border-white/10 dark:bg-[#111a27] dark:text-slate-100"
      >
        <div className="border-b border-slate-200 px-5 py-5 dark:border-white/10 sm:px-6">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={copy.close}
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2">
            <h2
              id="donation-title"
              className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {copy.title}
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
              {copy.intro}
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {hasDonationMethods ? (
            <>
              <section className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-5 text-center dark:border-white/10 dark:bg-white/[0.03] sm:px-5">
                <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  <QrCode className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                  {copy.scanTitle}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {copy.scanQris}
                </p>
                <div className="home-qr-frame mt-4 rounded-lg border border-slate-200 bg-white p-2 dark:border-white/10">
                  <QRCodeSVG
                    value={qrisPayload}
                    size={184}
                    level="H"
                    marginSize={4}
                    title="QRIS Dulpansr"
                    imageSettings={{
                      src: qrBrandMark,
                      width: 40,
                      height: 40,
                      excavate: true,
                    }}
                  />
                </div>
              </section>
              <div className="mt-4 rounded-xl border border-slate-200 px-4 py-3.5 text-sm leading-6 dark:border-white/10">
                <p className="text-slate-700 dark:text-slate-300">
                  {copy.confirmation}{' '}
                  <a
                    href="https://www.dulpansr.co/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200"
                  >
                    {copy.contact}
                  </a>
                  .
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {copy.anonymous}
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm leading-6 text-slate-600 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-400">
              {copy.unavailable}{' '}
              <a
                href="https://www.dulpansr.co/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 dark:text-blue-300"
              >
                {copy.contact}
              </a>
              .
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
