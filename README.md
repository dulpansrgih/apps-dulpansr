# Dulpansr

Landing page mandiri untuk Extension, Tray Windows, Drive Server, dan Dulpans
Notch. Tautan menuju layanan eksternal tetap mengarah ke situs aslinya.

## Menjalankan aplikasi

Gunakan Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Server development berjalan di `http://127.0.0.1:1010`.

## Routes

- `/` adalah halaman pilihan produk dengan pengaturan bahasa dan tema.
- `/notch-dulpansr` adalah landing page khusus untuk Dulpans Notch.
- `/privacy`, `/terms`, `/disclaimer`, `/cookies`, dan `/copyright` adalah halaman legal.

Halaman legal disimpan di `src/app/(legal)`. Tanda kurung membuat `(legal)` menjadi
route group Next.js, sehingga nama folder tidak muncul di URL.
