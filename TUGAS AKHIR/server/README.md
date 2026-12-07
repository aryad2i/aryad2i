# Menjalankan KuliahKu

Jalankan perintah berikut dari folder proyek:

```powershell
npm start
```

Buka alamat yang ditampilkan terminal di browser, misalnya `http://127.0.0.1:5500`.

Jika port 5500 sudah digunakan, server secara otomatis mencoba port berikutnya.

## Mengakses melalui internet

Repositori ini dikonfigurasi untuk menerbitkan folder `public` ke GitHub Pages
setiap kali ada perubahan pada branch `utama`. Di GitHub, buka **Settings →
Pages**, pilih **GitHub Actions** sebagai sumber deployment, lalu push perubahan
ke branch tersebut. Setelah workflow **Deploy KuliahKu to GitHub Pages** selesai,
alamat situs akan terlihat di **Settings → Pages** dan pada hasil workflow.
