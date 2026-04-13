# 💰 Money Management

Aplikasi manajemen keuangan berbasis web. Dibuat sebagai prototype menggunakan HTML, CSS, dan JavaScript murni tanpa framework.

## Fitur

- **Catat Pemasukan** — kiriman ortu, beasiswa, kerja part-time
- **Catat Pengeluaran** — makan, kos, transportasi, pulsa, dan lainnya
- **Dashboard** — ringkasan saldo bulanan dan transaksi terbaru
- **Laporan Bulanan** — tabel transaksi lengkap dan grafik tren bulanan
- **Filter Bulan Dinamis** — dapat melihat 1 tahun ke depan & 1 tahun ke belakang dari bulan sekarang
- **Responsif** — mendukung desktop, tablet, dan mobile
- **Data tersimpan lokal** — menggunakan `localStorage`, tidak perlu server

## Cara Menjalankan

Cukup buka file `index.html` di browser. Tidak perlu instalasi apapun.

```
money-management/
└── index.html   ← buka file ini
```

## Struktur Folder

```
money-management/
├── index.html
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── storage.js
    │   ├── helpers.js
    │   ├── dashboard.js
    │   ├── input.js
    │   ├── laporan.js
    │   └── app.js
    └── img/
```

## Teknologi

- HTML5, CSS3, JavaScript (Vanilla)
- [Chart.js](https://www.chartjs.org/) — untuk grafik pie dan bar chart
- localStorage — penyimpanan data di browser

## Rencana Pengembangan

- [ ] Sistem login multi-user
- [ ] Backend + database (Laravel + MySQL)
- [ ] Fitur budget / batas pengeluaran per bulan
- [ ] Export laporan ke PDF
- [ ] Notifikasi saldo menipis

## Dibuat oleh

Prototype untuk tugas mata kuliah — Universitas Dian Nuswantoro (UDINUS)
