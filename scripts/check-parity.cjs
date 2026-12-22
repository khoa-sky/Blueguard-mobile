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
    assert(src.includes(hash.slice(0,12)), id + ' missing Figma image ' + hash);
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
// Five archived Figma assets remain bundled but are absent from the current frames.
const archived = [
  '3d4f6be8781ebab2311353a29b7cf3e428220bb9',
  '63b31dc9b83858c89a0377fb1417c8840d4b97de',
  'ba328e358b81e657603d275de296a5af0d319b66',
  '8dc07f03ebe0be5b80f3faf8b36132b0c49eae09',
  '7d72f17c0377c0af0bac516154c5a620a82d00aa',
];
for (const hash of archived) {
  const file = fs.readdirSync('assets/images/figma').find(name => name.startsWith('fig_'+hash.slice(0,12)));
  assert(file);
  assert.equal(crypto.createHash('sha1').update(fs.readFileSync('assets/images/figma/'+file)).digest('hex'), hash);
}
console.log(Object.keys(spec).length+' screens, '+hashes.size+' current and '+archived.length+' archived image hashes verified.');
const ts = require('typescript');
const {createRequire} = require('node:module');
const source = require.resolve('../src/data/prototype.ts');
const compiled = ts.transpileModule(read(source), {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true},
});
const runtime = {};
require('node:vm').runInNewContext(compiled.outputText, {exports: runtime, require: createRequire(source)});
const {events, state, execute} = runtime;
const defaults = {...state};
const panels = require('../src/data/auxiliary.json');
assert.equal(events.length, 100 + panels.length);
assert.equal(Object.keys(spec).length, 100);
function checkActions(actions, targets) {
  for (const [kind, ...args] of actions) {
    if (kind === 'if') {
      for (const [, branch] of args) checkActions(branch, targets);
    } else if (kind === 'set') assert(Object.hasOwn(defaults, args[0]), args[0]);
    else if (!['BACK','CLOSE'].includes(kind)) {
      assert(['OVERLAY','NAVIGATE','SWAP'].includes(kind));
      assert(Number.isInteger(args[0]) && args[0] > 0 && args[0] <= events.length, 'Invalid route '+args[0]);
      targets.add(args[0]);
      if (args[1]) {
        assert(['fade', 'moveLeft'].includes(args[1].type));
        assert(Number.isFinite(args[1].ms) && args[1].ms >= 0);
      }
    }
  }
}
// This traverses all possible branches, even ones disabled by the initial state.
const reachable = new Set([1]);
for (const page of reachable) {
  for (const event of events[page - 1]) {
    checkActions(event.actions, reachable);
    Object.assign(state, defaults);
    execute(event.actions, () => {});
  }
}
assert.equal(reachable.size, events.length, 'Unreachable Figma frame');
Object.assign(state, defaults);
function tap(page, name) {
  const entry = events[page-1].find(e => e.n === name);
  assert(entry, name);
  let result;
  if (!entry.visible || state[entry.visible]) {
    execute(entry.actions, (kind, target) => {result = [kind, target]});
  }
  return result;
}
assert.deepEqual(tap(2,'Tiếp tục'), ['NAVIGATE',4]);
assert.deepEqual(tap(7,'Email'), ['OVERLAY',119]);
assert.equal(events[41].find(e => e.delay).delay, 3);
assert.deepEqual(tap(42,'S42 — Đang gửi báo cáo'), ['NAVIGATE',43]);
assert.equal(tap(5,'Xác minh'), undefined);
for (const key of [2,3,4,5]) {
  execute(events[4].filter(e => e.n === 'Frame')[key-1].actions, () => {});
}
assert.deepEqual(tap(5,'Xác minh'), ['NAVIGATE',6]);
Object.assign(state, defaults);
for (let question = 1; question <= 3; question++) {
  tap(86, 'Lựa chọn C');
  const result = tap(86, 'Kiểm tra đáp án');
  if (question < 3) assert.equal(state['4084:1'], question + 1);
  else assert.deepEqual(result, ['NAVIGATE',87]);
}
console.log(events.flat().length+' prototype events, '+panels.length+' auxiliary frames checked.');
