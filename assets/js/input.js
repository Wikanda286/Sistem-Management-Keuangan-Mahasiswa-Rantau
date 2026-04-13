let jenisAktif = 'pemasukan';

function setJenis(j) {
  jenisAktif = j;

  const kat  = document.getElementById('inputKategori');
  const list = j === 'pemasukan' ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;
  kat.innerHTML = '<option value="">Pilih kategori...</option>';
  list.forEach(k => {
    const o = document.createElement('option');
    o.value = k; o.textContent = k;
    kat.appendChild(o);
  });

  const styleAktifPemasukan   = 'padding:10px;border-radius:8px;border:2px solid #2dd4a0;background:rgba(45,212,160,0.12);color:#2dd4a0;cursor:pointer;font-weight:500;font-size:13px;width:100%;';
  const styleAktifPengeluaran = 'padding:10px;border-radius:8px;border:2px solid #f87171;background:rgba(248,113,113,0.12);color:#f87171;cursor:pointer;font-weight:500;font-size:13px;width:100%;';
  const styleInaktif          = 'padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);background:transparent;color:#8b91a8;cursor:pointer;font-size:13px;width:100%;';

  document.getElementById('btnPemasukan').style.cssText =
    j === 'pemasukan' ? styleAktifPemasukan : styleInaktif;
  document.getElementById('btnPengeluaran').style.cssText =
    j === 'pengeluaran' ? styleAktifPengeluaran : styleInaktif;
}

function simpanTransaksi() {
  const nominal  = parseFloat(document.getElementById('inputNominal').value);
  const kategori = document.getElementById('inputKategori').value;
  const ket      = document.getElementById('inputKet').value.trim();
  const tgl      = document.getElementById('inputTanggal').value;

  if (!nominal || nominal <= 0) { showMsg('msgInput', 'Nominal harus diisi dan lebih dari 0', true); return; }
  if (!kategori)                { showMsg('msgInput', 'Pilih kategori terlebih dahulu', true);       return; }
  if (!tgl)                     { showMsg('msgInput', 'Tanggal harus diisi', true);                  return; }

  tambahTransaksi({ jenis: jenisAktif, nominal, kategori, keterangan: ket, tanggal: tgl });

  document.getElementById('inputNominal').value = '';
  document.getElementById('inputKet').value     = '';
  showMsg('msgInput', 'Transaksi berhasil disimpan!');
}

function initInputPage() {
  document.getElementById('inputTanggal').value = getTodayStr();
  setJenis('pemasukan');
}
