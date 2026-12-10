import type { Metadata } from 'next';
import { LegalPage } from '../_components/legal-page';

export const metadata: Metadata = {
  title: 'Hak Cipta — App Dulpansr',
};

export default function CopyrightPage() {
  return (
    <LegalPage
      title="Hak Cipta & Merek"
      updated="10 Desember 2026"
      intro="App Dulpansr menjadi pintu masuk menuju produk dan project digital yang dibuat atau dikelola oleh Dulpansr."
      sections={[
        {
          heading: 'Kepemilikan konten',
          paragraphs: [
            'Nama, logo, desain, teks, dan materi produk yang ditampilkan di halaman ini dimiliki oleh Dulpansr atau digunakan dengan izin, kecuali dinyatakan lain.',
            'Nama dan merek pihak ketiga tetap menjadi milik pemegang hak masing-masing. Penyebutan produk atau layanan pihak ketiga tidak berarti adanya dukungan atau afiliasi, kecuali dinyatakan secara jelas.',
          ],
        },
        {
          heading: 'Penggunaan materi',
          paragraphs: [
            'Jangan menyalin, mengubah, mendistribusikan, atau menggunakan materi App Dulpansr untuk tujuan komersial tanpa izin dari pemegang hak yang bersangkutan.',
          ],
        },
        {
          heading: 'Pertanyaan hak cipta',
          paragraphs: [
            'Untuk pertanyaan mengenai penggunaan materi, hubungi Dulpansr melalui kanal kontak resmi yang tersedia di situs Dulpansr.',
          ],
        },
      ]}
    />
  );
}
