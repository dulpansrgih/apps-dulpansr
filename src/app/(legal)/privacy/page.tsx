import type { Metadata } from 'next';
import { LegalPage } from '../_components/legal-page';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — App Dulpansr',
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      updated="10 Desember 2026"
      intro="Kebijakan ini menjelaskan bagaimana App Dulpansr menangani informasi saat kamu mengunjungi halaman pilihan layanan dan project."
      sections={[
        {
          heading: 'Informasi yang diproses',
          paragraphs: [
            'Halaman App Dulpansr berfungsi sebagai halaman informasi dan tautan. Halaman ini tidak meminta kamu membuat akun atau mengirimkan data pribadi.',
            'Penyedia hosting dapat memproses data teknis dasar seperti alamat IP, informasi browser, dan waktu permintaan untuk mengirimkan halaman serta menjaga keamanan layanan.',
          ],
        },
        {
          heading: 'Preferensi tampilan',
          paragraphs: [
            'Pilihan bahasa dan tema terang atau gelap disimpan secara lokal di browser perangkatmu agar preferensi tersebut dapat digunakan kembali. Informasi ini tidak dikirim ke App Dulpansr.',
          ],
        },
        {
          heading: 'Layanan pihak ketiga',
          paragraphs: [
            'Tautan menuju Extension, Tray Windows, Drive Server, GitHub, dan layanan lainnya akan membuka situs terkait. Saat kamu berpindah ke situs tersebut, kebijakan privasi dan praktik pengelolaan datanya mengikuti penyedia masing-masing.',
            'Untuk layanan akun Dulpansr.co, SSO (Single Sign-On) digunakan untuk akses akun dan cookie dapat membantu menjaga sesi masuk. Detail pemrosesan data akun mengikuti kebijakan privasi Dulpansr.co.',
          ],
        },
        {
          heading: 'Perubahan kebijakan',
          paragraphs: [
            'Kebijakan ini dapat diperbarui jika halaman atau layanan berubah. Versi terbaru akan ditampilkan di halaman ini beserta tanggal pembaruannya.',
          ],
        },
      ]}
    />
  );
}
