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
LAPORAN PROGRESS 4
PENGUJIAN DAN PENYEMPURNAAN APLIKASI KULIAHKU
Nama	: Arya Dwi Septian
NIM	: 57
Program Studi	: Teknik Informatika
Semester	: 3
Nama Proyek	: KuliahKu – Sistem Informasi Manajemen Perkuliahan

1. Pendahuluan
Pada Progress 4, kegiatan difokuskan pada pengujian dan penyempurnaan aplikasi KuliahKu. Pengujian dilakukan untuk memastikan bahwa fitur-fitur yang telah dibuat pada Progress sebelumnya dapat berjalan dengan baik dan terhubung dengan database Cloudflare D1.
Aplikasi KuliahKu merupakan aplikasi berbasis web yang dirancang untuk membantu mahasiswa mengelola tugas, mata kuliah, dan jadwal perkuliahan.
2. Tujuan Progress 4
Tujuan dari Progress 4 adalah:
1.	Memastikan seluruh fitur utama aplikasi berjalan dengan baik.
2.	Menguji proses penyimpanan dan pengambilan data dari database.
3.	Memastikan perubahan dan penghapusan data dapat dilakukan.
4.	Menguji validasi input untuk mencegah data kosong.
5.	Memastikan tampilan aplikasi dapat digunakan melalui perangkat komputer maupun HP.
6.	Memeriksa kemungkinan kesalahan pada aplikasi.
3. Kegiatan yang Dilakukan
Beberapa kegiatan yang telah dilakukan pada Progress 4 adalah:
A. Pengujian fitur tugas
•	Menguji penambahan tugas baru.
•	Memastikan tugas tersimpan ke database.
•	Menguji perubahan status tugas.
•	Menguji penghapusan tugas.
•	Memastikan data tetap tersimpan setelah halaman di-refresh.
B. Pengujian fitur mata kuliah
•	Menguji penambahan mata kuliah.
•	Memastikan mata kuliah muncul pada halaman aplikasi.
•	Menguji penghapusan mata kuliah pengujian.
C. Pengujian fitur jadwal kuliah
•	Menguji penambahan jadwal perkuliahan.
•	Memastikan jadwal tersimpan ke database.
•	Memastikan jadwal tetap muncul setelah halaman di-refresh.
D. Pengujian validasi input
Melakukan pengujian dengan mengosongkan kolom nama tugas. Hasilnya, aplikasi berhasil menolak penyimpanan data yang tidak lengkap.
E. Pengujian backend dan database
Melakukan pengujian melalui alamat API /api/health dan /api/db-test untuk memastikan backend Cloudflare Workers dan database Cloudflare D1 dapat berjalan dengan baik.
F. Pengujian tampilan responsif
Melakukan pengujian tampilan aplikasi menggunakan fitur Device Toolbar pada browser untuk memastikan aplikasi dapat digunakan melalui perangkat HP.
G. Pemeriksaan kesalahan aplikasi
No.	Bagian yang Diuji	Hasil
1	Tambah dan tampil tugas	Berhasil
2	Ubah status tugas	Berhasil
3	Hapus tugas	Berhasil
4	Tambah dan tampil mata kuliah	Berhasil
5	Hapus mata kuliah pengujian	Berhasil
6	Tambah dan tampil jadwal	Berhasil
7	Validasi input kosong	Berhasil
8	Koneksi backend API	Berhasil
9	Koneksi database D1	Berhasil
10	Tampilan responsif HP	Berhasil
11	Pemeriksaan Console	Tidak ditemukan error
Melakukan pemeriksaan melalui menu Console pada browser. Hasil pemeriksaan menunjukkan tidak ditemukan error JavaScript berwarna merah selama pengujian.
4. Hasil Pengujian
Berdasarkan pengujian yang telah dilakukan, diperoleh hasil sebagai berikut:
5. Kendala Selama Pengembangan
Selama proses pengujian, terdapat beberapa hal yang perlu diperhatikan, yaitu:
1.	Pengujian harus dilakukan secara bertahap untuk memastikan setiap fitur berjalan sesuai fungsinya.
2.	Data pengujian perlu dibedakan dari data utama agar tidak mengganggu data aplikasi.
3.	Aplikasi masih dijalankan menggunakan server lokal melalui perintah npx wrangler dev, sehingga belum dapat diakses secara publik melalui internet.
Kendala tersebut menjadi bahan evaluasi untuk tahap pengembangan berikutnya.
6. Kesimpulan
Berdasarkan kegiatan yang telah dilakukan, Progress 4 pada aplikasi KuliahKu telah berhasil dilaksanakan. Fitur utama aplikasi, seperti pengelolaan tugas, mata kuliah, dan jadwal perkuliahan, telah melalui pengujian dan dapat berjalan dengan baik.
Koneksi backend Cloudflare Workers dan database Cloudflare D1 juga berhasil diuji. Selain itu, tampilan aplikasi telah diperiksa menggunakan mode perangkat HP dan tidak ditemukan error JavaScript berwarna merah selama pemeriksaan.
Dengan demikian, aplikasi KuliahKu telah siap untuk dilanjutkan ke Progress 5, yaitu proses deployment menggunakan Cloudflare agar aplikasi dapat diakses secara online dan publik.
7. Rencana Progress Selanjutnya
Pada Progress 5, kegiatan yang akan dilakukan meliputi:
1.	Melakukan deployment aplikasi ke Cloudflare Workers.
2.	Menghubungkan aplikasi dengan database Cloudflare D1 pada lingkungan online.
3.	Menguji seluruh fitur melalui alamat website publik.
4.	Memastikan aplikasi dapat diakses melalui komputer dan HP.
5.	Melakukan pemeriksaan akhir dan memperbarui dokumentasi proyek.
________________________________________
Demikian laporan Progress 4 ini dibuat sebagai dokumentasi perkembangan proyek tugas akhir KuliahKu.


