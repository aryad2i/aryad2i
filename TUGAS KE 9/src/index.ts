import { Hono } from 'hono'

const app = new Hono()

// 1. Koleksi data awal inventaris laboratorium
interface Inventaris {
  id: number
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
}

let dataInventaris: Inventaris[] = [
  { id: 1, nama: 'Komputer PC Lab 01', kategori: 'Komputer', jumlah: 25, kondisi: 'Baik' },
  { id: 2, nama: 'Proyektor Epson EB-X500', kategori: 'Proyektor', jumlah: 2, kondisi: 'Baik' },
  { id: 3, nama: 'Switch Cisco Catalyst 24-Port', kategori: 'Switch', jumlah: 4, kondisi: 'Baik' },
  { id: 4, nama: 'Router MikroTik RB750Gr3', kategori: 'Router', jumlah: 3, kondisi: 'Rusak Ringan' },
]

// Halaman root (opsional untuk cek server aktif)
app.get('/', (c) => {
  return c.text('API Inventaris Laboratorium Aktif!')
})

// 2. Endpoint GET /api/inventaris (Menampilkan semua daftar barang)
app.get('/api/inventaris', (c) => {
  return c.json({
    success: true,
    total: dataInventaris.length,
    data: dataInventaris,
  })
})

// 3. Endpoint GET /api/inventaris/:id (Menampilkan detail satu barang)
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const barang = dataInventaris.find((item) => item.id === id)

  if (!barang) {
    return c.json({ success: false, message: 'Barang tidak ditemukan' }, 404)
  }

  return c.json({
    success: true,
    data: barang,
  })
})

// 4. Endpoint POST /api/inventaris (Menambah barang baru)
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()

  // Validasi input sederhana
  if (!body.nama || !body.kategori || body.jumlah === undefined || !body.kondisi) {
    return c.json(
      { success: false, message: 'Data nama, kategori, jumlah, dan kondisi wajib diisi' },
      400
    )
  }

  const barangBaru: Inventaris = {
    id: dataInventaris.length > 0 ? dataInventaris[dataInventaris.length - 1].id + 1 : 1,
    nama: body.nama,
    kategori: body.kategori,
    jumlah: Number(body.jumlah),
    kondisi: body.kondisi,
  }

  dataInventaris.push(barangBaru)

  return c.json(
    {
      success: true,
      message: 'Barang berhasil ditambahkan',
      data: barangBaru,
    },
    201
  )
})

export default app