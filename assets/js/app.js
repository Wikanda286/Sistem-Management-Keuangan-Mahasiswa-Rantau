function buildMonthOptions(selectId, selectedVal) {
  const sel    = document.getElementById(selectId);
  const range  = getBulanRange();
  sel.innerHTML = '';
  range.forEach(ym => {
    const opt        = document.createElement('option');
    opt.value        = ym;
    opt.textContent  = getBulanName(ym);
    if (ym === selectedVal) opt.selected = true;
    sel.appendChild(opt);
  });
}

function initMonthFilters() {
  const cur = getCurrentBulan();
  buildMonthOptions('bulanFilter', cur);
  buildMonthOptions('filterBulanLaporan', 'all');
  const allOpt = document.createElement('option');
  allOpt.value = 'all';
  allOpt.textContent = 'Semua Bulan';
  const sel = document.getElementById('filterBulanLaporan');
  sel.insertBefore(allOpt, sel.firstChild);
  sel.value = 'all';
}

function showPage(p) {
  const pages = ['dashboard', 'input', 'laporan'];
  pages.forEach(pg => {
    const pageEl = document.getElementById('page-' + pg);
    const navEl  = document.getElementById('nav-' + pg);
    if (!pageEl || !navEl) return;
    const isActive = pg === p;
    pageEl.style.display = isActive ? 'block' : 'none';
    navEl.classList.toggle('active', isActive);
  });
  closeMobileMenu();
  if (p === 'dashboard') refreshDashboard();
  if (p === 'laporan')   renderLaporan();
  if (p === 'input')     initInputPage();
}

function toggleMobileMenu() {
  document.getElementById('navMenu').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('navMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  seedSampleData();
  initMonthFilters();
  showPage('dashboard');
});
