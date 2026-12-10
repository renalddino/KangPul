# Aplikasi KangPul

Aplikasi utama berjalan dari `bersama/app.js`. Kode inti (akun, profil, booking, jasa, migrasi, seeder, route, model, dan view umum) berada di `bersama/`. View jasa dan helper format yang sudah ada di `bagian-dino/` tetap digunakan oleh aplikasi inti.

Jalankan perintah npm dan Sequelize CLI dari `bersama/`. Untuk menjalankan aplikasi dengan auto-restart saat file sumber berubah, jalankan `npm run dev` dari folder `bersama/`. Script ini memakai nodemon dengan pemantauan terbatas ke file sumber, agar tidak kehabisan file watcher karena `node_modules`. Database development kanonis adalah `kang_pukul_dev`, sesuai `bersama/config/config.json`.

## Fitur yang digabung

- Pendaftaran dan login untuk pembeli (`buyer`) serta penyedia jasa (`seller`).
- Profil pengguna dengan nama lengkap, username, email, nomor telepon, dan alamat.
- Daftar dan pengelolaan booking, konfirmasi pembayaran, pembatalan, dan penghapusan booking yang masih menunggu.
- CRUD jasa keamanan, pencarian, filter, dan kategori yang sudah tersedia di `bagian-dino/`.

## Skema kanonis

- Jasa keamanan: model `GuardService`, tabel `GuardServices`.
- URL gambar jasa: `imgUrl`.
- Relasi booking ke jasa: `GuardServiceId`.
- Tanggal booking: `bookingDate` bertipe `DATEONLY`.
- Peran pengguna: `buyer` dan `seller`.
- Database development: `kang_pukul_dev`.
- Profil tidak menyimpan nomor KTP. Nama lengkap ditambahkan dengan migrasi `20260101000011-add-full-name-to-user-profiles.js`.

Migrasi berurutan di `bersama/migrations/` menjadi sumber skema. Jalankan seluruh urutan pada database KangPul.

## Pemetaan dari PAIR PROJECT lama

| Nama lama | KangPul |
| --- | --- |
| `KangPulService` / `KangPulServices` | `GuardService` / `GuardServices` |
| `imageUrl` | `imgUrl` |
| `KangPulServicesId` | `GuardServiceId` |
| role `Guard` | `seller` |
| role `Customer` | `buyer` |
| `idCardNumber` | tidak disimpan |
| `Tukang_Pukul_DB` | `kang_pukul_dev` |
| helper `formatedDate` | `formatDate` |

Form tambah jasa lama tidak disalin karena form CRUD jasa KangPul yang sudah ada di `bagian-dino/views/services/` menyediakan fungsi itu dengan skema kanonis.
