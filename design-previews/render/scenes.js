const OR='#d9783f', CLAY='#c9876a', CREAM='#f7efe6', INK='#2b2724';
module.exports = {
 hero: { w: 2400, h: 1500, bg: '#f2dccb', floor: '#c9b2a2', cam: [0, 4.4, 18], look: [0.6, 2.6, 0], fov: 30, items: [
  { k: 'arch', solid: 1, c: '#e8c0a3', w: 7.5, h: 9.5, x: 5.4, z: -4 },
  { k: 'plinth', c: '#f6e7da', r: 2.6, h: 1.2, x: 5.4, z: -.5 },
  { k: 'box', c: OR, ink: '#fff7f0', t: 'EFILYM', s: 'everyday, with care', x: 4.2, y: 1.2, z: -.6, ry: .35 },
  { k: 'bottle', c: '#e9a274', cap: INK, s: 'No. 01', x: 6.8, y: 1.2, z: .2, ry: -.3 },
  { k: 'jar', c: CREAM, cap: OR, sc: .75, x: 1.0, z: 1.2 },
  { k: 'tube', c: '#fbf4ee', cap: OR, s: 'daily', sc: .8, x: -0.4, z: -.6, ry: .4 },
  { k: 'ball', c: '#f0b48b', r: .55, x: 8.8, z: 1.6 },
  { k: 'ring', c: '#d9a77e', r: .9, t: .1, x: 2.4, z: 2.6 } ] },
 story: { w: 1500, h: 1800, bg: '#efe2d5', floor: '#c5b6a7', cam: [0, 4, 15], look: [0, 3.2, 0], fov: 34, sun: [6, 12, 8], items: [
  { k: 'arch', c: CLAY, w: 6.4, h: 9, z: -2 },
  { k: 'plinth', c: '#f7ece2', r: 1.7, h: 1.6, z: -1.4 },
  { k: 'bottle', c: '#efc3a2', cap: INK, s: 'MYLIFE', x: 0, y: 1.6, z: -1.4, sc: 1.05 },
  { k: 'ball', c: OR, r: .45, x: 2.6, z: 1 } ] },
 drop: { w: 2400, h: 1350, bg: '#2a2522', floor: '#28231f', cam: [0, 3.6, 16], look: [0, 2, 0], fov: 30, exp: .6, sun: [-6, 12, 9], items: [
  { k: 'block', c: '#4a403a', w: 9, h: 1.1, d: 3.6, z: -.5 },
  { k: 'box', c: OR, ink: '#fff7f0', t: 'DROP 01', s: 'EFILYM', x: -2.4, y: 1.1, z: -.5, ry: .3 },
  { k: 'box', c: '#f3e6da', t: 'EFILYM', s: 'limited', w: 2, h: 2.6, d: 1.4, x: .8, y: 1.1, z: -.6, ry: -.2 },
  { k: 'bottle', c: '#e9a274', cap: '#f3e6da', s: 'No. 01', x: 3.3, y: 1.1, z: -.2, sc: .85 },
  { k: 'ball', c: '#f0b48b', r: .5, x: 5.4, z: 1.4 } ] },
 beauty: { w: 1200, h: 1500, bg: '#f4d9d0', floor: '#caafa5', cam: [0, 3.4, 13], look: [0, 1.8, 0], fov: 32, items: [
  { k: 'plinth', c: '#fbeee8', r: 2.4, h: .8, z: -.5 },
  { k: 'bottle', c: '#f2b8a4', cap: '#e9d7cf', s: 'serum', x: -.9, y: .8, z: -.8, sc: .85 },
  { k: 'tube', c: '#fdf6f2', cap: '#d98c78', s: 'balm', sc: .7, x: 1, y: .8, z: -.2, ry: -.3 },
  { k: 'jar', c: '#f7e8e2', cap: '#d98c78', sc: .55, x: .4, y: .8, z: 1.1 } ] },
 fashion: { w: 1200, h: 1500, bg: '#e9e1d6', floor: '#beb4a8', cam: [0, 3.8, 13], look: [0, 2.2, 0], fov: 32, items: [
  { k: 'arch', solid: 1, c: '#cdbba7', w: 5, h: 7.5, z: -3 },
  { k: 'box', c: '#f4ede4', t: 'EFILYM', s: 'wear', w: 3.2, h: 1.1, d: 2.4, x: 0, z: 0, ry: .2 },
  { k: 'box', c: '#b9895f', ink: '#fff', t: 'EFILYM', s: 'wear', w: 2.8, h: .9, d: 2.1, x: 0, y: 1.15, z: 0, ry: -.1 },
  { k: 'ring', c: '#c79a6b', r: .8, t: .08, x: 2.2, z: 1.6 } ] },
 tech: { w: 1200, h: 1500, bg: '#dfe2e4', floor: '#b5b8bb', cam: [0, 3.6, 13], look: [0, 2, 0], fov: 32, items: [
  { k: 'block', c: '#eef0f1', w: 5, h: 1, d: 3 },
  { k: 'box', c: INK, ink: '#f3e6da', t: 'EFILYM', s: 'tech', w: 1.9, h: 3.4, d: .9, x: -.6, y: 1, z: -.3, ry: .3 },
  { k: 'box', c: OR, ink: '#fff', t: 'E', s: '', w: 1.4, h: 1.4, d: 1.4, x: 1.4, y: 1, z: .2, ry: -.4 },
  { k: 'ball', c: '#f4f5f6', r: .4, x: -2.8, z: 1.4 } ] },
 home: { w: 1200, h: 1500, bg: '#e7e0cf', floor: '#bdb5a3', cam: [0, 3.8, 13], look: [0, 1.9, 0], fov: 32, items: [
  { k: 'plinth', c: '#c7b48f', r: 2.2, h: .5, z: -.4 },
  { k: 'jar', c: '#f6f0e4', cap: '#8a7552', sc: .9, x: -.8, y: .5, z: -.6 },
  { k: 'jar', c: '#cf9f6d', cap: '#f6f0e4', sc: .6, x: 1.2, y: .5, z: .2 },
  { k: 'bottle', c: '#a9b48f', cap: '#f6f0e4', s: 'home', sc: .7, x: .3, y: .5, z: -1.6 } ] },
 gifts: { w: 1200, h: 1500, bg: '#f1d3bf', floor: '#c7a894', cam: [0, 4, 13], look: [0, 1.9, 0], fov: 32, items: [
  { k: 'box', c: OR, ink: '#fff', t: 'EFILYM', s: 'a gift', w: 2.6, h: 2.6, d: 2.6, x: -.6, z: -.6, ry: .5 },
  { k: 'box', c: '#fbf1e8', t: 'E', s: '', w: 1.5, h: 1.5, d: 1.5, x: 1.6, z: .5, ry: -.3 },
  { k: 'ball', c: '#e9a274', r: .45, x: -2.6, z: 1.6 } ] },
};
