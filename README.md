# REDBOX OFFICIAL

## Ganti foto tanpa layanan CMS berbayar

Foto disimpan di repository GitHub. Setelah repository dihubungkan ke Cloudflare Pages, perubahan yang di-commit akan membangun ulang situs secara otomatis. Tidak perlu VPS atau kartu kredit untuk alur ini.

### Foto utama

Ganti file di `public/assets/images/` dengan nama yang sama:

- `hero.jpg` — foto halaman utama dan bagian pengenalan.
- `about.jpg` — foto bagian filosofi.
- `short-sleeve.jpg`, `long-sleeve.jpg`, `polo.jpg`, `pants.jpg`, `collections.jpg` — foto koleksi.

Untuk Lookbook, unggah foto ke `public/assets/images/lookbook/`, lalu tambahkan datanya di `src/data/editorial.js`.
Untuk Campaign, unggah foto ke `public/assets/images/campaign/`, lalu tambahkan entri dengan `image`, `imageAlt`, `year`, `title`, dan `description` di file yang sama.

### Hubungkan ke GitHub dan Cloudflare Pages

1. Buat repository GitHub dan masukkan file project ini.
2. Di Cloudflare, buat project Pages dari repository tersebut.
3. Isi build command `npm run build` dan output directory `dist`.
4. Setelah deploy berhasil, hubungkan domain di pengaturan Pages.
5. Untuk mengganti foto nanti, buka repository di GitHub, unggah foto pengganti dengan nama yang sama (atau edit `src/data/editorial.js` untuk Lookbook/Campaign), lalu commit perubahan. Cloudflare Pages akan deploy ulang otomatis.

Jika situs masih di-deploy dengan cara unggah folder `dist` manual, perubahan dari GitHub tidak akan tampil otomatis sampai repository dihubungkan ke Pages atau folder `dist` diunggah ulang.
