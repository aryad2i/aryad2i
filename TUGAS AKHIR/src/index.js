
import { Hono } from "hono";

const app = new Hono();

// =====================================
// 1. CEK BACKEND
// =====================================

app.get("/api/health", (c) => {
    return c.json({
        status: "success",
        message: "Backend KuliahKu berjalan di Cloudflare Workers"
    });
});

// =====================================
// 2. CEK DATABASE
// =====================================

app.get("/api/db-test", async (c) => {
    try {
        const result = await c.env.DB
            .prepare("SELECT 1 AS hasil")
            .first();

        return c.json({
            status: "success",
            message: "Database D1 berhasil terhubung",
            result
        });
    } catch (error) {
        return c.json({
            status: "error",
            message: error.message
        }, 500);
    }
});

// =====================================
// 3. API MATA KULIAH
// =====================================

app.get("/api/mata-kuliah", async (c) => {
    const data = await c.env.DB.prepare(
        "SELECT * FROM mata_kuliah ORDER BY id DESC"
    ).all();

    return c.json(data.results);
});

app.post("/api/mata-kuliah", async (c) => {
    const { name, lecturer, sks } = await c.req.json();

    if (!name?.trim() || !lecturer?.trim() ||
        !Number.isInteger(Number(sks)) ||
        Number(sks) < 1 || Number(sks) > 6) {
        return c.json({ message: "Data mata kuliah tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(`
        INSERT INTO mata_kuliah
        (nama_mata_kuliah, nama_dosen, sks)
        VALUES (?, ?, ?)
    `).bind(name.trim(), lecturer.trim(), Number(sks)).run();

    return c.json({
        message: "Mata kuliah berhasil ditambahkan",
        id: result.meta.last_row_id
    }, 201);
});

app.put("/api/mata-kuliah/:id", async (c) => {
    const { name, lecturer, sks } = await c.req.json();
    const id = Number(c.req.param("id"));

    if (!Number.isInteger(id) || id < 1 ||
        !name?.trim() || !lecturer?.trim() ||
        !Number.isInteger(Number(sks)) ||
        Number(sks) < 1 || Number(sks) > 6) {
        return c.json({ message: "Data tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(`
        UPDATE mata_kuliah
        SET nama_mata_kuliah = ?, nama_dosen = ?, sks = ?
        WHERE id = ?
    `).bind(name.trim(), lecturer.trim(), Number(sks), id).run();

    return c.json({ message: "Data mata kuliah diperbarui", changes: result.meta.changes });
});

app.delete("/api/mata-kuliah/:id", async (c) => {
    const id = Number(c.req.param("id"));

    if (!Number.isInteger(id) || id < 1) {
        return c.json({ message: "ID tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(
        "DELETE FROM mata_kuliah WHERE id = ?"
    ).bind(id).run();

    return c.json({ message: "Mata kuliah dihapus", changes: result.meta.changes });
});

// =====================================
// 4. API TUGAS
// =====================================

app.get("/api/tugas", async (c) => {
    const data = await c.env.DB.prepare(`
        SELECT
            t.id,
            t.nama_tugas,
            t.deadline,
            t.status,
            t.mata_kuliah_id,
            m.nama_mata_kuliah
        FROM tugas t
        JOIN mata_kuliah m ON t.mata_kuliah_id = m.id
        ORDER BY t.deadline ASC
    `).all();

    return c.json(data.results);
});

app.post("/api/tugas", async (c) => {
    const { name, courseId, deadline, status } = await c.req.json();

    const allowedStatuses = [
        "Belum dikerjakan",
        "Dikerjakan",
        "Selesai"
    ];

    if (!name?.trim() || !Number.isInteger(Number(courseId)) ||
        Number(courseId) < 1 || !deadline ||
        !allowedStatuses.includes(status)) {
        return c.json({ message: "Data tugas tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(`
        INSERT INTO tugas
        (nama_tugas, mata_kuliah_id, deadline, status)
        VALUES (?, ?, ?, ?)
    `).bind(name.trim(), Number(courseId), deadline, status).run();

    return c.json({
        message: "Tugas berhasil ditambahkan",
        id: result.meta.last_row_id
    }, 201);
});

app.put("/api/tugas/:id", async (c) => {
    const { name, courseId, deadline, status } = await c.req.json();
    const id = Number(c.req.param("id"));

    const allowedStatuses = [
        "Belum dikerjakan",
        "Dikerjakan",
        "Selesai"
    ];

    if (!Number.isInteger(id) || id < 1 ||
        !name?.trim() || !Number.isInteger(Number(courseId)) ||
        Number(courseId) < 1 || !deadline ||
        !allowedStatuses.includes(status)) {
        return c.json({ message: "Data tugas tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(`
        UPDATE tugas
        SET nama_tugas = ?, mata_kuliah_id = ?, deadline = ?, status = ?
        WHERE id = ?
    `).bind(name.trim(), Number(courseId), deadline, status, id).run();

    return c.json({ message: "Tugas diperbarui", changes: result.meta.changes });
});

app.patch("/api/tugas/:id/status", async (c) => {
    const { status } = await c.req.json();
    const id = Number(c.req.param("id"));

    if (!Number.isInteger(id) || id < 1 ||
        !["Belum dikerjakan", "Dikerjakan", "Selesai"].includes(status)) {
        return c.json({ message: "Status atau ID tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(
        "UPDATE tugas SET status = ? WHERE id = ?"
    ).bind(status, id).run();

    return c.json({ message: "Status tugas diperbarui", changes: result.meta.changes });
});

app.delete("/api/tugas/:id", async (c) => {
    const id = Number(c.req.param("id"));

    if (!Number.isInteger(id) || id < 1) {
        return c.json({ message: "ID tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(
        "DELETE FROM tugas WHERE id = ?"
    ).bind(id).run();

    return c.json({ message: "Tugas dihapus", changes: result.meta.changes });
});

// =====================================
// 5. API JADWAL KULIAH
// =====================================

app.get("/api/jadwal", async (c) => {
    const data = await c.env.DB.prepare(`
        SELECT
            j.id,
            j.hari,
            j.jam_mulai,
            j.jam_selesai,
            j.ruangan,
            j.mata_kuliah_id,
            m.nama_mata_kuliah
        FROM jadwal_kuliah j
        JOIN mata_kuliah m ON j.mata_kuliah_id = m.id
        ORDER BY
            CASE j.hari
                WHEN 'Senin' THEN 1
                WHEN 'Selasa' THEN 2
                WHEN 'Rabu' THEN 3
                WHEN 'Kamis' THEN 4
                WHEN 'Jumat' THEN 5
                WHEN 'Sabtu' THEN 6
                WHEN 'Minggu' THEN 7
            END,
            j.jam_mulai
    `).all();

    return c.json(data.results);
});

app.post("/api/jadwal", async (c) => {
    const { courseId, day, startTime, endTime, room } = await c.req.json();

    const allowedDays = [
        "Senin", "Selasa", "Rabu", "Kamis",
        "Jumat", "Sabtu", "Minggu"
    ];

    const validTime = value =>
        typeof value === "string" &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

    if (!Number.isInteger(Number(courseId)) ||
        Number(courseId) < 1 ||
        !allowedDays.includes(day) ||
        !validTime(startTime) ||
        !validTime(endTime) ||
        startTime >= endTime ||
        !room?.trim()) {
        return c.json({ message: "Data jadwal tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(`
        INSERT INTO jadwal_kuliah
        (mata_kuliah_id, hari, jam_mulai, jam_selesai, ruangan)
        VALUES (?, ?, ?, ?, ?)
    `).bind(
        Number(courseId), day, startTime, endTime, room.trim()
    ).run();

    return c.json({
        message: "Jadwal berhasil ditambahkan",
        id: result.meta.last_row_id
    }, 201);
});

app.delete("/api/jadwal/:id", async (c) => {
    const id = Number(c.req.param("id"));

    if (!Number.isInteger(id) || id < 1) {
        return c.json({ message: "ID tidak valid" }, 400);
    }

    const result = await c.env.DB.prepare(
        "DELETE FROM jadwal_kuliah WHERE id = ?"
    ).bind(id).run();

    return c.json({ message: "Jadwal dihapus", changes: result.meta.changes });
});

// =====================================
// 6. PENANGANAN ERROR
// =====================================

app.onError((error, c) => {
    console.error(error);

    return c.json({
        status: "error",
        message: "Terjadi kesalahan pada server"
    }, 500);
});

// =====================================
// 7. MENJALANKAN CLOUDFLARE WORKER
// =====================================

export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);

        if (url.pathname.startsWith("/api/")) {
            return app.fetch(request, env, ctx);
        }

        return env.ASSETS.fetch(request);
    }
};
