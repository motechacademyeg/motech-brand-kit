import test from 'node:test';
import assert from 'node:assert/strict';

import {
  bestTextOn,
  buildSvgMark,
  contrastRatio,
  generatePalette,
  hashSeed,
  hexToRgb,
  hslToHex,
  monogram,
  paletteReport,
  relativeLuminance,
  toCssVariables,
  wcagLevel,
} from './brand.js';

test('hashSeed ثابت لنفس النص ومختلف لنص تاني', () => {
  assert.equal(hashSeed('مو تك'), hashSeed('مو تك'));
  assert.notEqual(hashSeed('مو تك'), hashSeed('مو تك ٢'));
  assert.ok(Number.isInteger(hashSeed('x')));
});

test('hexToRgb بيقرأ الصيغتين', () => {
  assert.deepEqual(hexToRgb('#ffffff'), { r: 255, g: 255, b: 255 });
  assert.deepEqual(hexToRgb('000'), { r: 0, g: 0, b: 0 });
  assert.equal(hexToRgb('zzz'), null);
});

test('hslToHex بيرجع أحمر صريح', () => {
  assert.equal(hslToHex(0, 100, 50), '#ff0000');
  assert.equal(hslToHex(120, 100, 50), '#00ff00');
});

test('التباين: أبيض على أسود = 21', () => {
  assert.equal(contrastRatio('#ffffff', '#000000'), 21);
  assert.equal(contrastRatio('#ffffff', '#111111'), 18.88);
});

test('التباين: نفس اللون = 1', () => {
  assert.equal(contrastRatio('#0f7a5f', '#0f7a5f'), 1);
});

test('wcagLevel بيرتب المستويات', () => {
  assert.equal(wcagLevel(21), 'AAA');
  assert.equal(wcagLevel(5), 'AA');
  assert.equal(wcagLevel(3.5), 'AA كبير');
  assert.equal(wcagLevel(1.4), 'مش كافي');
});

test('bestTextOn بيختار الأبيض على الغامق والأسود على الفاتح', () => {
  assert.equal(bestTextOn('#0b1e2d'), '#ffffff');
  assert.equal(bestTextOn('#f7f4ec'), '#111111');
});

test('generatePalette ثابتة لنفس الاسم', () => {
  const a = generatePalette('مو تك', 'tech');
  const b = generatePalette('مو تك', 'tech');
  assert.deepEqual(a, b);
  assert.match(a.primary, /^#[0-9a-f]{6}$/);
  assert.equal(a.neutrals.length, 5);
});

test('أسماء مختلفة بتطلع لوحات مختلفة', () => {
  const a = generatePalette('النور', 'retail');
  const b = generatePalette('الفجر', 'retail');
  assert.notEqual(a.primary, b.primary);
});

test('نفس الاسم بمجال مختلف بيغير اللوحة', () => {
  const tech = generatePalette('مو تك', 'tech');
  const food = generatePalette('مو تك', 'food');
  assert.notEqual(tech.primary, food.primary);
});

test('paletteReport بيحسب التباين لكل لون', () => {
  const report = paletteReport(generatePalette('مو تك', 'tech'));
  assert.equal(report.length, 8);
  for (const row of report) {
    assert.ok(row.onWhite >= 1);
    assert.ok(['#ffffff', '#111111'].includes(row.textOn));
  }
});

test('monogram بيدّي أول حرفين للعربي وحرفين للإنجليزي', () => {
  assert.equal(monogram('مو تك'), 'مت');
  assert.equal(monogram('MoTech'), 'MO');
  assert.equal(monogram(''), 'م');
  assert.equal(monogram('أحمد'), 'أ');
});

test('toCssVariables بيطلع متغيرات صحيحة', () => {
  const palette = generatePalette('مو تك', 'tech');
  const css = toCssVariables('Mo Tech', palette);
  assert.ok(css.startsWith(':root {'));
  assert.ok(css.includes('--mo-tech-primary: ' + palette.primary));
  assert.ok(css.includes('--mo-tech-neutral-5: ' + palette.neutrals[4]));
  assert.ok(css.trim().endsWith('}'));
});

test('buildSvgMark بيطلع SVG بلون الأساسي والنص', () => {
  const palette = generatePalette('مو تك', 'tech');
  const svg = buildSvgMark('مت', palette);
  assert.ok(svg.startsWith('<svg'));
  assert.ok(svg.includes(palette.primary));
  assert.ok(svg.includes('>مت<'));
});

test('relativeLuminance: أبيض = 1 وأسود = 0', () => {
  assert.equal(Math.round(relativeLuminance('#ffffff')), 1);
  assert.equal(relativeLuminance('#000000'), 0);
});
