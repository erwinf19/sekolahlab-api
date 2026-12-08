# SekolahLab API

API dummy bertema sekolah untuk latihan frontend. Express + Netlify Functions, dengan file JSON lokal tanpa database.

## Status sesi 3

34 endpoint sudah diimplementasikan dan diuji melalui handler Netlify lokal. Belum dipush ke GitHub atau dideploy online.

- Login 10 akun demo dengan tiga role, token JWT satu jam, dan profil pengguna.
- Register simulasi dengan validasi: akun **tidak disimpan**, tidak mendapatkan token, dan tidak bisa digunakan login berikutnya.
- GET publik: siswa, guru, pelajaran, berita, kelas, jurusan; daftar dan detail.
- Menu kafe (`/menus`, hanya baca): 10 minuman, 5 coffee dan 5 non-coffee, lengkap dengan harga, foto, bahan, dan filter `type`.
- Cake & bakery (`/bakeries`, hanya baca): 10 item, 5 cake dan 5 bakery, lengkap dengan harga, satuan, foto, bahan, dan filter `type`.
- Komik fiktif (`/comics`, hanya baca): 10 judul, 5 manga dan 5 comic, lengkap dengan genre, penulis, sinopsis, harga, rating, dan sampul ilustrasi.
- Chat (`/contacts`, `/chats`, hanya baca): 12 kontak dan 10 percakapan untuk latihan aplikasi chat: daftar kontak, daftar chat dengan pesan terakhir dan jumlah belum dibaca, serta isi percakapan.
- Pencarian, filter sesuai resource, sorting, dan pagination.
- PATCH/DELETE untuk siswa, guru, pelajaran, berita: khusus admin dan **tidak mengubah data awal**.
- Format error JSON, validasi body/query/relasi, serta CORS tanpa cookie.
- Dokumentasi HTML tersedia di halaman depan.

## Jalankan lokal

Gunakan Node.js 22 atau lebih baru (Netlify dikonfigurasi memakai Node 22).

```sh
npm ci
npm run setup
npm run dev
```

Setup membuat `.env` berisi secret acak tanpa menimpa `.env` yang sudah ada. File ini diabaikan Git. Jika sebelumnya menyalin `.env.example`, isi `JWT_SECRET` minimal 32 karakter terlebih dahulu.

Buka http://localhost:3000 untuk dokumentasi. Contoh API:

- http://localhost:3000/api/v1/health
- http://localhost:3000/api/v1/students?page=1&limit=10
- http://localhost:3000/api/v1/news
- http://localhost:3000/api/v1/menus?type=coffee
- http://localhost:3000/api/v1/menus/1
- http://localhost:3000/api/v1/bakeries?type=cake
- http://localhost:3000/api/v1/bakeries/1
- http://localhost:3000/api/v1/comics?type=manga
- http://localhost:3000/api/v1/comics/1
- http://localhost:3000/api/v1/contacts
- http://localhost:3000/api/v1/chats
- http://localhost:3000/api/v1/chats/1

`npm run build` menyelaraskan contoh respons di `mapping.json` dan HTML dengan fixture terbaru. Setelah mengedit JSON, jalankan build agar contoh dokumentasi dan jumlah data ikut berubah.

`npm run dev` membangun halaman dokumentasi lalu menjalankan server dengan watch. `npm start` menjalankan server tanpa watch; jalankan `npm run build` jika dokumentasi baru diedit.

```sh
npm test
npm run build
```

## Akun demo di beranda

Buka bagian **Akun untuk mencoba login** pada beranda dokumentasi. Masukkan password pembuka yang telah disepakati untuk melihat 10 akun dan password login masing-masing. Klik **Kunci kembali** untuk menghapus daftar dari tampilan; refresh juga menguncinya kembali. Password pembuka dan hasil daftar tidak disimpan dalam localStorage/sessionStorage.

`POST /api/preview/accounts` adalah helper preview terpisah dari 34 endpoint pembelajaran. Kirim JSON `{ "password": "<password-pembuka>" }`; hasil hanya diberikan setelah verifikasi backend. Password salah menghasilkan 401. Respons memakai `Cache-Control: no-store`. Hash pembuka tersimpan di backend (`src/config/preview.js`), bukan HTML. Tidak perlu konfigurasi tambahan di Netlify. Opsional: `PREVIEW_PASSWORD_HASH` dapat mengganti hash bawaan dengan format `scrypt$salt$hex` (64 byte hasil scrypt).

Penguncian melindungi daftar pada situs yang dihosting. Repository tetap berisi data dummy dan kode pengujian; mekanisme ini bukan penyimpanan kredensial produksi.

Semua akun dan identitas bersifat fiktif. Kirim `POST /api/v1/auth/login` dengan JSON email/password. Gunakan `data.access_token` sebagai `Authorization: Bearer <token>` untuk `/auth/me` atau simulasi perubahan data.

Token ditandatangani HS256 dengan issuer dan audience tetap; role dibaca dari fixture, bukan input klien. Password fixture di-hash menggunakan scrypt; hash tidak dikembalikan API. Secret tidak memiliki nilai bawaan. Jika secret belum tersedia atau terlalu pendek, login/verifikasi token mengembalikan 503; endpoint publik tetap berfungsi. Logout dilakukan dengan menghapus token di frontend; tidak ada revokasi atau refresh token.

## Struktur

```text
index.html                  sumber dokumentasi HTML
mapping.json                kontrak dan contoh respons 34 endpoint
public/index.html           dokumentasi hasil build, tanpa fixture/secret
src/app.js                  Express, CORS, parser JSON, router, error handler
src/server.js               server lokal + halaman dokumentasi
src/routes/index.js         route dan pembatasan HTTP method
src/controllers/            auth, resource sekolah, health
src/services/               verifikasi token/password, query, definisi resource, tampilan chat
src/lib/                    respons dan validasi
src/middleware/             respons error
src/data/                   fixture JSON dan pembaca data
netlify/functions/api.js    adapter serverless-http
netlify.toml                konfigurasi deployment
scripts/setup.js            membuat secret lokal
scripts/build.js            menyiapkan dokumen publik
scripts/sync-docs.js        menyelaraskan contoh respons dengan fixture
docs/IMAGE_SOURCES.md       sumber dan pemetaan foto berita, menu, cake & bakery, dan komik
tests/                      pengujian auth, API, dan fixture
```

## Data dan perilaku simulasi

10 akun demo, 30 siswa, 10 guru, 10 pelajaran, 13 kelas, 10 jurusan, 10 berita, 10 menu kafe, 10 cake & bakery, 10 komik, 12 kontak, dan 10 percakapan chat. Setiap koleksi berisi minimal 10 data; semua kelas mempunyai siswa dan setiap jurusan mempunyai kelas. Foto siswa/guru menggunakan URL ilustrasi DiceBear dengan seed unik per ID. Gambar berita memakai empat foto ilustrasi Unsplash yang dipakai ulang pada 10 berita, bukan foto kejadian nyata. Setiap menu kafe, cake & bakery, dan komik memakai satu foto Unsplash sendiri. Sampul komik hanya foto ilustrasi, bukan sampul komik asli. Atribusi dan pemetaan ada di [sumber gambar](docs/IMAGE_SOURCES.md). URL pihak ketiga memerlukan internet.

Setiap pembacaan mengembalikan salinan fixture. PATCH mengembalikan gabungan data awal dengan perubahan, sementara DELETE hanya mengembalikan konfirmasi. Keduanya menyertakan `meta.simulation: true` dan `meta.persisted: false`. GET berikutnya tetap sama, bahkan setelah penghapusan berulang. Tidak ada cascade delete. Untuk memperbarui data dasar, edit file JSON lalu deploy ulang.

GET daftar: page default 1, limit default 10 (maksimum 100). Semua filter digabung dengan AND. Halaman di luar hasil mengembalikan array kosong. ID harus integer positif; query berulang/tidak dikenal ditolak. Detail parameter dan field editable ada di dokumentasi HTML.

Data GET bersifat publik. CORS mengizinkan semua origin dengan header Authorization/Content-Type tanpa cookie. POST/PATCH wajib application/json; body maksimal 100 KB. Error menggunakan `{ success: false, message, errors }`. Kode tambahan operasional: 413 untuk body terlalu besar dan 503 untuk secret yang belum dikonfigurasi. HEAD ditolak (405); OPTIONS melayani preflight CORS (204).

## Menu kafe

`GET /api/v1/menus` mengembalikan daftar minuman; `GET /api/v1/menus/:id` mengembalikan detailnya. Field: `id`, `name`, `slug`, `type` (`coffee`/`non-coffee`), `description`, `price` (integer rupiah), `currency` (`IDR`), `temperature` (`hot`/`iced`), `ingredients`, `is_available`, `image_url`.

Query: `search` (name/description), `type`, `temperature`, `is_available` (`true`/`false`), `sort` (`id`/`name`/`price`), `order`, `page`, `limit`. Contoh: `/api/v1/menus?type=non-coffee&sort=price&order=asc`. Menu tidak punya PATCH/DELETE (405).

## Cake & bakery

`GET /api/v1/bakeries` mengembalikan daftar kue dan roti; `GET /api/v1/bakeries/:id` mengembalikan detailnya. Field: `id`, `name`, `slug`, `type` (`cake`/`bakery`), `description`, `price` (integer rupiah), `currency` (`IDR`), `unit` (`slice`/`pcs`/`cup`), `ingredients`, `is_available`, `image_url`.

Query: `search` (name/description), `type`, `unit`, `is_available` (`true`/`false`), `sort` (`id`/`name`/`price`), `order`, `page`, `limit`. Contoh: `/api/v1/bakeries?type=bakery&sort=price&order=asc`. Tidak ada PATCH/DELETE (405).

## Komik

`GET /api/v1/comics` mengembalikan daftar komik fiktif; `GET /api/v1/comics/:id` mengembalikan detailnya. Field: `id`, `title`, `slug`, `type` (`manga`/`comic`), `genre` (`action`/`adventure`/`fantasy`/`mystery`/`slice-of-life`), `author`, `synopsis`, `price` (integer rupiah), `currency` (`IDR`), `pages`, `published_year`, `rating` (0–5), `is_available`, `image_url`.

Query: `search` (title/author), `type`, `genre`, `is_available` (`true`/`false`), `sort` (`id`/`title`/`price`/`published_year`/`rating`), `order`, `page`, `limit`. Contoh: `/api/v1/comics?type=manga&genre=fantasy&sort=rating&order=desc`. Tidak ada PATCH/DELETE (405).

## Chat

Untuk latihan aplikasi chat. Semua data fiktif dan dilihat dari sudut pandang satu pengguna demo ("saya"); endpoint publik tanpa token.

- `GET /api/v1/contacts`: daftar kontak. Field: `id`, `name`, `phone`, `about`, `avatar_url`, `status` (`online`/`offline`), `last_seen_at` (null saat online), `is_favorite`. Query: `search` (name/phone), `status`, `is_favorite`, `sort` (`id`/`name`), `order`, `page`, `limit`.
- `GET /api/v1/contacts/:id`: detail kontak.
- `GET /api/v1/chats`: daftar percakapan untuk halaman chat. Setiap item: `id`, `contact` (id, name, avatar_url, status), `last_message` (id, sender, text, sent_at, is_read), `unread_count`, `is_pinned`, `is_muted`, `updated_at`. Default urut pesan terbaru. Query: `search` (nama kontak/teks pesan terakhir), `is_pinned`, `is_muted`, `sort` (`id`/`updated_at`/`unread_count`), `order`, `page`, `limit`.
- `GET /api/v1/chats/:id`: detail percakapan. `contact` berisi profil lengkap dan `messages` berisi semua pesan, urut dari yang terlama. Setiap pesan: `id`, `sender` (`me` = pesan sendiri, `contact` = lawan bicara), `text`, `sent_at`, `is_read`.

`last_message`, `unread_count`, dan `updated_at` dihitung dari pesan (`src/services/chats.js`), jadi daftar dan detail selalu konsisten. Dua kontak belum punya percakapan. Belum ada endpoint kirim pesan; semua endpoint chat hanya baca (PATCH/DELETE 405).

## Deploy melalui GitHub ke Netlify

1. Push project ke repository GitHub `sekolahlab-api`; jangan sertakan `.env` atau `node_modules`.
2. Import repository di Netlify. Base directory kosong jika project ada di root repo.
3. Konfigurasi dari `netlify.toml`: build `npm run build`, publish `public`, functions `netlify/functions`, Node 22.
4. Tambahkan `JWT_SECRET` acak minimal 32 karakter sebagai environment variable untuk Functions di Netlify. Jangan gunakan password akun demo sebagai secret.
5. Deploy; periksa `/`, `/api/v1/health`, `/api/v1/students`, lalu login dan `/api/v1/auth/me`.

File JSON ikut bundle function, tidak dipublikasikan sebagai aset statis. Jangan mengatur publish directory ke root project. `app.listen` hanya dipakai server lokal; Netlify memakai function handler.

Tes lokal memeriksa path publik dan path function, tetapi deployment Netlify online belum diuji. Acuan: [Express di Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/express/).

## Berikutnya

Deployment GitHub/Netlify dan smoke test online, lalu jadwal pembelajaran. Jadwal, upload gambar, penyimpanan akun register permanen, dan database belum termasuk versi ini.
