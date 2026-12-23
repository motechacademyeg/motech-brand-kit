/* توليد الهوية البصرية — منطق نقي: ألوان ثابتة من الاسم، تباين WCAG، مونوجرام، CSS. */

export function hashSeed(text) {
  const value = String(text ?? '');
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.min(Math.max(s, 0), 100) / 100;
  const light = Math.min(Math.max(l, 0), 100) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (channel) => Math.round((channel + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function hexToRgb(hex) {
  const clean = String(hex ?? '').replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

export function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function contrastRatio(a, b) {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function wcagLevel(ratio) {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA كبير';
  return 'مش كافي';
}

export function bestTextOn(hex) {
  return contrastRatio(hex, '#ffffff') >= contrastRatio(hex, '#111111') ? '#ffffff' : '#111111';
}

const INDUSTRY_TUNING = {
  tech: { saturation: 68, lightness: 46 },
  food: { saturation: 72, lightness: 48 },
  health: { saturation: 52, lightness: 42 },
  education: { saturation: 58, lightness: 44 },
  finance: { saturation: 46, lightness: 38 },
  creative: { saturation: 78, lightness: 52 },
  retail: { saturation: 74, lightness: 50 },
  other: { saturation: 62, lightness: 45 },
};

export function generatePalette(name, industry = 'other') {
  const seed = hashSeed(`${String(name ?? '').trim().toLowerCase()}|${industry}`);
  const tune = INDUSTRY_TUNING[industry] || INDUSTRY_TUNING.other;
  const hue = seed % 360;
  const secondaryHue = (hue + 32 + ((seed >> 3) % 40)) % 360;
  const accentHue = (hue + 180 + ((seed >> 6) % 30)) % 360;

  const primary = hslToHex(hue, tune.saturation, tune.lightness);
  const secondary = hslToHex(secondaryHue, Math.max(30, tune.saturation - 18), Math.min(60, tune.lightness + 8));
  const accent = hslToHex(accentHue, Math.min(90, tune.saturation + 10), Math.max(38, tune.lightness - 4));

  const neutrals = [
    hslToHex(hue, 12, 96),
    hslToHex(hue, 10, 88),
    hslToHex(hue, 8, 62),
    hslToHex(hue, 12, 28),
    hslToHex(hue, 16, 12),
  ];

  return { seed, hue, primary, secondary, accent, neutrals };
}

export function paletteReport(palette) {
  const colors = [
    ['الأساسي', palette.primary],
    ['الثانوي', palette.secondary],
    ['اللمسة', palette.accent],
    ...palette.neutrals.map((color, index) => [`محايد ${index + 1}`, color]),
  ];
  return colors.map(([label, hex]) => {
    const onWhite = contrastRatio(hex, '#ffffff');
    const onDark = contrastRatio(hex, '#111111');
    return {
      label,
      hex,
      onWhite,
      onDark,
      levelWhite: wcagLevel(onWhite),
      levelDark: wcagLevel(onDark),
      textOn: bestTextOn(hex),
    };
  });
}

const ARABIC_LETTER = /[\u0600-\u06FF]/;

export function monogram(name) {
  const words = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return 'م';
  if (words.length === 1) {
    const single = words[0];
    return ARABIC_LETTER.test(single) ? single.slice(0, 1) : single.slice(0, 2).toUpperCase();
  }
  const first = words[0].slice(0, 1);
  const second = words[1].slice(0, 1);
  return `${first}${second}`;
}

export function toCssVariables(name, palette) {
  const slug = String(name ?? 'brand')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-]/g, '')
    .replace(/^-+|-+$/g, '')
    .toLowerCase() || 'brand';
  const lines = [
    ':root {',
    `  --${slug}-primary: ${palette.primary};`,
    `  --${slug}-secondary: ${palette.secondary};`,
    `  --${slug}-accent: ${palette.accent};`,
  ];
  palette.neutrals.forEach((color, index) => {
    lines.push(`  --${slug}-neutral-${index + 1}: ${color};`);
  });
  lines.push(`  --${slug}-text: ${bestTextOn(palette.primary)};`);
  lines.push('}');
  return lines.join('\n');
}

export function buildSvgMark(mono, palette) {
  const text = String(mono ?? 'م').slice(0, 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="${text}">
  <rect width="120" height="120" rx="26" fill="${palette.primary}"/>
  <text x="60" y="62" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="${text.length > 1 ? 46 : 58}" font-weight="700" fill="${bestTextOn(palette.primary)}">${text}</text>
</svg>`;
}
