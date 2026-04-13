const STORAGE_KEY = 'money_management_data';

function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function tambahTransaksi(transaksi) {
  const data = getData();
  data.push({ id: Date.now(), ...transaksi });
  saveData(data);
}

function hapusTransaksi(id) {
  const data = getData().filter(d => d.id !== id);
  saveData(data);
}

function getByBulan(bulan) {
  return getData().filter(d => d.tanggal.substring(0, 7) === bulan);
}

function seedSampleData() {
  if (getData().length > 0) return;
  const cur = getCurrentBulan();
  const prev = (function() {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  })();
  const prev2 = (function() {
    const d = new Date();
    d.setMonth(d.getMonth() - 2);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  })();
  const sample = [
    { id: 1,  jenis: 'pemasukan',   nominal: 1500000, kategori: 'Kiriman Ortu',     keterangan: 'Kiriman bulan ini',   tanggal: cur + '-01' },
    { id: 2,  jenis: 'pengeluaran', nominal: 500000,  kategori: 'Kos / Kontrakan',  keterangan: 'Bayar kos',           tanggal: cur + '-01' },
    { id: 3,  jenis: 'pengeluaran', nominal: 45000,   kategori: 'Makan & Minum',    keterangan: 'Makan siang',         tanggal: cur + '-03' },
    { id: 4,  jenis: 'pengeluaran', nominal: 30000,   kategori: 'Transportasi',     keterangan: 'Ojek kampus',         tanggal: cur + '-04' },
    { id: 5,  jenis: 'pemasukan',   nominal: 200000,  kategori: 'Kerja Part-time',  keterangan: 'Jaga warnet',         tanggal: cur + '-05' },
    { id: 6,  jenis: 'pengeluaran', nominal: 80000,   kategori: 'Pulsa & Internet', keterangan: 'Paket data',          tanggal: cur + '-06' },
    { id: 7,  jenis: 'pengeluaran', nominal: 120000,  kategori: 'Keperluan Kuliah', keterangan: 'Print + fotokopi',    tanggal: cur + '-08' },
    { id: 8,  jenis: 'pemasukan',   nominal: 1200000, kategori: 'Kiriman Ortu',     keterangan: '',                    tanggal: prev + '-01' },
    { id: 9,  jenis: 'pengeluaran', nominal: 500000,  kategori: 'Kos / Kontrakan',  keterangan: '',                    tanggal: prev + '-01' },
    { id: 10, jenis: 'pengeluaran', nominal: 300000,  kategori: 'Makan & Minum',    keterangan: '',                    tanggal: prev + '-15' },
    { id: 11, jenis: 'pemasukan',   nominal: 1300000, kategori: 'Kiriman Ortu',     keterangan: '',                    tanggal: prev2 + '-01' },
    { id: 12, jenis: 'pengeluaran', nominal: 500000,  kategori: 'Kos / Kontrakan',  keterangan: '',                    tanggal: prev2 + '-01' },
    { id: 13, jenis: 'pengeluaran', nominal: 250000,  kategori: 'Makan & Minum',    keterangan: '',                    tanggal: prev2 + '-10' },
  ];
  saveData(sample);
}
