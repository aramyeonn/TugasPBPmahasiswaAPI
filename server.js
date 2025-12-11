const express = require('express');
const app = express();
const port = 3000;

// Middleware agar bisa baca JSON dari body request
app.use(express.json());

// Data awal
let mahasiswa = [
    { nim: '123', nama: 'Alice' },
    { nim: '456', nama: 'Bob' }
];

// 1. GET -> Menampilkan semua mahasiswa
app.get('/mahasiswa', (req, res) => {
    res.json(mahasiswa);
});

// 2. POST -> Menambahkan mahasiswa baru
app.post('/mahasiswa', (req, res) => {
    const { nim, nama } = req.body;

    if (!nim || !nama) {
        return res.status(400).json({ message: "NIM dan Nama wajib diisi" });
    }

    mahasiswa.push({ nim, nama });
    res.json({ message: "Mahasiswa berhasil ditambahkan", data: { nim, nama } });
});

// 3. DELETE -> Menghapus mahasiswa berdasarkan NIM
app.delete('/mahasiswa/:nim', (req, res) => {
    const nim = req.params.nim;

    const index = mahasiswa.findIndex(m => m.nim === nim);

    if (index === -1) {
        return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
    }

    mahasiswa.splice(index, 1);
    res.json({ message: `Mahasiswa dengan NIM ${nim} berhasil dihapus` });
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
