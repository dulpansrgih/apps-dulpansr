import type { Metadata } from 'next';
import { LegalPage } from '../_components/legal-page';

export const metadata: Metadata = {
  title: 'Penafian — App Dulpansr',
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Penafian"
      updated="10 Desember 2026"
      intro="Informasi pada App Dulpansr disediakan sebagai pengenalan singkat terhadap layanan dan project."
      sections={[
        {
          heading: 'Informasi dan ketersediaan',
          paragraphs: [
            'Deskripsi, fitur, dan tampilan produk dapat berubah seiring pengembangan. Informasi pada halaman ini disediakan sebagaimana adanya dan tidak menjamin bahwa setiap layanan selalu tersedia tanpa gangguan.',
          ],
        },
        {
          heading: 'Layanan pihak ketiga',
          paragraphs: [
            'Tautan eksternal disediakan untuk kemudahan. App Dulpansr tidak bertanggung jawab atas isi, kebijakan, ketersediaan, atau perubahan pada situs pihak ketiga.',
          ],
        },
        {
          heading: 'Tidak ada nasihat profesional',
          paragraphs: [
            'Informasi di halaman ini bersifat umum dan bukan pengganti nasihat profesional yang disesuaikan dengan kebutuhan tertentu.',
          ],
        },
      ]}
    />
  );
}
