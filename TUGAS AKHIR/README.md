PROGRES PERTAMA (1)
-Rancangan Awal Project KuliahKu-
Sistem Manajemen Tugas dan Jadwal Perkuliahan

### 1. Gambaran Umum Project
KuliahKu merupakan sebuah aplikasi berbasis website yang dirancang untuk membantu mahasiswa dalam mengelola aktivitas perkuliahan, khususnya dalam mencatat tugas, mengatur jadwal kuliah, serta memantau perkembangan penyelesaian tugas.

Project ini dibuat untuk mempermudah mahasiswa agar lebih terorganisir dalam mengatur kegiatan akademik sehingga tidak mudah lupa terhadap tugas maupun deadline yang harus diselesaikan.

### 2. Tujuan Project
- Mempermudah mahasiswa dalam mencatat dan mengelola tugas kuliah.
- Membantu mengatur jadwal perkuliahan secara terstruktur.
- Menyediakan informasi mengenai mata kuliah yang sedang diikuti.
- Memantau status dan perkembangan penyelesaian tugas.
- Meningkatkan kedisiplinan dan manajemen waktu mahasiswa.

### 3. Fitur Utama
1. **Dashboard:** Menampilkan ringkasan jumlah tugas, tugas yang belum selesai, tugas yang sudah selesai, jumlah mata kuliah, dan persentase penyelesaian tugas.
2. **Manajemen Tugas:** Menambahkan, mencari, memfilter, mengubah status, dan menghapus tugas berdasarkan deadline.
3. **Manajemen Mata Kuliah:** Mengelola data mata kuliah, nama dosen, dan jumlah SKS.
4. **Jadwal Perkuliahan:** Menambahkan dan menampilkan jadwal kuliah berdasarkan hari, jam, mata kuliah, dan ruangan.
5. **Progress Tugas:** Menampilkan persentase perkembangan tugas yang telah diselesaikan.

### 4. Teknologi yang Digunakan
- HTML sebagai struktur halaman website.
- CSS untuk mengatur tampilan dan desain antarmuka.
- JavaScript untuk menjalankan fungsi dan interaksi aplikasi.
- Node.js untuk menjalankan server lokal project.

### 5. Konsep Pengembangan
Aplikasi KuliahKu dirancang dengan tampilan yang sederhana, modern, dan mudah digunakan. Sistem ini memiliki beberapa halaman utama yang saling terhubung, yaitu Dashboard, Daftar Tugas, Mata Kuliah, dan Jadwal Kuliah.

Dengan adanya aplikasi ini, mahasiswa diharapkan dapat mengelola kegiatan akademik dengan lebih efektif, teratur, dan efisien.

________________________________________________________________________________________________________________________________________________________________
# PROGRESS 4 – PENGUJIAN DAN PENYEMPURNAAN APLIKASI KULIAHKU

## Identitas Proyek

| Keterangan | Detail |
|---|---|
| Nama Proyek | KuliahKu – Sistem Informasi Manajemen Perkuliahan |
| Nama Mahasiswa | Arya Dwi Septian |
| NIM | 57 |
| Program Studi | Teknik Informatika |
| Semester | 3 |
| Progress | 4 |
| Tahap | Pengujian dan Penyempurnaan |

---

## 1. Deskripsi Progress 4

Pada Progress 4, dilakukan pengujian dan penyempurnaan terhadap aplikasi KuliahKu untuk memastikan seluruh fitur utama dapat berjalan dengan baik.

Pengujian difokuskan pada fitur pengelolaan tugas, mata kuliah, jadwal perkuliahan, validasi input, koneksi backend, database Cloudflare D1, serta tampilan responsif pada perangkat HP.

## 2. Tujuan

- Memastikan fitur aplikasi berjalan sesuai fungsinya.
- Menguji proses tambah, tampil, ubah, dan hapus data.
- Memastikan data tersimpan ke database Cloudflare D1.
- Menguji validasi input pengguna.
- Memastikan aplikasi dapat digunakan melalui komputer dan HP.
- Memeriksa kesalahan pada aplikasi.

## 3. Pengujian Fitur

### A. Pengujian Pengelolaan Tugas

- Menambahkan tugas baru.
- Menampilkan daftar tugas.
- Mengubah status tugas.
- Menghapus tugas.
- Memastikan data tetap tersimpan setelah halaman di-refresh.

### B. Pengujian Mata Kuliah

- Menambahkan mata kuliah.
- Menampilkan data mata kuliah.
- Menghapus mata kuliah pengujian.

### C. Pengujian Jadwal Kuliah

- Menambahkan jadwal perkuliahan.
- Menampilkan jadwal kuliah.
- Memastikan jadwal tetap tersimpan setelah halaman di-refresh.

### D. Pengujian Validasi Input

Menguji penyimpanan tugas dengan kolom nama tugas kosong. Aplikasi berhasil menolak penyimpanan data tersebut.

### E. Pengujian Backend dan Database

Melakukan pengujian endpoint API:

| Endpoint | Fungsi |
|---|---|
| `/api/health` | Memeriksa kondisi backend |
| `/api/db-test` | Memeriksa koneksi database D1 |

Hasil pengujian menunjukkan backend dan database berhasil terhubung.

### F. Pengujian Tampilan Responsif

Pengujian dilakukan menggunakan fitur Device Toolbar pada browser untuk memastikan tampilan aplikasi dapat menyesuaikan ukuran layar HP.

### G. Pemeriksaan Error

Melakukan pemeriksaan melalui menu Console pada browser. Selama pengujian, tidak ditemukan error JavaScript berwarna merah.

## 4. Hasil Pengujian

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | Tambah dan tampil tugas | Berhasil |
| 2 | Ubah status tugas | Berhasil |
| 3 | Hapus tugas | Berhasil |
| 4 | Tambah dan tampil mata kuliah | Berhasil |
| 5 | Hapus mata kuliah | Berhasil |
| 6 | Tambah dan tampil jadwal | Berhasil |
| 7 | Validasi input kosong | Berhasil |
| 8 | Koneksi backend API | Berhasil |
| 9 | Koneksi database D1 | Berhasil |
| 10 | Tampilan responsif HP | Berhasil |
| 11 | Pemeriksaan Console | Tidak ditemukan error |

## 5. Teknologi yang Digunakan

- **HTML** – Struktur halaman aplikasi.
- **CSS** – Mengatur tampilan dan desain aplikasi.
- **JavaScript** – Mengatur interaksi dan fungsi frontend.
- **Cloudflare Workers** – Menjalankan backend aplikasi.
- **Hono** – Framework backend untuk Cloudflare Workers.
- **Cloudflare D1** – Database untuk menyimpan data aplikasi.
- **Wrangler** – Menjalankan dan mengelola proyek Cloudflare.
- **Git & GitHub** – Mengelola versi dan menyimpan kode proyek.

## 6. Kendala Selama Pengembangan

Beberapa hal yang menjadi perhatian selama pengembangan dan pengujian:

1. Pengujian perlu dilakukan secara bertahap agar setiap fitur dapat diperiksa.
2. Data pengujian harus dibedakan dari data utama aplikasi.
3. Aplikasi masih dijalankan secara lokal menggunakan `npx wrangler dev` dan belum di-deploy ke internet.

## 7. Kesimpulan

Progress 4 telah berhasil dilaksanakan. Fitur utama aplikasi KuliahKu, meliputi pengelolaan tugas, mata kuliah, dan jadwal perkuliahan, telah diuji dan berjalan dengan baik.

Koneksi backend Cloudflare Workers dan database Cloudflare D1 berhasil diperiksa. Tampilan aplikasi juga telah diuji menggunakan mode perangkat HP.

Dengan hasil tersebut, aplikasi siap dilanjutkan ke Progress 5, yaitu tahap deployment agar dapat diakses secara online dan publik.

## 8. Rencana Progress 5

Tahapan selanjutnya meliputi:

1. Melakukan deployment aplikasi menggunakan Cloudflare Workers.
2. Menghubungkan aplikasi dengan database Cloudflare D1 pada lingkungan online.
3. Menguji fitur aplikasi melalui alamat website publik.
4. Memastikan aplikasi dapat diakses melalui komputer dan HP.
5. Melakukan pemeriksaan akhir proyek.

---

**Status Progress 4: SELESAI**

*Dokumentasi perkembangan proyek KuliahKu – Progress 4.*
