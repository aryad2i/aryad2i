const express = require("express");
const path = require("path");
require("dotenv").config();

const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk membaca JSON dan menyajikan halaman frontend.
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Memeriksa apakah server berjalan.
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Server KuliahKu berjalan."
    });
});

// Menguji koneksi Node.js ke database MySQL.
app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT DATABASE() AS database_name, NOW() AS server_time");

        res.json({
            status: "success",
            message: "Koneksi ke database MySQL berhasil.",
            database: rows[0].database_name,
            waktu_server: rows[0].server_time
        });
    } catch (error) {
        console.error("Kesalahan koneksi database:", error.message);

        res.status(500).json({
            status: "error",
            message: "Koneksi database gagal. Periksa XAMPP, database, dan file .env.",
            detail: error.message
        });
    }
});

// Menjalankan server.
app.listen(PORT, () => {
    console.log(`Server KuliahKu berjalan di http://localhost:${PORT}`);
});
