
// =====================================
// 1. KONFIGURASI DAN DATA
// =====================================

const API = "/api";

let courses = [];
let tasks = [];
let schedules = [];

let currentForm = "";

const modal = document.getElementById("modal");
const formFields = document.getElementById("form-fields");
const dataForm = document.getElementById("data-form");

const days = [
    "Senin", "Selasa", "Rabu", "Kamis",
    "Jumat", "Sabtu", "Minggu"
];

const statuses = [
    "Belum dikerjakan",
    "Dikerjakan",
    "Selesai"
];

// =====================================
// 2. FUNGSI KOMUNIKASI API
// =====================================

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(API + endpoint, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Terjadi kesalahan.");
    }

    return result;
}

function showError(error) {
    console.error(error);
    alert(error.message || "Terjadi kesalahan pada aplikasi.");
}

// =====================================
// 3. MENGAMBIL DATA DARI DATABASE
// =====================================

async function loadData() {
    try {
        const [courseData, taskData, scheduleData] =
            await Promise.all([
                apiRequest("/mata-kuliah"),
                apiRequest("/tugas"),
                apiRequest("/jadwal")
            ]);

        courses = courseData.map(item => ({
            id: item.id,
            name: item.nama_mata_kuliah,
            lecturer: item.nama_dosen,
            sks: item.sks
        }));

        tasks = taskData.map(item => ({
            id: item.id,
            name: item.nama_tugas,
            course: item.nama_mata_kuliah,
            courseId: item.mata_kuliah_id,
            deadline: item.deadline,
            status: item.status
        }));

        schedules = scheduleData.map(item => ({
            id: item.id,
            day: item.hari,
            time: `${item.jam_mulai} - ${item.jam_selesai}`,
            course: item.nama_mata_kuliah,
            courseId: item.mata_kuliah_id,
            room: item.ruangan
        }));

        renderAll();

    } catch (error) {
        showError(error);
    }
}

// =====================================
// 4. NAVIGASI HALAMAN
// =====================================

const pageInfo = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Selamat datang kembali! Berikut ringkasan aktivitas kuliahmu."
    },
    tugas: {
        title: "Daftar Tugas",
        subtitle: "Kelola dan pantau semua tugas perkuliahanmu."
    },
    matakuliah: {
        title: "Mata Kuliah",
        subtitle: "Kelola daftar mata kuliah semester berjalan."
    },
    jadwal: {
        title: "Jadwal Kuliah",
        subtitle: "Lihat jadwal perkuliahan mingguan."
    }
};

function navigateTo(page) {
    if (!pageInfo[page]) return;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(`${page}-page`).classList.add("active");

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    document.getElementById("page-title").textContent =
        pageInfo[page].title;

    document.getElementById("page-subtitle").textContent =
        pageInfo[page].subtitle;
}

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.goto);
    });
});

// =====================================
// 5. FORMAT TANGGAL DAN TEKS
// =====================================

function dateFromToday(daysAhead) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(date) {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

document.getElementById("current-date").textContent =
    new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// =====================================
// 6. DASHBOARD
// =====================================

function renderDashboard() {
    const completed = tasks.filter(
        task => task.status === "Selesai"
    ).length;

    const pending = tasks.length - completed;

    const percentage = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("total-tugas").textContent =
        tasks.length;

    document.getElementById("pending-tugas").textContent =
        pending;

    document.getElementById("completed-tugas").textContent =
        completed;

    document.getElementById("total-matkul").textContent =
        courses.length;

    document.getElementById("progress-percent").textContent =
        percentage + "%";

    document.getElementById("progress-bar").style.width =
        percentage + "%";

    renderRecentTasks();
    renderTodaySchedule();
}

// =====================================
// 7. DAFTAR TUGAS
// =====================================

function statusClass(status) {
    if (status === "Belum dikerjakan") return "Belum";
    if (status === "Dikerjakan") return "Dikerjakan";
    return "Selesai";
}

function renderRecentTasks() {
    const container = document.getElementById("recent-tasks");

    const recent = [...tasks]
        .sort((a, b) => a.deadline.localeCompare(b.deadline))
        .slice(0, 4);

    if (recent.length === 0) {
        container.innerHTML =
            '<div class="empty-state">Belum ada tugas.</div>';
        return;
    }

    container.innerHTML = recent.map(task => `
        <div class="task-item">
            <div>
                <strong>${escapeHTML(task.name)}</strong>
                <small>${escapeHTML(task.course)} · ${formatDate(task.deadline)}</small>
            </div>
            <span class="status ${statusClass(task.status)}">
                ${escapeHTML(task.status)}
            </span>
        </div>
    `).join("");
}

function renderTaskTable() {
    const container = document.getElementById("task-table");

    const keyword = document
        .getElementById("search-task")
        .value.toLowerCase();

    const filter = document.getElementById("filter-task").value;

    const filtered = tasks.filter(task => {
        const matchName = task.name.toLowerCase().includes(keyword);
        const matchStatus =
            filter === "semua" || task.status === filter;

        return matchName && matchStatus;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5">
                    <div class="empty-state">Data tugas tidak ditemukan.</div>
                </td>
            </tr>
        `;
        return;
    }

    container.innerHTML = filtered.map(task => `
        <tr>
            <td><strong>${escapeHTML(task.name)}</strong></td>
            <td>${escapeHTML(task.course)}</td>
            <td>${formatDate(task.deadline)}</td>
            <td>
                <span class="status ${statusClass(task.status)}">
                    ${escapeHTML(task.status)}
                </span>
            </td>
            <td>
                <button class="table-action" data-toggle="${task.id}">
                    Ubah Status
                </button>
                <button class="table-action" data-delete="${task.id}">
                    Hapus
                </button>
            </td>
        </tr>
    `).join("");
}

document.getElementById("search-task").addEventListener(
    "input", renderTaskTable
);

document.getElementById("filter-task").addEventListener(
    "change", renderTaskTable
);

document.getElementById("task-table").addEventListener(
    "click", async event => {
        const toggleButton = event.target.closest("[data-toggle]");
        const deleteButton = event.target.closest("[data-delete]");

        try {
            if (toggleButton) {
                const id = Number(toggleButton.dataset.toggle);
                const task = tasks.find(item => item.id === id);

                if (!task) return;

                const currentIndex = statuses.indexOf(task.status);
                const nextStatus = statuses[
                    (currentIndex + 1) % statuses.length
                ];

                await apiRequest(`/tugas/${id}/status`, {
                    method: "PATCH",
                    body: JSON.stringify({
                        status: nextStatus
                    })
                });

                await loadData();
            }

            if (deleteButton) {
                const id = Number(deleteButton.dataset.delete);

                if (confirm("Apakah kamu yakin ingin menghapus tugas ini?")) {
                    await apiRequest(`/tugas/${id}`, {
                        method: "DELETE"
                    });

                    await loadData();
                    alert("Tugas berhasil dihapus.");
                }
            }
        } catch (error) {
            showError(error);
        }
    }
);

// =====================================
// 8. MATA KULIAH
// =====================================

function renderCourses() {
    const container = document.getElementById("course-grid");

    if (courses.length === 0) {
        container.innerHTML =
            '<div class="empty-state">Belum ada mata kuliah.</div>';
        return;
    }

    container.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-icon">▣</div>
            <h3>${escapeHTML(course.name)}</h3>
            <p>Dosen: ${escapeHTML(course.lecturer)}</p>
            <small>${course.sks} SKS</small>
            <button class="table-action"
                data-delete-course="${course.id}">
                Hapus
            </button>
        </div>
    `).join("");
}

document.getElementById("course-grid").addEventListener(
    "click", async event => {
        const button = event.target.closest("[data-delete-course]");

        if (!button) return;

        const id = Number(button.dataset.deleteCourse);
        const course = courses.find(item => item.id === id);

        if (!course) return;

        if (tasks.some(task => task.courseId === id)) {
            alert("Mata kuliah masih digunakan oleh data tugas.");
            return;
        }

        if (schedules.some(item => item.courseId === id)) {
            alert("Mata kuliah masih digunakan oleh jadwal.");
            return;
        }

        if (!confirm("Hapus mata kuliah ini?")) return;

        try {
            await apiRequest(`/mata-kuliah/${id}`, {
                method: "DELETE"
            });

            await loadData();
            alert("Mata kuliah berhasil dihapus.");

        } catch (error) {
            showError(error);
        }
    }
);

// =====================================
// 9. JADWAL KULIAH
// =====================================

function renderSchedule() {
    const container = document.getElementById("schedule-table");

    const sorted = [...schedules].sort((a, b) => {
        return days.indexOf(a.day) - days.indexOf(b.day);
    });

    if (sorted.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="4">
                    <div class="empty-state">Belum ada jadwal kuliah.</div>
                </td>
            </tr>
        `;
        return;
    }

    container.innerHTML = sorted.map(item => `
        <tr>
            <td>${escapeHTML(item.day)}</td>
            <td>${escapeHTML(item.time)}</td>
            <td>${escapeHTML(item.course)}</td>
            <td>${escapeHTML(item.room)}</td>
        </tr>
    `).join("");
}

function renderTodaySchedule() {
    const container = document.getElementById("today-schedule");

    const todayName = days[(new Date().getDay() + 6) % 7];

    const todayItems = schedules.filter(
        item => item.day === todayName
    );

    if (todayItems.length === 0) {
        container.innerHTML =
            '<div class="empty-state">Tidak ada jadwal kuliah hari ini.</div>';
        return;
    }

    container.innerHTML = todayItems.map(item => `
        <div class="schedule-item">
            <div class="schedule-time">${escapeHTML(item.time)}</div>
            <div>
                <strong>${escapeHTML(item.course)}</strong>
                <small>${escapeHTML(item.room)}</small>
            </div>
        </div>
    `).join("");
}

// =====================================
// 10. MODAL DAN FORM
// =====================================

function openModal(type) {
    if (
        (type === "task" || type === "schedule") &&
        courses.length === 0
    ) {
        alert("Tambahkan mata kuliah terlebih dahulu.");
        return;
    }

    currentForm = type;

    const title = document.getElementById("modal-title");

    const courseOptions = courses.map(course => `
        <option value="${course.id}">
            ${escapeHTML(course.name)}
        </option>
    `).join("");

    if (type === "task") {
        title.textContent = "Tambah Tugas";

        formFields.innerHTML = `
            <div class="form-group">
                <label>Nama Tugas</label>
                <input type="text" name="name" required
                    maxlength="100" placeholder="Masukkan nama tugas">
            </div>

            <div class="form-group">
                <label>Mata Kuliah</label>
                <select name="courseId" required>
                    <option value="">Pilih mata kuliah</option>
                    ${courseOptions}
                </select>
            </div>

            <div class="form-group">
                <label>Deadline</label>
                <input type="date" name="deadline" required
                    min="${dateFromToday(0)}">
            </div>

            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    ${statuses.map(status =>
                        `<option value="${status}">${status}</option>`
                    ).join("")}
                </select>
            </div>
        `;
    }

    if (type === "course") {
        title.textContent = "Tambah Mata Kuliah";

        formFields.innerHTML = `
            <div class="form-group">
                <label>Nama Mata Kuliah</label>
                <input type="text" name="name" required
                    maxlength="100" placeholder="Nama mata kuliah">
            </div>

            <div class="form-group">
                <label>Nama Dosen</label>
                <input type="text" name="lecturer" required
                    maxlength="100" placeholder="Nama dosen">
            </div>

            <div class="form-group">
                <label>Jumlah SKS</label>
                <input type="number" name="sks" required min="1" max="6">
            </div>
        `;
    }

    if (type === "schedule") {
        title.textContent = "Tambah Jadwal Kuliah";

        formFields.innerHTML = `
            <div class="form-group">
                <label>Hari</label>
                <select name="day" required>
                    <option value="">Pilih hari</option>
                    ${days.map(day =>
                        `<option value="${day}">${day}</option>`
                    ).join("")}
                </select>
            </div>

            <div class="form-group">
                <label>Jam Mulai</label>
                <input type="time" name="startTime" required>
            </div>

            <div class="form-group">
                <label>Jam Selesai</label>
                <input type="time" name="endTime" required>
            </div>

            <div class="form-group">
                <label>Mata Kuliah</label>
                <select name="courseId" required>
                    <option value="">Pilih mata kuliah</option>
                    ${courseOptions}
                </select>
            </div>

            <div class="form-group">
                <label>Ruangan</label>
                <input type="text" name="room" required
                    placeholder="Contoh: Ruang 201">
            </div>
        `;
    }

    dataForm.reset();
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
    dataForm.reset();
}

document.getElementById("add-task-btn").addEventListener(
    "click", () => openModal("task")
);

document.getElementById("add-course-btn").addEventListener(
    "click", () => openModal("course")
);

document.getElementById("add-schedule-btn").addEventListener(
    "click", () => openModal("schedule")
);

document.getElementById("close-modal").addEventListener(
    "click", closeModal
);

document.getElementById("cancel-modal").addEventListener(
    "click", closeModal
);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

// =====================================
// 11. MENYIMPAN DATA KE DATABASE
// =====================================

dataForm.addEventListener("submit", async event => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(dataForm));

    try {
        if (currentForm === "task") {
            await apiRequest("/tugas", {
                method: "POST",
                body: JSON.stringify({
                    name: data.name.trim(),
                    courseId: Number(data.courseId),
                    deadline: data.deadline,
                    status: data.status
                })
            });
        }

        if (currentForm === "course") {
            const exists = courses.some(
                course =>
                    course.name.toLowerCase() ===
                    data.name.trim().toLowerCase()
            );

            if (exists) {
                alert("Mata kuliah tersebut sudah terdaftar.");
                return;
            }

            await apiRequest("/mata-kuliah", {
                method: "POST",
                body: JSON.stringify({
                    name: data.name.trim(),
                    lecturer: data.lecturer.trim(),
                    sks: Number(data.sks)
                })
            });
        }

        if (currentForm === "schedule") {
            await apiRequest("/jadwal", {
                method: "POST",
                body: JSON.stringify({
                    courseId: Number(data.courseId),
                    day: data.day,
                    startTime: data.startTime,
                    endTime: data.endTime,
                    room: data.room.trim()
                })
            });
        }

        closeModal();
        await loadData();

        alert("Data berhasil disimpan ke database!");

    } catch (error) {
        showError(error);
    }
});

// =====================================
// 12. MENAMPILKAN SELURUH DATA
// =====================================

function renderAll() {
    renderDashboard();
    renderTaskTable();
    renderCourses();
    renderSchedule();
}

// =====================================
// 13. MENJALANKAN APLIKASI
// =====================================

loadData();
