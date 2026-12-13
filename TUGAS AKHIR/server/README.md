# Backend KuliahKu - Progress 2

## Isi Progress 2
- Database MySQL `kuliahku`.
- Tabel `users`, `mata_kuliah`, `tugas`, dan `jadwal_kuliah`.
- Backend Node.js + Express.
- Koneksi MySQL menggunakan `mysql2`.
- Endpoint pemeriksaan server dan database.

## Cara menjalankan
1. Jalankan Apache dan MySQL dari XAMPP.
2. Buka `http://localhost/phpmyadmin`.
3. Pilih menu Import, lalu impor file `database/kuliahku.sql`.
4. Pastikan database `kuliahku` dan empat tabel sudah muncul.
5. Buka terminal VS Code pada folder utama proyek.
6. Jalankan `npm install`.
7. Salin `.env.example` menjadi `.env`.
8. Sesuaikan pengaturan database di `.env` jika konfigurasi MySQL berbeda.
9. Jalankan `npm start`.
10. Buka `http://localhost:3000/api/health` untuk menguji server.
11. Buka `http://localhost:3000/api/db-test` untuk menguji koneksi database.
12. Buka `http://localhost:3000` untuk melihat tampilan KuliahKu.

## Catatan
- Pada Progress 2, data contoh pada frontend masih digunakan.
- Integrasi CRUD frontend ke database dilakukan pada Progress 3.
- Jangan mengunggah file `.env` ke GitHub.
