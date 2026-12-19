// Run with node scripts/check-parity.cjs from the project root.
const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const spec = require('./fixtures/figma-assets-and-icons.json');
const read = path => fs.readFileSync(path, 'utf8');
const directory = read('src/data/mockData.ts');
const registry = read('src/screens/registryPart1.ts') + read('src/screens/registryPart2.ts');
const imageTable = read('src/data/images.ts');
const renderer = read('src/components/DesignScreen.tsx');
const iconTable = read('src/data/figmaIcons.ts');
const files = fs.readdirSync('src/screens', {recursive:true});
const hashes = new Set();
for (const [id, frame] of Object.entries(spec)) {
  const key = id.toLowerCase();
  assert(directory.includes("id: '" + key + "'"), id + ' missing in screen menu');
  assert(registry.includes(key + ': ' + id + 'Screen'), id + ' missing in registry');
  const file = files.find(f => f.endsWith(id + 'Screen.tsx'));
  const src = read('src/screens/' + file);
  assert(!src.includes('StyleSheet.absoluteFillObject'));
  for (const img of frame.imgs) {
    const hash = img.hash;
    if (hashes.has(hash)) continue;
    const short = hash.slice(0,12);
    const name = imageTable.match(new RegExp('fig_' + short + '[.](jpg|png)'))?.[0];
    assert(name, short + ' not registered');
    const bytes = fs.readFileSync('assets/images/figma/' + name);
    assert.equal(crypto.createHash('sha1').update(bytes).digest('hex'), hash);
    hashes.add(hash);
  }
  if (id === 'S01') {
    assert(src.includes(frame.imgs[0].hash.slice(0,12)));
    continue;
  }
  assert(src.includes('Figma ' + frame.frameId + ' '));
  for (const [,hash] of src.matchAll(/"image"\s*:\s*"([a-f0-9]+)"/g)) {
    assert(frame.imgs.some(img=>img.hash.startsWith(hash)), id+' unexpected image '+hash);
  }
  for (const [,icon] of src.matchAll(/"icon"\s*:\s*"(\w+)"/g)) {
    assert(new RegExp('\\b'+icon+'\\b').test(iconTable), id+' unknown icon '+icon);
  }
  for (const [,target] of src.matchAll(/"to"\s*:\s*"([^"]+)"/g)) {
    assert(['BACK','SET_VARIABLE'].includes(target)||spec[target.toUpperCase()], id+' bad route '+target);
  }
}
assert(renderer.includes('resizeMode="cover"'));
assert(renderer.includes('strokeWidth={1.65}'));
console.log(Object.keys(spec).length+' screens, '+hashes.size+' verified image hashes.');
