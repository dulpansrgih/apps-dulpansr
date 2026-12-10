import type { Metadata } from 'next';
import { LegalPage } from '../_components/legal-page';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan — App Dulpansr',
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      updated="10 Desember 2026"
      intro="Dengan menggunakan App Dulpansr, kamu menyetujui ketentuan penggunaan halaman informasi dan tautan layanan berikut."
      sections={[
        {
          heading: 'Penggunaan halaman',
          paragraphs: [
            'Gunakan halaman ini secara wajar dan sesuai hukum. Jangan mencoba mengganggu, merusak, atau mengakses sistem dan layanan tanpa izin.',
          ],
        },
        {
          heading: 'Layanan dan tautan eksternal',
          paragraphs: [
            'App Dulpansr menyediakan informasi singkat dan tautan menuju produk yang dikelola di situs terpisah. Ketersediaan, fitur, dan ketentuan penggunaan produk tersebut dapat berubah.',
            'Penggunaan layanan pihak ketiga tunduk pada ketentuan penyedia masing-masing. App Dulpansr tidak mengendalikan layanan eksternal tersebut.',
          ],
        },
        {
          heading: 'Perubahan',
          paragraphs: [
            'Kami dapat mengubah halaman, tautan, atau ketentuan ini sewaktu-waktu. Perubahan berlaku saat dipublikasikan di halaman ini.',
          ],
        },
      ]}
    />
  );
}
