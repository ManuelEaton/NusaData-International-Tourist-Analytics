/* ==========================================================================
   1. DATASET KUNJUNGAN WISATAWAN MANCANEGARA (BPS 2024–2026)
   ========================================================================== */
const DATASET = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  monthly: {
    '2024': [927746, 1062149, 1041861, 1066958, 1145499, 1197941, 1310756, 1339946, 1279258, 1193867, 1092067, 1228630],
    '2025': [1156012, 1022894, 984769, 1164539, 1306000, 1417096, 1481346, 1505220, 1394910, 1348993, 1199007, 1405860],
    '2026': [1188420, 1159690, 1088166, 1248651, 1382087, 1386575, 1525037, 1599660, 1427114, 1326997, null, null]
  },
  continents: [
    {
      id: 'ASEAN',
      label: 'ASEAN',
      alias: 'Asia Tenggara',
      y2024: 4650000,
      y2025: 5149484,
      y2026: 5342071,
      countries: [
        { name: 'Malaysia', y2024: 1883007, y2025: 2189550, y2026: 2316818 },
        { name: 'Singapura', y2024: 1112024, y2025: 1195672, y2026: 1238588 },
        { name: 'Timor Leste', y2024: 632921, y2025: 791096, y2026: 774280 },
        { name: 'Indonesia (Lintas/Paspor)', y2024: 467712, y2025: 521224, y2026: 565282 },
        { name: 'Filipina', y2024: 285000, y2025: 325000, y2026: 352000 },
        { name: 'Thailand', y2024: 240000, y2025: 268000, y2026: 289000 }
      ]
    },
    {
      id: 'ASIA',
      label: 'Asia (Non-ASEAN)',
      alias: 'Asia Timur, Selatan & Eurasia',
      y2024: 2680000,
      y2025: 2935300,
      y2026: 3199698,
      countries: [
        { name: 'Tiongkok (RRT)', y2024: 1008732, y2025: 1137883, y2026: 1340159 },
        { name: 'India', y2024: 583040, y2025: 604132, y2026: 594643 },
        { name: 'Korea Selatan', y2024: 364391, y2025: 419871, y2026: 394334 },
        { name: 'Jepang', y2024: 282000, y2025: 312000, y2026: 338000 },
        { name: 'Taiwan', y2024: 195000, y2025: 215000, y2026: 234000 },
        { name: 'Hong Kong', y2024: 120000, y2025: 142000, y2026: 170956 }
      ]
    },
    {
      id: 'EUROPE',
      label: 'Eropa',
      alias: 'Eropa Barat, Utara & Eurasia',
      y2024: 2040000,
      y2025: 2139727,
      y2026: 2064579,
      countries: [
        { name: 'Inggris (UK)', y2024: 336935, y2025: 355994, y2026: 348179 },
        { name: 'Prancis', y2024: 275000, y2025: 291000, y2026: 278400 },
        { name: 'Jerman', y2024: 268000, y2025: 279000, y2026: 261116 },
        { name: 'Belanda', y2024: 212000, y2025: 218000, y2026: 201737 },
        { name: 'Rusia', y2024: 145000, y2025: 178000, y2026: 200107 },
        { name: 'Italia & Spanyol', y2024: 198000, y2025: 205000, y2026: 198500 }
      ]
    },
    {
      id: 'OCEANIA',
      label: 'Oseania / Australia',
      alias: 'Australia & Pasifik',
      y2024: 1580000,
      y2025: 1744834,
      y2026: 1892404,
      countries: [
        { name: 'Australia', y2024: 1385177, y2025: 1464708, y2026: 1582535 },
        { name: 'Selandia Baru', y2024: 128000, y2025: 142000, y2026: 155400 },
        { name: 'Papua Nugini & Pasifik', y2024: 66823, y2025: 138126, y2026: 154469 }
      ]
    },
    {
      id: 'AMERICA',
      label: 'Amerika',
      alias: 'Amerika Utara & Selatan',
      y2024: 482000,
      y2025: 515593,
      y2026: 524668,
      countries: [
        { name: 'Amerika Serikat', y2024: 347826, y2025: 346583, y2026: 353007 },
        { name: 'Kanada', y2024: 82000, y2025: 94000, y2026: 97200 },
        { name: 'Brasil & Amerika Latin', y2024: 52174, y2025: 75010, y2026: 74461 }
      ]
    },
    {
      id: 'MENA',
      label: 'Timur Tengah',
      alias: 'GCC & Levant',
      y2024: 198000,
      y2025: 213175,
      y2026: 215049,
      countries: [
        { name: 'Arab Saudi', y2024: 96000, y2025: 104000, y2026: 106800 },
        { name: 'Uni Emirat Arab', y2024: 52000, y2025: 56000, y2026: 57100 },
        { name: 'Qatar, Kuwait & Lainnya', y2024: 50000, y2025: 53175, y2026: 51149 }
      ]
    },
    {
      id: 'AFRICA',
      label: 'Afrika',
      alias: 'Afrika Selatan, Utara & Sub-Sahara',
      y2024: 71000,
      y2025: 83666,
      y2026: 93928,
      countries: [
        { name: 'Afrika Selatan', y2024: 34000, y2025: 40200, y2026: 45800 },
        { name: 'Mesir & Afrika Utara', y2024: 19000, y2025: 22400, y2026: 25100 },
        { name: 'Nigeria, Kenya & Lainnya', y2024: 18000, y2025: 21066, y2026: 23028 }
      ]
    }
  ]
};

/* ==========================================================================
   2. STATE & HELPERS
   ========================================================================== */
const THEME_STORAGE_KEY = 'nusadata_theme';
const YEAR_COLORS = { '2024': '#94a3b8', '2025': '#f59e0b', '2026': '#14b8a6' };

let activeYear = 'ALL';
let activeContinent = 'ALL';
let searchQuery = '';
let trendChartInstance = null;
let continentChartInstance = null;
let ndvfMode = 'official';

const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);
const isDark = () => document.body.classList.contains('dark-mode');

function yearField(year) {
  if (year === '2024') return 'y2024';
  if (year === '2025') return 'y2025';
  return 'y2026';
}

function getContinentValue(c, year) {
  return year === 'ALL' ? c.y2026 : c[yearField(year)];
}

function getContinentDisplayName(id) {
  if (!id || id === 'ALL') return 'Semua Kawasan';
  const found = DATASET.continents.find((c) => c.id === id);
  return found ? `${found.label} (${found.alias})` : id;
}

/* ==========================================================================
   3. THEME SWITCHER (LIGHT / AUTO / DARK)
   ========================================================================== */
const systemDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function getSavedThemeMode() {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'auto') return val;
  } catch (_) {}
  return 'auto';
}

function resolveDark(mode) {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return systemDarkQuery ? systemDarkQuery.matches : false;
}

function applyThemeMode(mode, persist = true) {
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (_) {}
  }

  const dark = resolveDark(mode);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.body.classList.toggle('dark-mode', dark);
  document.body.classList.toggle('light-mode', !dark);

  document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
    const active = btn.dataset.themeChoice === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  renderCharts();
}

/* ==========================================================================
   4. KPI CARDS, CONTINENT CARDS, PLANE ANIMATION & DATA TABLE
   ========================================================================== */
function renderKPIs() {
  const total2026 = DATASET.continents.reduce((s, c) => s + c.y2026, 0);
  const total2025 = DATASET.continents.reduce((s, c) => s + c.y2025, 0);
  const total2024 = DATASET.continents.reduce((s, c) => s + c.y2024, 0);
  const yoy = (((total2026 - total2025) / total2025) * 100).toFixed(2);
  const vs24 = (((total2026 - total2024) / total2024) * 100).toFixed(2);

  const peak2026 = Math.max(...DATASET.monthly['2026'].filter((v) => v !== null));
  const topContinent = [...DATASET.continents].sort((a, b) => b.y2026 - a.y2026)[0];

  const kpis = [
    {
      label: activeYear === 'ALL' ? 'Total Kunjungan (2026 Jan–Okt)' : `Total Kawasan (${activeYear})`,
      value: fmt(activeYear === '2024' ? total2024 : activeYear === '2025' ? total2025 : total2026),
      trend: `${yoy >= 0 ? '+' : ''}${yoy}% vs 2025 | +${vs24}% vs 2024`
    },
    {
      label: 'Puncak Bulanan Tertinggi',
      value: fmt(peak2026),
      trend: 'Agustus 2026 (Peak Season)'
    },
    {
      label: 'Kawasan Terbesar',
      value: topContinent.label,
      trend: `${fmt(topContinent.y2026)} kunjungan (2026)`
    },
    {
      label: 'Cakupan Benua & Region',
      value: `${DATASET.continents.length} Kawasan`,
      trend: 'Amerika, Asia, Eropa, Australia, Afrika, Oseania'
    }
  ];

  document.getElementById('kpiGrid').innerHTML = kpis
    .map(
      (k) => `
      <div class="kpi">
        <small>${k.label}</small>
        <strong>${k.value}</strong>
        <span>${k.trend}</span>
      </div>`
    )
    .join('');
}

function renderContinentCards() {
  const total2026 = DATASET.continents.reduce((s, c) => s + c.y2026, 0);
  const container = document.getElementById('continentCards');

  container.innerHTML = DATASET.continents
    .map((c) => {
      const val = getContinentValue(c, activeYear);
      const yoy = (((c.y2026 - c.y2025) / c.y2025) * 100).toFixed(2);
      const share = ((c.y2026 / total2026) * 100).toFixed(1);
      const selected = activeContinent === c.id ? 'selected' : '';
      return `
        <div class="continent-card ${selected}" data-continent="${c.id}">
          <div class="top-row">
            <strong>${c.label}</strong>
            <span class="badge-yoy ${yoy >= 0 ? 'badge-up' : 'badge-down'}">${yoy >= 0 ? '+' : ''}${yoy}%</span>
          </div>
          <div class="num">${fmt(val)}</div>
          <div class="sub">${c.alias} • Pangsa ${share}%</div>
        </div>`;
    })
    .join('');

  container.querySelectorAll('.continent-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.continent;
      switchContinentWithPlane(activeContinent === id ? 'ALL' : id);
    });
  });
}

function syncContinentButtons() {
  document.querySelectorAll('[data-continent-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.continentFilter === activeContinent);
  });
}

function switchContinentWithPlane(nextId) {
  if (activeContinent === nextId) return;

  const overlay = document.getElementById('planeTransition');
  const badge = document.getElementById('planeBadge');

  if (!overlay) {
    activeContinent = nextId;
    syncContinentButtons();
    renderAll();
    return;
  }

  if (badge) badge.textContent = `✈ Menuju ${getContinentDisplayName(nextId)}`;

  overlay.classList.remove('is-flying');
  void overlay.offsetWidth;
  overlay.classList.add('is-flying');

  const motionAnim = document.getElementById('planeMotionAnim');
  if (motionAnim && typeof motionAnim.beginElement === 'function') {
    try {
      motionAnim.beginElement();
    } catch (_) {}
  }

  clearTimeout(overlay._midTimer);
  overlay._midTimer = setTimeout(() => {
    activeContinent = nextId;
    syncContinentButtons();
    renderAll();
  }, 340);

  clearTimeout(overlay._endTimer);
  overlay._endTimer = setTimeout(() => {
    overlay.classList.remove('is-flying');
  }, 820);
}

function renderTable() {
  const tbody = document.getElementById('detailTableBody');
  const rows = [];

  DATASET.continents.forEach((c) => {
    if (activeContinent !== 'ALL' && c.id !== activeContinent) return;
    c.countries.forEach((ct) => {
      if (searchQuery && !ct.name.toLowerCase().includes(searchQuery) && !c.label.toLowerCase().includes(searchQuery)) {
        return;
      }
      const yoy = ((ct.y2026 - ct.y2025) / ct.y2025) * 100;
      rows.push({
        country: ct.name,
        continent: c.label,
        y2024: ct.y2024,
        y2025: ct.y2025,
        y2026: ct.y2026,
        yoy
      });
    });
  });

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);">Tidak ada data yang cocok dengan filter.</td></tr>';
    return;
  }

  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td><strong>${r.country}</strong></td>
        <td>${r.continent}</td>
        <td class="num-col">${fmt(r.y2024)}</td>
        <td class="num-col">${fmt(r.y2025)}</td>
        <td class="num-col"><strong>${fmt(r.y2026)}</strong></td>
        <td class="num-col">
          <span class="badge-yoy ${r.yoy >= 0 ? 'badge-up' : 'badge-down'}">
            ${r.yoy >= 0 ? '+' : ''}${r.yoy.toFixed(2)}%
          </span>
        </td>
      </tr>`
    )
    .join('');
}

/* ==========================================================================
   5. CHARTS (CHART.JS + CANVAS 2D FALLBACK)
   ========================================================================== */
function getCountrySeries() {
  const rows = [];
  DATASET.continents.forEach((c) => {
    if (activeContinent !== 'ALL' && c.id !== activeContinent) return;
    c.countries.forEach((ct) => rows.push(ct));
  });
  rows.sort((a, b) => b.y2026 - a.y2026);
  const topRows = activeContinent === 'ALL' ? rows.slice(0, 10) : rows;
  return {
    labels: topRows.map((r) => r.name),
    y2024: topRows.map((r) => r.y2024),
    y2025: topRows.map((r) => r.y2025),
    y2026: topRows.map((r) => r.y2026),
    rows: topRows
  };
}

function getMonthlySeriesForRegion(yr) {
  const base = DATASET.monthly && DATASET.monthly[yr] ? DATASET.monthly[yr] : [];
  if (!activeContinent || activeContinent === 'ALL') {
    return { values: base };
  }
  const cont = DATASET.continents.find((c) => c.id === activeContinent);
  if (!cont) {
    return { values: base };
  }
  const field = yearField(yr);
  const totalYear = DATASET.continents.reduce((s, c) => s + (c[field] || 0), 0) || 1;
  const ratio = (cont[field] || 0) / totalYear;
  const values = base.map((v) => (v === null || v === undefined ? null : Math.round(v * ratio)));
  return { values };
}

function drawFallbackTrend(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(rect.width, 280);
  const h = Math.max(rect.height, 220);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const pad = { top: 24, right: 14, bottom: 30, left: 50 };
  const pw = w - pad.left - pad.right;
  const ph = h - pad.top - pad.bottom;

  const years = activeYear === 'ALL' ? ['2024', '2025', '2026'] : [activeYear];
  const vals = years.flatMap((y) => getMonthlySeriesForRegion(y).values.filter((v) => v !== null));
  const minV = Math.min(...vals) * 0.92;
  const maxV = Math.max(...vals) * 1.04;

  ctx.strokeStyle = isDark() ? '#243247' : '#e2e8f0';
  ctx.fillStyle = isDark() ? '#94a3b8' : '#64748b';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = minV + ((maxV - minV) / 4) * i;
    const y = pad.top + ph - (ph * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + pw, y);
    ctx.stroke();
    ctx.fillText((v / 1e6).toFixed(2) + ' Jt', pad.left - 6, y + 4);
  }

  ctx.textAlign = 'center';
  DATASET.months.forEach((m, i) => {
    const x = pad.left + (pw / (DATASET.months.length - 1)) * i;
    ctx.fillText(m, x, h - 8);
  });

  years.forEach((yr) => {
    const arr = getMonthlySeriesForRegion(yr).values;
    const pts = [];
    arr.forEach((v, i) => {
      if (v !== null) {
        pts.push({
          x: pad.left + (pw / (DATASET.months.length - 1)) * i,
          y: pad.top + ph - ((v - minV) / (maxV - minV)) * ph
        });
      }
    });
    if (!pts.length) return;
    ctx.strokeStyle = YEAR_COLORS[yr];
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();
  });
}

function drawFallbackContinent(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(rect.width, 280);
  const h = Math.max(rect.height, 220);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const series = getCountrySeries();
  const labels = series.labels;
  const values = series.rows.map((r) => (activeYear === 'ALL' ? r.y2026 : r[yearField(activeYear)]));
  const maxV = Math.max(...values, 1) * 1.1;

  const pad = { top: 14, right: 16, bottom: 26, left: 122 };
  const pw = Math.max(w - pad.left - pad.right, 80);
  const ph = Math.max(h - pad.top - pad.bottom, 80);

  ctx.strokeStyle = isDark() ? '#243247' : '#e2e8f0';
  ctx.fillStyle = isDark() ? '#94a3b8' : '#64748b';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  for (let i = 0; i <= 3; i++) {
    const v = (maxV / 3) * i;
    const x = pad.left + (pw * i) / 3;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, pad.top + ph);
    ctx.stroke();
    ctx.fillText((v / 1e6).toFixed(1) + ' Jt', x, h - 8);
  }

  const slot = ph / Math.max(labels.length, 1);
  const bh = Math.min(slot * 0.62, 22);
  labels.forEach((lbl, i) => {
    const val = values[i] || 0;
    const bw = (val / maxV) * pw;
    const y = pad.top + slot * i + (slot - bh) / 2;
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(pad.left, y, bw, bh);

    ctx.textAlign = 'right';
    ctx.fillStyle = isDark() ? '#94a3b8' : '#334155';
    const shortLbl = lbl.length > 18 ? lbl.slice(0, 17) + '…' : lbl;
    ctx.fillText(shortLbl, pad.left - 8, y + bh / 2 + 3);
  });
}

function renderCharts() {
  const trendCanvas = document.getElementById('trendChart');
  const contCanvas = document.getElementById('continentChart');
  if (!trendCanvas || !contCanvas) return;

  if (trendChartInstance) trendChartInstance.destroy();
  if (continentChartInstance) continentChartInstance.destroy();

  if (typeof window.Chart !== 'undefined') {
    const tickColor = isDark() ? '#94a3b8' : '#64748b';
    const gridColor = isDark() ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.08)';
    const series = getCountrySeries();

    const trendDatasets =
      activeYear === 'ALL'
        ? [
            {
              label: '2024',
              data: series.y2024,
              borderColor: YEAR_COLORS['2024'],
              backgroundColor: 'transparent',
              fill: false,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.5
            },
            {
              label: '2025',
              data: series.y2025,
              borderColor: YEAR_COLORS['2025'],
              backgroundColor: 'transparent',
              fill: false,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.5
            },
            {
              label: '2026 (Jan–Okt)',
              data: series.y2026,
              borderColor: YEAR_COLORS['2026'],
              backgroundColor: 'rgba(20, 184, 166, 0.16)',
              fill: true,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.5
            }
          ]
        : [
            {
              label: `Tahun ${activeYear}`,
              data: series[yearField(activeYear)],
              borderColor: YEAR_COLORS[activeYear] || '#14b8a6',
              backgroundColor: 'rgba(20, 184, 166, 0.14)',
              fill: true,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.5
            }
          ];

    trendChartInstance = new Chart(trendCanvas.getContext('2d'), {
      type: 'line',
      data: { labels: series.labels, datasets: trendDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: tickColor, boxWidth: 18, padding: 14, font: { size: 11 } }
          }
        },
        scales: {
          x: { ticks: { color: tickColor }, grid: { color: gridColor } },
          y: {
            ticks: { color: tickColor, callback: (v) => (v / 1e6).toFixed(2) + ' Jt' },
            grid: { color: gridColor }
          }
        }
      }
    });

    const barDatasets =
      activeYear === 'ALL'
        ? [
            { label: '2024', data: series.y2024, backgroundColor: YEAR_COLORS['2024'], borderRadius: 5 },
            { label: '2025', data: series.y2025, backgroundColor: YEAR_COLORS['2025'], borderRadius: 5 },
            { label: '2026', data: series.y2026, backgroundColor: YEAR_COLORS['2026'], borderRadius: 5 }
          ]
        : [
            {
              label: `Tahun ${activeYear}`,
              data: series[yearField(activeYear)],
              backgroundColor: YEAR_COLORS[activeYear] || '#14b8a6',
              borderRadius: 5
            }
          ];

    continentChartInstance = new Chart(contCanvas.getContext('2d'), {
      type: 'bar',
      data: { labels: series.labels, datasets: barDatasets },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: tickColor, boxWidth: 18, padding: 14, font: { size: 11 } }
          }
        },
        scales: {
          x: {
            ticks: { color: tickColor, callback: (v) => (v / 1e6).toFixed(1) + ' Jt' },
            grid: { color: gridColor }
          },
          y: { ticks: { color: tickColor }, grid: { color: gridColor } }
        }
      }
    });
  } else {
    drawFallbackTrend(trendCanvas);
    drawFallbackContinent(contCanvas);
  }
}

function renderAll() {
  renderKPIs();
  renderContinentCards();
  renderTable();
  renderCharts();
}

/* ==========================================================================
   6. PUSAT MASUKAN PENGUNJUNG (PHP + MYSQL + FALLBACK LOKAL/SHEETS)
   ========================================================================== */
function getGuestId() {
  let id = localStorage.getItem('nusadata_guest_id');
  if (!id) {
    id = 'GUEST-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    localStorage.setItem('nusadata_guest_id', id);
  }
  return id;
}

function setNdvfMode(mode) {
  ndvfMode = mode;
  const offBox = document.getElementById('ndvf-official-box');
  const gstBox = document.getElementById('ndvf-guest-box');
  const emailInput = document.getElementById('ndvf-email');
  const guestInput = document.getElementById('ndvf-guest-id');
  const btnO = document.getElementById('ndvf-btn-official');
  const btnG = document.getElementById('ndvf-btn-guest');

  if (!offBox || !gstBox) return;

  if (mode === 'official') {
    offBox.classList.remove('is-hidden');
    gstBox.classList.add('is-hidden');
    if (emailInput) emailInput.required = true;
    btnO?.classList.add('is-active');
    btnG?.classList.remove('is-active');
  } else {
    offBox.classList.add('is-hidden');
    gstBox.classList.remove('is-hidden');
    if (emailInput) emailInput.required = false;
    if (guestInput) guestInput.value = getGuestId();
    btnG?.classList.add('is-active');
    btnO?.classList.remove('is-active');
  }
}

async function handleNdvfSubmit(e) {
  e.preventDefault();
  const statusEl = document.getElementById('ndvf-status');
  const formEl = document.getElementById('ndvf-form');

  const payload = {
    mode: ndvfMode,
    guest_id: ndvfMode === 'guest' ? getGuestId() : null,
    email: ndvfMode === 'official' ? document.getElementById('ndvf-email').value.trim() : null,
    category: document.getElementById('ndvf-category').value,
    message: document.getElementById('ndvf-message').value.trim(),
    created_at: new Date().toISOString(),
    page_url: window.location.href
  };

  try {
    const logs = JSON.parse(localStorage.getItem('nusadata_visitor_feedback') || '[]');
    logs.push(payload);
    localStorage.setItem('nusadata_visitor_feedback', JSON.stringify(logs));
  } catch (_) {}

  const phpEndpoint = window.NUSADATA_PHP_ENDPOINT || 'api/simpan_feedback.php';
  const sheetsEndpoint = window.NUSADATA_SHEETS_ENDPOINT || '';

  statusEl.className = 'feedback-status';
  statusEl.textContent = 'Menyimpan ke database...';

  try {
    const response = await fetch(phpEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Server PHP tidak aktif.');
    }

    const result = await response.json();
    if (!response.ok || result.status !== 'sukses') {
      throw new Error(result.pesan || 'Gagal menyimpan data ke database.');
    }

    statusEl.className = 'feedback-status is-success';
    statusEl.textContent = `Berhasil tersimpan di database (${result.tabel.toUpperCase()} #${result.id})!`;
    formEl.reset();
    setNdvfMode(ndvfMode);
  } catch (_) {
    if (sheetsEndpoint) {
      try {
        await fetch(sheetsEndpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        statusEl.className = 'feedback-status is-success';
        statusEl.textContent = 'Laporan & masukan berhasil dikirim ke Google Sheets!';
        formEl.reset();
        setNdvfMode(ndvfMode);
        return;
      } catch (_) {}
    }

    const identity = ndvfMode === 'guest' ? payload.guest_id : payload.email;
    statusEl.className = 'feedback-status is-warn';
    statusEl.textContent = `Tercatat di penyimpanan lokal browser (${identity}). Jalankan via server PHP/MySQL untuk simpan ke database.`;
    formEl.reset();
    setNdvfMode(ndvfMode);
  }
}

/* ==========================================================================
   7. INISIALISASI EVENT & RENDER AWAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyThemeMode(getSavedThemeMode(), false);

  document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
    btn.addEventListener('click', () => applyThemeMode(btn.dataset.themeChoice, true));
  });

  if (systemDarkQuery) {
    const onSystemChange = () => {
      if (getSavedThemeMode() === 'auto') applyThemeMode('auto', false);
    };
    if (systemDarkQuery.addEventListener) systemDarkQuery.addEventListener('change', onSystemChange);
    else if (systemDarkQuery.addListener) systemDarkQuery.addListener(onSystemChange);
  }

  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeYear = btn.dataset.year;
      document.querySelectorAll('[data-year]').forEach((b) => b.classList.toggle('active', b === btn));
      renderAll();
    });
  });

  document.querySelectorAll('[data-continent-filter]').forEach((btn) => {
    btn.addEventListener('click', () => switchContinentWithPlane(btn.dataset.continentFilter));
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderTable();
    });
  }

  window.addEventListener('resize', () => {
    if (typeof window.Chart === 'undefined') {
      drawFallbackTrend(document.getElementById('trendChart'));
      drawFallbackContinent(document.getElementById('continentChart'));
    }
  });

  document.querySelectorAll('[data-ndvf-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setNdvfMode(btn.dataset.ndvfMode));
  });

  const ndvfForm = document.getElementById('ndvf-form');
  if (ndvfForm) {
    ndvfForm.addEventListener('submit', handleNdvfSubmit);
    setNdvfMode('official');
  }

  renderAll();
});
