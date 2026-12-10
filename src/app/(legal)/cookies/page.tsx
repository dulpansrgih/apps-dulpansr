import type { Metadata } from 'next';
import { LegalPage } from '../_components/legal-page';

export const metadata: Metadata = {
  title: 'Kebijakan Cookie — App Dulpansr',
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Kebijakan Cookie"
      updated="10 Desember 2026"
      intro="Halaman App Dulpansr menggunakan penyimpanan browser secara terbatas untuk mengingat preferensi tampilan."
      sections={[
        {
          heading: 'Penyimpanan lokal',
          paragraphs: [
            'Pilihan tema terang atau gelap disimpan di localStorage pada perangkatmu. Halaman ini tidak menggunakan cookie untuk menyimpan preferensi tersebut.',
          ],
        },
        {
          heading: 'Layanan akun dan situs pihak ketiga',
          paragraphs: [
            'Saat kamu masuk ke layanan akun Dulpansr.co, SSO (Single Sign-On) dan cookie dapat digunakan untuk menghubungkan akses akun serta menjaga sesi masuk. Pengelolaan cookie pada layanan tersebut mengikuti kebijakan Dulpansr.co.',
            'Tautan ke layanan lain dapat membawa kamu ke situs yang menggunakan cookie atau teknologi serupa. Silakan periksa kebijakan cookie dari masing-masing penyedia.',
          ],
        },
        {
          heading: 'Mengelola preferensi',
          paragraphs: [
            'Kamu dapat menghapus data situs melalui pengaturan browser. Setelah data lokal dihapus, preferensi tema akan kembali ke pengaturan awal.',
          ],
        },
      ]}
    />
  );
}
