// Dynamic programming over fret positions, the same idea as Easy Arrange's fingering search.
const OPEN = [64, 59, 55, 50, 45, 40]; // high E to low E, MIDI
// Bends only go on the three thin strings from fret 5 up, where a hand can really do them.
const spots = ({ m, bend }, frets = 15) =>
  OPEN.flatMap((o, s) => (m - o >= 1 && m - o <= frets && (!bend || (s < 3 && m - o >= 5)) ? [{ s, f: m - o }] : []));
const step = (a, b) => Math.abs(a.f - b.f) + Math.abs(a.s - b.s) * 0.25;

// sign 1 finds the easiest route, -1 the hardest. pins = { noteIndex: spot } forces a note somewhere.
function route(notes, sign = 1, pins = {}) {
  const at = (i) => (pins[i] ? [pins[i]] : spots(notes[i]));
  const pick = (list) => list.reduce((a, b) => (sign * b.cost < sign * a.cost ? b : a));
  let best = at(0).map((p) => ({ cost: 0, path: [p] }));
  for (let i = 1; i < notes.length; i++)
    best = at(i).map((p) => pick(best.map((b) => ({ cost: b.cost + step(b.path.at(-1), p), path: [...b.path, p] }))));
  return pick(best).path;
}
const travel = (path) => path.slice(1).reduce((n, p, i) => n + Math.abs(p.f - path[i].f), 0);

if (typeof require !== 'undefined' && require.main === module) {
  const assert = require('assert');
  const { PROJECTS, PIECES } = require('./projects.js');
  const cost = (p) => p.slice(1).reduce((n, x, i) => n + step(p[i], x), 0);
  for (const [name, { order, notes }] of Object.entries(PIECES)) {
    assert.deepEqual([...order].sort(), Object.keys(PROJECTS).sort());
    assert.equal(new Set(notes.map((n) => n.m)).size, order.length);
    for (const pins of [{}, { 2: spots(notes[2]).at(-1) }]) {
      const all = notes.reduce((ps, n, i) => ps.flatMap((p) => (pins[i] ? [pins[i]] : spots(n)).map((x) => [...p, x])), [[]]);
      assert.equal(cost(route(notes, 1, pins)), Math.min(...all.map(cost)));
      assert.equal(cost(route(notes, -1, pins)), Math.max(...all.map(cost)));
    }
    console.log('ok', name, 'easiest', travel(route(notes)), 'hardest', travel(route(notes, -1)));
  }
}
