let pieChartInstance = null;

function refreshDashboard() {
  const bulan  = document.getElementById('bulanFilter').value;
  const semua  = getData();
  const filter = semua.filter(d => getBulan(d.tanggal) === bulan);

  const masuk    = filter.filter(d => d.jenis === 'pemasukan');
  const keluar   = filter.filter(d => d.jenis === 'pengeluaran');
  const totalIn  = masuk.reduce((s, d) => s + d.nominal, 0);
  const totalOut = keluar.reduce((s, d) => s + d.nominal, 0);
  const sisa     = totalIn - totalOut;

  document.getElementById('totalIn').textContent  = formatRp(totalIn);
  document.getElementById('totalOut').textContent = formatRp(totalOut);
  document.getElementById('countIn').textContent  = masuk.length  + ' transaksi';
  document.getElementById('countOut').textContent = keluar.length + ' transaksi';

  const sisaEl = document.getElementById('sisaSaldo');
  sisaEl.textContent = formatRp(sisa);
  sisaEl.style.color = sisa >= 0 ? '#2dd4a0' : '#f87171';
  document.getElementById('statusSaldo').textContent =
    sisa >= 0 ? 'Keuangan aman' : 'Melebihi pemasukan';
  document.getElementById('dashSubtitle').textContent = getBulanName(bulan);

  const katMap = {};
  keluar.forEach(d => { katMap[d.kategori] = (katMap[d.kategori] || 0) + d.nominal; });
  const labels = Object.keys(katMap);
  const vals   = labels.map(l => katMap[l]);

  if (pieChartInstance) pieChartInstance.destroy();
  const ctxPie = document.getElementById('pieChart');

  if (labels.length > 0) {
    pieChartInstance = new Chart(ctxPie, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: vals,
          backgroundColor: WARNA_PIE.slice(0, labels.length),
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        cutout: '60%',
      },
    });

    document.getElementById('pieLegend').innerHTML = labels.map((l, i) =>
      `<span style="display:flex;align-items:center;gap:4px;">
        <span style="width:8px;height:8px;border-radius:2px;background:${WARNA_PIE[i]};display:inline-block;"></span>
        <span style="color:#8b91a8;">${l}</span>
      </span>`
    ).join('');
  } else {
    if (pieChartInstance) { pieChartInstance.destroy(); pieChartInstance = null; }
    document.getElementById('pieLegend').innerHTML =
      '<span style="color:#8b91a8;font-size:12px;">Belum ada pengeluaran bulan ini</span>';
  }

  const recent   = [...filter].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5);
  const recentEl = document.getElementById('recentList');

  if (recent.length === 0) {
    recentEl.innerHTML = '<div style="color:#8b91a8;font-size:12px;text-align:center;padding:20px 0;">Belum ada transaksi bulan ini</div>';
  } else {
    recentEl.innerHTML = recent.map(d => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);">
        <div>
          <div style="font-size:13px;">${d.kategori}</div>
          <div style="font-size:11px;color:#8b91a8;">${d.tanggal}${d.keterangan ? ' · ' + d.keterangan : ''}</div>
        </div>
        <div style="font-size:13px;font-weight:500;color:${d.jenis === 'pemasukan' ? '#2dd4a0' : '#f87171'};">
          ${d.jenis === 'pemasukan' ? '+' : '-'} ${formatRp(d.nominal)}
        </div>
      </div>
    `).join('');
  }
}
