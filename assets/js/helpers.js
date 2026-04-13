const KATEGORI_PEMASUKAN   = ['Kiriman Ortu', 'Beasiswa', 'Kerja Part-time', 'Lainnya'];
const KATEGORI_PENGELUARAN = ['Makan & Minum', 'Kos / Kontrakan', 'Transportasi', 'Pulsa & Internet', 'Keperluan Kuliah', 'Hiburan', 'Lainnya'];

const WARNA_PIE = ['#6366f1','#2dd4a0','#f87171','#fbbf24','#a78bfa','#60a5fa','#fb923c'];

const NAMA_BULAN_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const SINGKAT_BULAN = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];

function getBulanRange() {
  const now    = new Date();
  const tahun  = now.getFullYear();
  const bulan  = now.getMonth();
  const months = [];
  for (let offset = -12; offset <= 12; offset++) {
    const d = new Date(tahun, bulan + offset, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    months.push(`${y}-${m}`);
  }
  return months;
}

function getBulanLabel(ym) {
  const [y, m] = ym.split('-');
  return SINGKAT_BULAN[parseInt(m, 10) - 1] + ' ' + y;
}

function getBulanName(ym) {
  const [y, m] = ym.split('-');
  return NAMA_BULAN_ID[parseInt(m, 10) - 1] + ' ' + y;
}

function getCurrentBulan() {
  const now = new Date();
  return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
}

function formatRp(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

function getBulan(tgl) {
  return tgl.substring(0, 7);
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

function showMsg(elId, text, isError = false) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.style.color = isError ? '#f87171' : '#2dd4a0';
  el.textContent = text;
  setTimeout(() => { el.textContent = ''; }, 2500);
}
