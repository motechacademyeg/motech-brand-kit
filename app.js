import {
  bestTextOn,
  buildSvgMark,
  generatePalette,
  hashSeed,
  monogram,
  paletteReport,
  toCssVariables,
} from './brand.js';

const $ = (id) => document.getElementById(id);

const INDUSTRY_LABEL = {
  tech: 'تقني / برمجيات',
  food: 'أكل ومطاعم',
  health: 'صحة',
  education: 'تعليم',
  finance: 'مالية',
  creative: 'إبداعي / تصميم',
  retail: 'تجارة',
  other: 'مجال عام',
};

let palette = null;
let svg = '';

function badge(level) {
  const cls = level === 'AAA' || level === 'AA' ? 'ok' : level === 'AA كبير' ? 'warn' : 'bad';
  return `<span class="badge ${cls}">${level}</span>`;
}

function render() {
  const name = $('name').value.trim() || 'مشروع';
  const industry = $('industry').value;

  palette = generatePalette(name, industry);
  const report = paletteReport(palette);
  const mono = monogram(name);

  $('brand-name').textContent = name;
  $('brand-sub').textContent = `${INDUSTRY_LABEL[industry]} · درجة اللون ${palette.hue}°`;

  const monoBox = $('mono');
  monoBox.textContent = mono;
  monoBox.style.background = palette.primary;
  monoBox.style.color = bestTextOn(palette.primary);

  const swatches = $('swatches');
  swatches.textContent = '';
  for (const row of report) {
    const card = document.createElement('div');
    card.className = 'swatch';
    card.innerHTML = `
      <div class="chip" style="background:${row.hex};color:${row.textOn}">${row.label}</div>
      <div class="info">
        <span class="hex">${row.hex}</span>
        <span>على الأبيض ${row.onWhite}:1 ${badge(row.levelWhite)}</span>
        <span>على الأسود ${row.onDark}:1 ${badge(row.levelDark)}</span>
      </div>
    `;
    swatches.append(card);
  }

  svg = buildSvgMark(mono, palette);
  $('svg-preview').innerHTML = svg;
  $('css').value = toCssVariables(name, palette);
}

$('name').addEventListener('input', render);
$('industry').addEventListener('change', render);

$('shuffle').addEventListener('click', () => {
  const name = $('name').value.trim() || 'مشروع';
  const seed = hashSeed(`${name}|${$('industry').value}`) + 1 + Math.floor(Math.random() * 6);
  $('name').value = `${name} ${seed % 97}`;
  render();
  $('status').textContent = 'لوحة جديدة — الاسم اللي فوق اتغيّر عشان اللوحة تتغير.';
  setTimeout(() => { $('status').textContent = ''; }, 4000);
});

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('css').value);
    $('status').textContent = 'الـCSS اتنسخ ✓';
  } catch {
    $('status').textContent = 'معرفتش أنسخ — حدد النص وانسخه بإيدك.';
  }
  setTimeout(() => { $('status').textContent = ''; }, 3000);
});

$('download-svg').addEventListener('click', () => {
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'monogram.svg';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
});

render();
