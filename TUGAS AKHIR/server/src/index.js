
import { Hono } from "hono";

const app = new Hono();

// Mengecek apakah backend berjalan
app.get("/api/health", (c) => {
  return c.json({
    status: "success",
    message: "Backend KuliahKu berjalan di Cloudflare Workers"
  });
});

// Mengecek koneksi database D1
app.get("/api/db-test", async (c) => {
  try {
    const result = await c.env.DB
      .prepare("SELECT 1 AS hasil")
      .first();

    return c.json({
      status: "success",
      message: "Database D1 berhasil terhubung",
      database: "kuliahku-db",
      result
    });
  } catch (error) {
    return c.json({
      status: "error",
      message: "Koneksi database gagal",
      detail: error.message
    }, 500);
  }
});

// Menjalankan API dan menyajikan frontend
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return app.fetch(request, env, ctx);
    }

    return env.ASSETS.fetch(request);
  }
};
