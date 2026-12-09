const WELL = { bg: '#f1ebe4', floor: '#ddd4ca' }, ALT = { bg: '#f2dccb', floor: '#dcc2ae' };
const P = {
 b1: [{ k: 'dropper', c: '#f1dcc7', cap: '#f3e6da', s: 'glow serum', sc: 1 }],
 b2: [{ k: 'jar', c: '#f7efe6', cap: '#d9783f', sc: 1.2 }],
 b3: [{ k: 'pot', c: '#f2b8a0', sc: .9, x: -1.6 }, { k: 'pot', c: '#d98c84', sc: .9, x: 0, z: .4 }, { k: 'pot', c: '#b8644a', sc: .9, x: 1.6 }],
 b4: [{ k: 'roller', c: '#c07a35', s: 'oud & rose', sc: 1.3 }],
 b5: [{ k: 'tube', c: '#fbf4ee', cap: '#d9783f', s: 'face wash', sc: 1 }],
 h1: [{ k: 'mug', c: '#efe6d8', x: -1.1, ry: .3 }, { k: 'mug', c: '#e7d9c4', x: 1.2, z: -.6, ry: 2.6 }],
 h2: [{ k: 'cushion', c: '#f0bfa0' }],
 h3: [{ k: 'candle', c: '#b8692b', s: 'amber', sc: 1.2 }],
 t1: [{ k: 'buds', c: '#f5f1ea' }],
 t2: [{ k: 'bank', c: '#d8c6ae' }],
 t3: [{ k: 'cable', c: '#f3ece2', c2: '#d6c1a6' }],
 a1: [{ k: 'watch', strap: '#a86d43', dial: '#f5eee4' }],
 a2: [{ k: 'watch', strap: '#c9c5bf', metal: 1, dial: '#e6d3bb' }],
 a3: [{ k: 'wallet', c: '#a86d43' }],
 a4: [{ k: 'tote', c: '#efe4d3', h: '#a86d43' }],
};
const out = {};
for (const [id, items] of Object.entries(P)) {
  const flat = ['a1', 'a2', 'a3', 't2', 't3'].includes(id);
  const camA = flat ? [0, 9, 7] : [0, 3, 12.5], lookA = flat ? [0, .4, 0] : [0, 1.7, 0];
  const camB = flat ? [5, 5, 8] : [5.5, 4.5, 10.5], lookB = flat ? [0, .3, 0] : [0, 1.5, 0];
  out[`p-${id}-1`] = { w: 1000, h: 1250, ...WELL, cam: camA, look: lookA, fov: 30, exp: .7, sun: [-6, 12, 8], items };
  out[`p-${id}-2`] = { w: 1000, h: 1250, ...ALT, cam: camB, look: lookB, fov: 30, exp: .72, sun: [7, 11, 5], items: [{ k: 'plinth', c: '#f7ece2', r: 3.2, h: .35 }, ...items.map(i => ({ ...i, y: (i.y || 0) + .35 }))] };
}
module.exports = out;
