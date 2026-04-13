let barChartInstance = null;

function renderLaporan() {
  const semua  = getData();
  const filter = document.getElementById('filterBulanLaporan').value;
  const data   = filter === 'all' ? semua : semua.filter(d => getBulan(d.tanggal) === filter);
  const sorted = [...data].sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  const tbl = document.getElementById('laporanTable');
  if (sorted.length === 0) {
    tbl.innerHTML = '<div style="color:#8b91a8;text-align:center;padding:24px 0;font-size:13px;">Belum ada transaksi</div>';
  } else {
    tbl.innerHTML = `
      <div class="table-header">
        <span>Tanggal</span><span>Kategori / Keterangan</span><span>Jenis</span><span class="col-nominal">Nominal</span>
      </div>
      ${sorted.map(d => `
        <div class="table-row">
          <span style="color:#8b91a8;">${d.tanggal}</span>
          <div>
            <div>${d.kategori}</div>
            ${d.keterangan ? `<div style="font-size:11px;color:#8b91a8;">${d.keterangan}</div>` : ''}
          </div>
          <span class="badge badge-${d.jenis}">${d.jenis}</span>
          <span class="col-nominal" style="text-align:right;font-weight:500;color:${d.jenis === 'pemasukan' ? '#2dd4a0' : '#f87171'};">
            ${d.jenis === 'pemasukan' ? '+' : '-'}${formatRp(d.nominal).replace('Rp ', '')}
          </span>
        </div>
      `).join('')}
    `;
  }

  const range  = getBulanRange();
  const dataIn  = range.map(b => semua.filter(d => getBulan(d.tanggal) === b && d.jenis === 'pemasukan').reduce((s, d) => s + d.nominal, 0));
  const dataOut = range.map(b => semua.filter(d => getBulan(d.tanggal) === b && d.jenis === 'pengeluaran').reduce((s, d) => s + d.nominal, 0));

  const hasData = dataIn.some(v => v > 0) || dataOut.some(v => v > 0);
  const displayRange  = hasData ? range  : range.slice(11, 14);
  const displayLabels = displayRange.map(getBulanLabel);
  const displayIn     = hasData ? dataIn  : dataIn.slice(11, 14);
  const displayOut    = hasData ? dataOut : dataOut.slice(11, 14);

  if (barChartInstance) barChartInstance.destroy();
  barChartInstance = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels: displayLabels,
      datasets: [
        { label: 'Pemasukan',   data: displayIn,  backgroundColor: 'rgba(45,212,160,0.7)',  borderRadius: 4 },
        { label: 'Pengeluaran', data: displayOut, backgroundColor: 'rgba(248,113,113,0.7)', borderRadius: 4 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#8b91a8', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: {
          ticks: {
            color: '#8b91a8',
            font: { size: 11 },
            callback: v => 'Rp ' + (v / 1000).toFixed(0) + 'k',
          },
          grid: { color: 'rgba(255,255,255,0.04)' },
        },
      },
    },
  });

  const sumEl = document.getElementById('monthSummary');
  const rows  = range.map((b, i) => {
    const inc = dataIn[i], out = dataOut[i], sisa = inc - out;
    if (inc === 0 && out === 0) return '';
    return `
      <div style="padding:10px;background:rgba(255,255,255,0.03);border-radius:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:13px;font-weight:500;">${getBulanLabel(b)}</span>
          <span style="font-size:12px;color:${sisa >= 0 ? '#2dd4a0' : '#f87171'};">
            ${sisa >= 0 ? '+' : ''}${formatRp(sisa)}
          </span>
        </div>
        <div style="font-size:11px;color:#8b91a8;">
          Masuk: ${formatRp(inc)} · Keluar: ${formatRp(out)}
        </div>
      </div>
    `;
  }).filter(Boolean).join('');

  sumEl.innerHTML = rows || '<div style="color:#8b91a8;font-size:12px;">Belum ada data</div>';
}
