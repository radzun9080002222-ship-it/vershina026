import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { TARIFFS } from '../src/data.ts';

const expected = { regular: [150, 6000], general: [230, 6000], 'after-renovation': [280, 6000] };
for (const [id, [rate, minimum]] of Object.entries(expected)) {
  const tariff = TARIFFS.find(t => t.id === id);
  assert.ok(tariff, `Missing tariff ${id}`);
  assert.equal(tariff.rate, rate);
  assert.equal(tariff.minPrice, minimum);
  for (const area of [25, 40, 60, 100, 300]) {
    assert.equal(Math.max(tariff.rate * area, tariff.minPrice), Math.max(rate * area, minimum));
  }
}
const turnkey = TARIFFS.find(t => t.id === "turnkey");
assert.equal(turnkey.minPrice, 6000);
assert.deepEqual(turnkey.rateOptions.map(t => t.rate), [410,500]);
const calc = readFileSync('src/components/Calculator.tsx', 'utf8');
assert.ok(calc.includes('min={25}'));
assert.ok(calc.includes('const [area, setArea] = useState(25)'), 'Calculator must start at minimum 25 m²');
assert.ok(calc.includes('calculateVisit(rate && area > 0 ? [rate * area] : [])'));
const html = readFileSync('dist/index.html', 'utf8');
const { theme } = JSON.parse(readFileSync('site-theme.json', 'utf8'));
assert.ok(['standard-v1', 'newyear-v2', 'winter-v3'].includes(theme), 'Unknown site theme');
assert.deepEqual([...html.matchAll(/data-site-theme="([^"]+)"/g)].map(([, value]) => value), [theme], 'Exactly one selected theme must be prerendered');
const newYear = theme === 'newyear-v2';
const winter = theme === 'winter-v3';
assert.equal(html.includes('winter-lights-right'), newYear, 'Seasonal lights must match the selected theme');
assert.equal(html.includes('Пусть дома пахнет'), newYear, 'Closing section must match the selected theme');
assert.ok(html.includes(winter ? '/images/winter-stavropol-1120.webp' : newYear ? '/images/stavropol-festive-living-room-1120.webp' : '/images/hero-stavropol.webp'), 'Missing hero photo for the selected theme');
assert.equal(html.includes('snow-layout'), winter, 'Winter layout must match the selected theme');
assert.equal(html.includes('data-winter-closing'), winter, 'Winter closing must match the selected theme');
if (winter) {
  assert.equal((html.match(/data-monthly-cleaning-badge/g) ?? []).length, 1, 'Expected one live area badge');
  assert.ok(html.includes('Чисто. в Ставрополе') && html.includes('Тифлисские ворота'), 'Missing Stavropol title or landmark');
  assert.ok(!/к новому году|Керч|Митридат/i.test(html), 'Stale seasonal or city copy');
  for (const asset of ['winter-bough', 'winter-frost', 'winter-snow']) {
    assert.ok(existsSync('dist/images/' + asset + '.webp'), 'Missing ' + asset);
  }
  for (const width of [560, 840, 1120]) {
    const path = '/images/winter-stavropol-' + width + '.webp';
    assert.ok(html.includes(path) && existsSync('dist' + path), 'Missing ' + path);
  }
}
assert.ok(!existsSync('dist/site-theme.json'), 'Theme configuration must not be published as a site control');
const metrika = readFileSync('dist/metrika.js', 'utf8');
assert.ok(metrika.includes('var id = 116319135;'), 'Wrong city counter for chisto026.ru');
for (const goal of ['click_phone','click_max','click_telegram','click_whatsapp','calc_interaction']) assert.ok(metrika.includes(goal), 'Missing goal event '+goal);
assert.ok(html.includes('https://chisto026.ru/'));
assert.ok(html.includes('Ставрополе'));
assert.ok(!/Воронеж|Балаших|Сочи|vershina-36|112470058/.test(html));
for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
  const url = match[1].split(/[?#]/)[0];
  if (/^(?:\.\/|\/)?(?:assets|images)\//.test(url)) {
    assert.ok(existsSync(`dist/${url.replace(/^(?:\.\/|\/)/, '')}`), `Missing asset ${url}`);
  }
}
for (const file of ['CNAME', 'favicon.ico', 'robots.txt', 'sitemap.xml', 'privacy.html', 'site.webmanifest', 'images/og-stavropol.png']) {
  assert.ok(existsSync(`dist/${file}`), `Missing file ${file}`);
}
assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'chisto026.ru');
for (const name of ['robots.txt', 'sitemap.xml', 'privacy.html']) {
  const text = readFileSync(`dist/${name}`, 'utf8');
  assert.ok(text.includes('chisto026.ru'));
  assert.ok(!/vershina-36|Воронеж/.test(text));
}
for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
console.log(`Ставрополь release check: ${theme}, SEO, assets, prices, minima and calculator formula OK.`);
