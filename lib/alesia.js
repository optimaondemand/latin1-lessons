/* Obsidio Alesiae: a 3D walk along Caesar's siege works at Alesia (Latin 1 S2, Module 4, Lesson 4.06).
   Caesar, Bellum Gallicum 7.68 to 7.89 (52 BCE). The student walks between the two Roman lines, from the place where Caesar first looks up at
   the hill town to the gate where Vercingetorix gives himself up: the rampart rising, the watch, the ditches and hidden traps, the people of
   the town sent out, the relief army on the far hills, the last attack on the wall, and the surrender. Eight stops, each a Latin sentence
   with one gap: four on the 4th conjugation (one tense each), four on is, ea, id.
   Only Latin taught by Lesson 4.06. No spoken Latin: on-screen text and sounds only. Nothing is shown that Caesar does not report.
   Markup: <div class="alesia" data-cfg="games/alesia-m04.json"></div> + <script src="../lib/alesia.js"></script>
   Built from the same kit as castra.js (Latin 1), inferi.js (Latin 2) and rhodanus.js (Latin 3). Fires 'mw-game' at the end.
   Every moving thing is placed by pose() from the numbers in this.K (one per staged beat, 0 to 1), so every moment of every
   beat can be checked by the shared check kit (fourday/latin/games/kit). */
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var DIR = SRC ? SRC.replace(/[^\/]*$/, '') : '../lib/';
  var THREE, ASSET = {};
  var CSS = [
    '.ca{font-family:"Segoe UI",Lato,Arial,sans-serif;color:#3b2a1a;border:2px solid #8a6a43;border-radius:6px;background:#f6eedb;margin:18px 0;overflow:hidden;user-select:none}',
    '.ca-head{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(#fbf5e4,#efe2c2);border-bottom:2px solid #8a6a43;flex-wrap:wrap}',
    '.ca-title{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:26px;color:#7a2e1c;line-height:1.05;font-weight:bold}',
    '.ca-title small{display:block;font-family:"Segoe UI",Arial,sans-serif;font-weight:600;font-size:13px;color:#6b5d4a;letter-spacing:.04em}',
    '.ca-btns{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}',
    '.ca-hb{font:600 14px "Segoe UI",Arial,sans-serif;border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:6px;padding:4px 10px;cursor:pointer}.ca-hb:hover{background:#fdeec8}',
    '.ca-stage{position:relative;background:#1a2230;overflow:hidden;outline:none;height:580px}',
    '.ca:fullscreen{display:flex;flex-direction:column;width:100vw;height:100vh;margin:0;border:0;border-radius:0}.ca:fullscreen .ca-stage{flex:1;height:auto}',
    '.ca-stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}.ca-stage canvas.hot{cursor:pointer}',
    '.ca-obj{position:absolute;z-index:3;left:12px;top:12px;max-width:58%;background:rgba(43,29,18,.86);color:#fff5df;font:600 16px/1.35 "Segoe UI",Arial,sans-serif;padding:8px 14px;border-radius:10px}',
    '.ca-obj b{color:#f3cf7a}',
    '.ca-prog{position:absolute;z-index:3;right:12px;top:12px;background:rgba(43,29,18,.86);color:#f3cf7a;font:700 15px "Segoe UI",Arial,sans-serif;padding:6px 12px;border-radius:14px}',
    '.ca-help{position:absolute;z-index:2;right:12px;top:50px;background:rgba(255,248,230,.92);font:13.5px/1.5 "Segoe UI",Arial,sans-serif;padding:6px 10px;border-radius:8px;border:1px solid #c9b58a;max-width:250px}',
    '.ca-help kbd,.ca-card kbd{font:700 12px "Segoe UI";border:1px solid #b9a77f;border-bottom-width:2px;border-radius:4px;padding:0 4px;background:#fff}',
    '.ca-luca{position:absolute;z-index:3;left:12px;bottom:12px;display:flex;align-items:flex-end;gap:8px;max-width:min(620px,72%);pointer-events:none}',
    '.ca-luca img{width:92px;height:auto;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}',
    '.ca-luca .b{background:rgba(255,250,236,.96);border:2px solid #8a6a43;border-radius:12px;padding:8px 12px;font:16px/1.45 "Segoe UI",Arial,sans-serif;color:#3b2a1a;margin-bottom:14px}',
    '.ca-luca .b b{color:#7a2e1c}',
    '.ca-label{position:absolute;transform:translate(-50%,-100%);pointer-events:none;background:#fff8e6;border:2px solid #2f6f73;color:#1f4f52;font:700 16px "Segoe UI";padding:1px 10px;border-radius:12px;white-space:nowrap;z-index:2;text-align:center}',
    '.ca-label i{display:block;font:600 12px "Segoe UI";font-style:normal;color:#6b5d4a}',
    '.ca-label.ok{border-color:#2A9D5C;background:#e7f5ea}.ca-label.hover{background:#ffe9a8;border-color:#a5482b;color:#5e2214}',
    '.ca-label.next{animation:capulse 1.6s infinite}@keyframes capulse{50%{box-shadow:0 0 0 6px rgba(243,207,122,.7)}}',
    '.ca-choose{position:absolute;z-index:5;left:50%;top:46%;transform:translate(-50%,-50%);width:min(660px,88%);background:#fbf6ea;border:2px solid #8a6a43;border-radius:10px;padding:16px 20px;box-shadow:0 10px 30px rgba(0,0,0,.45);display:none;max-height:92%;overflow:auto}',
    '.ca-choose.on{display:block}',
    '.ca-choose .k{font:700 12px "Segoe UI";letter-spacing:.14em;text-transform:uppercase;color:#a5482b}',
    '.ca-choose .s{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:30px;line-height:1.3;margin:8px 0 2px}',
    '.ca-choose .s .gap{display:inline-block;min-width:120px;border-bottom:3px solid #a5482b;color:#a5482b;text-align:center}',
    '.ca-choose .s .gap.ok{color:#1A6B3D;border-color:#2A9D5C}',
    '.ca-choose .en{font-size:17px;color:#5b4a35;margin-bottom:12px}',
    '.ca-choose .opts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}',
    '.ca-choose .opts button{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:27px;min-width:150px;padding:6px 16px;border:2px solid #2f6f73;background:#fff;color:#1f4f52;border-radius:10px;cursor:pointer}',
    '.ca-choose .opts button:hover{background:#e6f2f1}.ca-choose .opts button.no{border-color:#b9a77f;color:#9b8c70;background:#f1ead8;cursor:default;text-decoration:line-through}',
    '.ca-choose .opts button.yes{border-color:#2A9D5C;background:#e7f5ea;color:#1A6B3D}',
    '.ca-choose .fb{min-height:24px;margin-top:10px;font:600 16px/1.45 "Segoe UI";color:#9b2c1c}.ca-choose .fb.ok{color:#1A6B3D}',
    '.ca-choose .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
    '.ca-choose .row button{font:700 15px "Segoe UI";border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:16px;padding:5px 14px;cursor:pointer}',
    '.ca-forms{display:none;margin-top:10px;background:#fffaf0;border:1px solid #d9c9a6;border-left:6px solid #2f6f73;border-radius:6px;padding:8px 14px}',
    '.ca-forms.on{display:block}.ca-forms h4{font-family:Garamond,Georgia,serif;font-size:22px;margin:0 0 4px;color:#3b2a1a}',
    '.ca-forms table{border-collapse:collapse;font-size:19px}.ca-forms th{font:700 14px "Segoe UI";color:#6b5d4a;text-align:left;padding:3px 14px}',
    '.ca-forms td{padding:3px 14px;border-bottom:1px solid #eadfc4;font-family:Garamond,Georgia,serif}.ca-forms td:first-child{color:#6b5d4a;font:15px "Segoe UI"}',
    '.ca-card{position:absolute;z-index:6;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(30,20,12,.55)}',
    '.ca-card .in{width:min(680px,88%);background:#fbf6ea;border:2px solid #8a6a43;border-radius:10px;padding:20px 26px;box-shadow:0 10px 30px rgba(0,0,0,.45);max-height:92%;overflow:auto;display:flex;gap:18px;align-items:flex-start}',
    '.ca-card .in img{width:120px;flex:none}',
    '.ca-card h3{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:32px;color:#7a2e1c;margin:0 0 4px}',
    '.ca-card p,.ca-card li{font-size:16px;line-height:1.5}',
    '.ca-card .go,.ca-card .alt{font:700 18px "Segoe UI";background:#7a2e1c;color:#fff;border:0;border-radius:999px;padding:10px 26px;cursor:pointer;margin:8px 8px 0 0}',
    '.ca-card .alt{background:#fff8e6;color:#7a2e1c;border:2px solid #7a2e1c}',
    '.ca-conf{position:absolute;top:-16px;width:9px;height:14px;z-index:8;pointer-events:none;border-radius:2px}',
    '.ca-banner{position:absolute;z-index:9;left:50%;top:18px;transform:translateX(-50%);background:linear-gradient(#a3241a,#7a1810);color:#ffe9a0;border:3px solid #d9a930;border-radius:8px;padding:8px 26px;font:700 28px Garamond,"Palatino Linotype",Georgia,serif;letter-spacing:.06em;text-shadow:0 2px 3px rgba(0,0,0,.5);box-shadow:0 6px 20px rgba(0,0,0,.4);text-align:center;pointer-events:none}',
    '.ca-banner small{display:block;font:600 14px "Segoe UI";letter-spacing:.02em;color:#fff3cf}',
    '.ca-skip{position:absolute;z-index:8;right:14px;bottom:14px;font:700 15px "Segoe UI";background:rgba(255,248,230,.95);border:2px solid #8a6a43;border-radius:16px;padding:6px 14px;cursor:pointer}',
    '.ca-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;text-align:center;padding:20px;background:#1a2230}',
    '.ca-ldp{position:absolute;z-index:4;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(43,29,18,.8);color:#f3cf7a;font:600 14px "Segoe UI";padding:4px 12px;border-radius:12px}',
    '.ca-narr{position:absolute;z-index:4;left:8%;right:8%;top:64px;text-align:center;font:29px/1.3 Garamond,"Palatino Linotype",Georgia,serif;color:#fff6e2;text-shadow:0 2px 8px #000,0 0 4px #000,0 0 2px #000;opacity:0;transition:opacity .9s;pointer-events:none}.ca-narr.on{opacity:1}.ca-narr i{display:block;font:italic 17px "Segoe UI",Arial,sans-serif;color:#efe6d2;margin-top:3px}',
    '.ca-forms .nt{font-size:15px;color:#5b4a35;margin:6px 0 0}.ca-forms td{white-space:nowrap}.rho .ca-forms table{font-size:18px}.rho .ca-forms td{padding:3px 10px}.ale .ca-forms.wide table{font-size:17px}.ale .ca-forms.wide td,.ale .ca-forms.wide th{padding:3px 7px}.ale .ca-forms th{font-size:14px}',
    '.rho .ca-label{background:rgba(255,248,230,.94)}',
    '.rho .ca-stage{height:640px}.rho .ca-card h3{font-size:27px;letter-spacing:.02em;text-transform:none}.rho .ca-card p,.rho .ca-card li{font-size:15.5px;line-height:1.45}.rho .ca-card .in{padding:16px 22px}',
    ''
  ].join('\n');

  function addCSS() { if (document.getElementById('ale-css')) return; var s = document.createElement('style'); s.id = 'ale-css'; s.textContent = CSS; document.head.appendChild(s); }
  function h(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ease(k) { return k * k * (3 - 2 * k); }

  /* browser chimes (only for wrong answers and small clicks; the fanfares are recordings) */
  var AC = null, muted = false;
  try { muted = localStorage.getItem('dg-muted') === '1'; } catch (e) {}
  function ctx() { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, t, dur, type, vol) {
    var a = ctx(); if (!a || muted) return;
    var o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + t;
    o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol || .15, t0 + .02);
    g.gain.exponentialRampToValueAtTime(.001, t0 + dur); o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + .05);
  }
  function no() { tone(220, 0, .22, 'square', .06); }

  /* ================================================================== textures drawn in code */
  function canvasTex(w, hh, draw) { var c = document.createElement('canvas'); c.width = w; c.height = hh; draw(c.getContext('2d'), w, hh); var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function glowTex() {
    return canvasTex(256, 256, function (g, w) {
      var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,240,180,1)'); r.addColorStop(.25, 'rgba(255,205,90,.55)'); r.addColorStop(1, 'rgba(255,180,60,0)');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
    });
  }
  function raysTex() {
    return canvasTex(512, 512, function (g, w) {
      g.translate(w / 2, w / 2);
      for (var i = 0; i < 24; i++) { g.rotate(Math.PI * 2 / 24); var gr = g.createLinearGradient(0, 0, w / 2, 0); gr.addColorStop(0, 'rgba(255,230,150,.75)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(w / 2, -10); g.lineTo(w / 2, 10); g.fill(); }
    });
  }

  var BODY_BONES = /^Bip01_(Pelvis|Spine\d?|Neck|Head|[LR]_(Clavicle|UpperArm|Forearm|Hand|Finger\d+|Thigh|Calf|Foot|Toe0))\./;
  function cloneSkinned(src) {
    var c = src.clone(true), bones = {};
    c.traverse(function (o) { if (o.isBone) bones[o.name] = o; });
    c.traverse(function (o) { if (o.isSkinnedMesh) { var sk = o.skeleton, nb = sk.bones.map(function (b) { return bones[b.name]; }); o.bind(new THREE.Skeleton(nb, sk.boneInverses.map(function (m) { return m.clone(); })), o.bindMatrix.clone()); } });
    return c;
  }
  // Lucas's clips on the other men: only body rotations (no face, no scale), and the walk made "in place"
  function retarget(clip) {
    var drift = 0, tracks = [];
    clip.tracks.forEach(function (t) {
      if (!BODY_BONES.test(t.name) || /\.scale$/.test(t.name)) return;
      if (/\.position$/.test(t.name)) {
        if (!/^Bip01_Pelvis\./.test(t.name)) return;
        var v = t.values.slice(), n = t.times.length, dur = t.times[n - 1] || 1, d = [v[(n - 1) * 3] - v[0], v[(n - 1) * 3 + 1] - v[1], v[(n - 1) * 3 + 2] - v[2]];
        drift = Math.hypot(d[0], d[2]) > Math.abs(d[1]) ? Math.hypot(d[0], d[1], d[2]) : 0;
        if (drift) for (var i = 0; i < n; i++) { var f = t.times[i] / dur; v[i * 3] -= d[0] * f; v[i * 3 + 1] -= d[1] * f; v[i * 3 + 2] -= d[2] * f; }
        t = new THREE.VectorKeyframeTrack(t.name, t.times, v);
      }
      tracks.push(t);
    });
    var c = new THREE.AnimationClip(clip.name, clip.duration, tracks); c.drift = drift; return c;
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  // a steady pace with a short start and stop: distance done (0 to 1) after the share k of the time
  function trap(k) { var r = .14, v = 1 / (1 - r); return k < r ? v * k * k / (2 * r) : k > 1 - r ? 1 - v * (1 - k) * (1 - k) / (2 * r) : v * (k - r / 2); }
  function softTex(rgb) { return canvasTex(128, 128, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(' + rgb + ',1)'); r.addColorStop(.35, 'rgba(' + rgb + ',.45)'); r.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }); }
  function mixAng(a, b, k) { var d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * k; }
  // a walking line through some points: where you are after s meters, and which way you face
  function route(pts) {
    var L = [0], i; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    function xy(s) { s = clamp(s, 0, L[L.length - 1]); var j = 0; while (j < L.length - 2 && s > L[j + 1]) j++; var k = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]); return [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]; }
    return { len: L[L.length - 1], pts: pts, at: function (s) { var p = xy(s), a = xy(Math.max(0, Math.min(s, L[L.length - 1] - .9)) ), b = xy(Math.max(.9, Math.min(s + .9, L[L.length - 1]))); if (s > .45 && s < L[L.length - 1] - .45) { a = xy(s - .45); b = xy(s + .45); } return [p[0], p[1], Math.atan2(b[0] - a[0], b[1] - a[1])]; } };
  }
  // several shapes in one, so that thousands of them can be drawn in one go
  function mergeGeos(list) {
    var pos = [], nor = [], uv = []; list.forEach(function (g) { var n = g.index ? g.toNonIndexed() : g; pos.push.apply(pos, n.attributes.position.array); nor.push.apply(nor, n.attributes.normal.array); uv.push.apply(uv, n.attributes.uv.array); });
    var o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return o;
  }
  function stick(a, b, r0, r1, seg8) { var A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r1, r0, d.length(), seg8 || 6); g.applyMatrix4(new THREE.Matrix4().compose(A.clone().addScaledVector(d, .5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), new THREE.Vector3(1, 1, 1))); return g; }

  /* ================================================================== the lie of the land
     You walk toward -z, between the two Roman lines. On your right (+x) is the inner line, which faces the town: earth rampart (wall-walk at WY),
     palisade with battlements (WY + PAL = 3.55 m = 12 Roman feet, BG 7.72), then two ditches 15 feet wide (the farther one holds water), then the
     hidden works (7.73): five rows of sharpened branches, eight rows of pits with a stake ("lilies"), and barbed stakes sunk in the ground. Beyond them
     the open ground, the trench of 20 feet, the river at the foot of the hill, and Alesia on its hill. On your left (-x), across the camp, is the
     outer line, the same works turned the other way (7.74), and beyond it the hills where the relief army comes. */
  var WY = 2.3, GH = 3.1, PAL = 1.25, XW0 = .4, XW1 = 4.2, XPAL = 4.02, XLINE = 3.2, MIR = -50, GATE = [-86, -82.8], PLAT = [-90.5, -78.5], ZMIN = -97, ZMAX = 56.5, XN = 44, XO = -70;
  var CIP = [18.6, 19.6, 20.6, 21.6, 22.6], LIL0 = 25, LILD = .89, LX = [24.45, 31.75], LZ = [[46, -78], [-91, -148]], STIM = [33.2, 41];
  function inGate(z) { return z > GATE[0] && z < GATE[1]; }
  function inPlat(z) { return z > PLAT[0] && z < PLAT[1]; }
  // the breastwork: 1.25 m high, with an opening 0.8 m wide every 2 m between the battlements (loricam pinnasque, 7.72)
  function palH(z) { return ((z % 2) + 2) % 2 < .8 ? .8 : PAL; }
  // how much of the inner rampart stands at z (b = how far the first stretch has been built: 0 to 1)
  function hfac(z, b) { if (z > 46 || inGate(z)) return 0; if (z > 21) return Math.min(1, (46 - z) / 2.5) * lerp(.2, 1, b); return 1; }
  function prof(z, b) {
    var k = hfac(z, b), wy = WY * k, dk = (z > 47 || inPlat(z)) ? 0 : Math.min(1, (47 - z) / 2), d = -2.4 * dk;
    return [[XO, 0], [-66.6, 0], [-64.4, -2.4], [-62.2, 0], [-60.7, 0], [-58.5, -2.4], [-56.3, 0], [-55.8, 0], [-54.2, WY], [-50.4, WY], [-49.1, 0], [-12, 0],
      [XW0 - 1.3 * k, 0], [XW0, wy], [XW1, wy], [XW1 + 1.6 * k, 0], [6.3, 0], [8.5, d], [10.7, 0], [12.2, 0], [14.4, d], [16.6, 0], [LX[0], 0], [LX[1], 0], [XN, 0]];
  }
  var EARTH = { 1: 1, 2: 1, 4: 1, 5: 1, 7: 1, 8: 1, 9: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1 }, PITSEG = 22;
  function profY(x, z, b) { var p = prof(z, b), i = 0; if (x <= p[0][0]) return p[0][1]; while (i < p.length - 2 && x > p[i + 1][0]) i++; var a = p[i], c = p[i + 1]; return c[0] - a[0] < 1e-6 ? c[1] : lerp(a[1], c[1], clamp((x - a[0]) / (c[0] - a[0]), 0, 1)); }
  // the town side beyond the works: level ground, the trench of twenty feet (400 Roman feet out, 7.72), the river, the hill
  var TRENCH = [125, 131], ROADZ = -86.2;
  function hillK(z) { var d = (z + 30) / 400; return Math.max(0, 1 - d * d * d * d * 1.1); }
  function wallX(z) { var d = (z + 30) / 300; return 236 + 70 * d * d; }
  function townY(x, z) {
    if (x <= 122) return 0;
    var y = 0;
    if (x > TRENCH[0] && x < TRENCH[1] && !(z > -91 && z < -81.4)) return -3;
    if (x > 133 && x < 149) y -= 1.5 * Math.sin((x - 133) / 16 * Math.PI);
    if (x > 149) { var wx = wallX(z), u = clamp((x - 149) / (wx - 4 - 149), 0, 1), e = .3 * u + .7 * u * u; y += 58 * hillK(z) * e + e * (1 - e) * 8 * Math.sin(x * .05 + z * .031) + Math.min(1, u * 4) * (1 - e) * 1.4 * Math.sin(x * .13 + 1) * Math.sin(z * .09);
      if (x > wx) y += 30 * ease(seg(x, wx - 6, wx + 82)); }   // inside the wall the ground of the town rises a little, so its roofs stand one above another
    return y;
  }
  // the outer side: level ground, then the hill the relief army takes (not more than a mile from the works, 7.79), and higher hills behind
  function outY(x, z) {
    var u = -x, y = 0; if (u <= 78) return 0;
    var a = ease(seg(u, 78, 112)), b = ease(seg(u, 128, 160)), c = ease(seg(u, 175, 470));
    y = 16 * a * (.9 + .1 * Math.sin(z * .017 + 1)) - 6 * b + 64 * c * (.8 + .2 * Math.sin(z * .008 + 2)) + Math.min(1, (u - 78) / 30) * (.7 * Math.sin(u * .08 + z * .045) * Math.sin(z * .06 + 2) + .35 * Math.sin(u * .21 + 1) * Math.sin(z * .17));
    return y;
  }
  //           z     cx    half-width  floor
  var PATH = [[58, -4.5, 3.6, 0], [20.5, -4.5, 3.6, 0], [18, -1.1, 1.2, 0], [10, -1.1, 1.2, WY], [8.6, -1.1, 1.2, WY], [6.6, 1.55, 1.1, WY],
    [-50.6, 1.55, 1.1, WY], [-52.6, -1.1, 1.2, WY], [-54, -1.1, 1.2, WY], [-62, -1.1, 1.2, 0], [-64.5, -6, 4.6, 0], [-100, -6, 4.6, 0]];
  function at(z) {
    var P = PATH, i = 0; if (z >= P[0][0]) return { cx: P[0][1], hw: P[0][2], y: P[0][3] };
    while (i < P.length - 2 && z < P[i + 1][0]) i++;
    var a = P[i], b = P[i + 1], k = clamp((a[0] - z) / (a[0] - b[0]), 0, 1);
    return { cx: lerp(a[1], b[1], k), hw: lerp(a[2], b[2], k), y: lerp(a[3], b[3], k) };
  }
  // the two ramps up to and down from the wall-walk: [foot z, top z, far end of the landing]; towers every 80 Roman feet (23.7 m, 7.72)
  var RAMPS = [[18, 10, 6], [-62, -54, -50.2]], TOWERS = [-1.5, -25.2, -48.9, -72.6, -96.3, -120, -143.7, -167.4], OTOWERS = [93.3, 69.6, 45.9, 22.2, -1.5, -25.2, -48.9, -72.6, -96.3, -120, -143.7, -167.4];
  var POSTS = [-38.4, -40.4, -42.4, -44.4, -46.4], TURF = [-7.62, 36.2], LAB = [[[-6.8, 35.75], [-1.95, 34.9]], [[-6.8, 36.65], [-1.95, 37.1]]];
  // where the people of the town stop, and where the attackers stop: outside the barbed stakes
  var CIVES = [['senex', 46.5, -20.0], ['femina', 48.3, -18.4], ['femina2', 50.3, -19.4], ['femina2', 48.5, -21.7], ['femina', 50.7, -23.0]];
  var THICK = [[76, -12], [76.6, -20], [75.6, -28], [88, -36.5], [88.8, -44.5], [87.8, -52.5], [44.6, -83.2], [45.1, -85.6], [89, -3.5], [86.5, -61], [90, -70], [92, -98], [88, -108], [86, 6], [90, 16], [87, 30]];

  /* ================================================================== the staged beats: how long each lasts, and the line of the lesson's readings shown with it */
  var DUR = { wall1: 7, wall2: 15, guards: 6, lilia: 5, mandubii: 36, relief: 16, repel: 56, exit: 22, deditio: 58, signa: 34 };
  var BEAT = { adventus: 'wall1', opus: 'wall2', vigiles: 'guards', fossae: 'lilia', cives: 'mandubii', auxilium: 'relief', vallum: 'repel', deditio: 'deditio' };
  // times inside the long beats (seconds)
  var TA = 24, TB = 30, TFLEE = [39, 51], TDAWN = [43, 54], VEX = 1.3, VD = 1.15, VC = 1.12, GEST = [1.2, 7, 10.5, 10.5], GRIPY = .095;
  var NARR = {
    wall2: ['Mīlitēs Rōmānī fossās et mūrōs mūniēbant.', 'The Roman soldiers were fortifying ditches and walls.'],
    guards: ['Caesar dīcit: "Mīlitēs meī nōn dormient."', 'Caesar says: "My soldiers will not sleep."'],
    mandubii: ['Gallī in oppidō frūmentum nōn iam habēbant.', 'The Gauls in the town no longer had grain.'],
    relief: ['Magnum auxilium Gallōrum vēnit.', 'The great relief force of the Gauls came.'],
    repel: ['Rōmānī mūrōs custōdīvērunt.', 'The Romans guarded the walls.'],
    deditio: ['Vercingetorix arma Caesarī trādidit.', 'Vercingetorix handed over his weapons to Caesar.'],
    deditio2: ['Caesar eum captīvum tenuit.', 'Caesar held him as a prisoner.'],
    signa: ['Ita Caesar bellum in Galliā magnā ex parte fīnīvit.', 'In this way Caesar finished the war in Gaul, for the most part.']
  };
  var GO = {
    adventus: 'The work begins. Walk on along the foot of the rampart to <b>the centurion</b>.',
    opus: 'Rampart and palisade, twelve feet high, with a tower every eighty feet. Go up the earth ramp ahead to <b>the watch on the wall</b>.',
    vigiles: 'The watch is set. Walk on along the wall and look out over the palisade, to your right, at <b>the ditches</b>.',
    fossae: 'Caesar names three traps: sharpened branches, pits with a stake that the soldiers called lilies, and barbed stakes sunk in the ground. Walk on: <b>people are coming out of the town</b>.',
    cives: 'Caesar says only that they were sent out of the town and that he did not take them in. Walk on, and look the other way, over the camp to <b>the far hills</b> on your left.',
    auxilium: 'Now Caesar has an enemy on both sides. Walk on to <b>the soldiers on the wall</b>.',
    vallum: 'The lines held on both sides, and the relief army scattered. Morning comes. Go down the ramp ahead to <b>the gate</b>.',
    deditio: ''
  };
  var PLACE = { adventus: 55, opus: 37, vigiles: 5.5, fossae: -6, cives: -17.5, auxilium: -29.5, vallum: -36, deditio: -72 };
  var SKY = {
    day: { top: 0x3f7fca, hor: 0xc3dbee, fog: 0xbfd5e4, sun: 0xfff1da, sunI: 2.3, hs: 0xdde9ff, hg: 0xa39c82, hi: 1.85, water: 0x51706a, dens: .0019, jura: 0x8296b0, dir: [-.45, .8, .4] },
    night: { top: 0x040818, hor: 0x18274a, fog: 0x0e1730, sun: 0xa9bdf0, sunI: 2.1, hs: 0x6176ae, hg: 0x1c2233, hi: 1.45, water: 0x1d3552, dens: .0058, jura: 0x121c33, dir: [.5, .72, -.3] },
    dawn: { top: 0x5a82bd, hor: 0xf6c9a0, fog: 0xe3cbb6, sun: 0xffdcb4, sunI: 2.5, hs: 0xf3dccb, hg: 0x8f846c, hi: 1.95, water: 0x566f6c, dens: .0021, jura: 0xcfa9a4, dir: [.3, .5, .8] }
  };

  /* ================================================================== Game */
  function Game(root, cfgPath, base) {
    var self = this;
    this.root = root; this.base = base; this.key = 'alesia:' + cfgPath; this.keys = {};
    addCSS(); root.classList.add('ca'); root.classList.add('rho'); root.classList.add('ale');
    var head = h('div', 'ca-head', null, root);
    this.titleEl = h('div', 'ca-title', 'Obsidiō Alesiae<small>Loading…</small>', head);
    var btns = h('div', 'ca-btns', null, head);
    this.bSound = h('button', 'ca-hb', muted ? '🔇 Sound off' : '🔊 Sound on', btns);
    this.bFull = h('button', 'ca-hb', '⛶ Full screen', btns);
    this.bReset = h('button', 'ca-hb', '↺ Start over', btns);
    if (/signa/.test(location.hash)) { this.bPrev = h('button', 'ca-hb', '▶ Teacher preview: the standards are raised', btns); this.bPrev.onclick = function () { if (!self.parade && self.F) self.signa(true); }; }
    this.st = h('div', 'ca-stage', null, root); this.st.tabIndex = 0;
    this.loadEl = h('div', 'ca-load', 'Loading the siege works at Alesia…', this.st);
    this.bSound.onclick = function () { muted = !muted; try { localStorage.setItem('dg-muted', muted ? '1' : '0'); } catch (e) {} self.bSound.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      (self.loops || []).concat([self.music, self.drumS]).forEach(function (a) { if (a) a.muted = muted; }); if (!muted) self.startAmb(); };
    this.bFull.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); };
    this.bReset.onclick = function () { if (self.parade === 'signa') self.endSigna(true); try { localStorage.removeItem(self.key); } catch (e) {} self.state = self.fresh(); self.resetScene(); self.place(); self.refresh(); self.intro(); };
    fetch(base + cfgPath).then(function (r) { if (!r.ok) throw new Error('cfg ' + r.status); return r.json(); }).then(function (cfg) {
      self.cfg = cfg; self.titleEl.innerHTML = esc(cfg.title) + '<small>' + esc(cfg.where) + '</small>';
      load(function (ok) { if (!ok) { self.loadEl.textContent = 'The 3D scene could not load in this browser.'; return; }
        preload(function (n, of) { self.loadEl.textContent = 'Loading the siege works at Alesia… ' + n + ' / ' + of; }, function (good) { if (!good) { self.loadEl.textContent = 'The figures of the game could not load. Reload the page to try again.'; return; } try { self.build(); } catch (e) { self.loadEl.textContent = 'The game could not start (' + e.message + ').'; if (window.console) console.error('alesia', e); } }); });
    }).catch(function (e) { self.loadEl.textContent = 'The game could not load (' + e.message + ').'; });
  }
  Game.prototype.fresh = function () { return { done: {}, first: {}, tried: {}, finished: false }; };
  Game.prototype.save = function () { try { localStorage.setItem(this.key, JSON.stringify(this.state)); } catch (e) {} };
  // each picture file is fetched once; every use of it gets its own repeat
  Game.prototype.tex = function (f, rx, ry) { var B = this._tx = this._tx || {}, b = B[f]; if (!b) { b = B[f] = this.TL.load(DIR + 'alesia/tex/' + f, function () { (b.kids || []).forEach(function (k) { k.needsUpdate = true; }); }); b.kids = []; }
    var t = b.clone(); b.kids.push(t); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || rx || 1); t.colorSpace = /_nor_/.test(f) ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; this.texList.push({ file: f, tex: t }); return t; };
  // every hard thing is listed: a footprint (solid) for standing room, and its meshes (hard) so the check kit can prove nothing stands in it
  Game.prototype.solid = function (x, z, r, name) { this.solids.push({ x: x, z: z, r: r, name: name }); };
  Game.prototype.hard = function (o) { var W = this.walls; o.traverse(function (c) { if (c.isMesh) W.push(c); }); return o; };
  Game.prototype.mesh = function (geo, mat, x, y, z, parent) { var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); (parent || this.S).add(m); return m; };
  Game.prototype.box = function (w, hh, d, mat, x, y, z, parent) { return this.mesh(new THREE.BoxGeometry(w, hh, d), mat, x, y, z, parent); };
  // a round timber between two points
  Game.prototype.log = function (a, b, r, mat, parent, r2) {
    var A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]), d = B.clone().sub(A), m = new THREE.Mesh(new THREE.CylinderGeometry(r2 == null ? r : r2, r, d.length(), 9), mat);
    m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); (parent || this.S).add(m); return m;
  };
  Game.prototype.floorY = function (x, z) { return x > XN - .001 ? townY(x, z) : x < XO + .001 ? outY(x, z) : profY(x, z, this.built); };

  Game.prototype.build = function () {
    var self = this, st = this.st;
    try { this.state = JSON.parse(localStorage.getItem(this.key)) || this.fresh(); } catch (e) { this.state = this.fresh(); }
    var r = this.r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    st.insertBefore(r.domElement, st.firstChild); this.cv = r.domElement;
    var S = this.S = new THREE.Scene(); S.fog = new THREE.FogExp2(0xbfd5e4, .0023);
    this.cam = new THREE.PerspectiveCamera(64, 1, .1, 1600); this.cam.rotation.order = 'YXZ'; S.add(this.cam); this.fovT = 64;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x666666, 1); S.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 2); S.add(this.sun);
    this.TL = new THREE.TextureLoader(); this.texList = [];
    // metal (mail, helmets, torques) needs a sky and a ground to mirror, or it turns black: a plain one is made here, for the metal only
    try { var pm = new THREE.PMREMGenerator(r), es = new THREE.Scene(), eg = new THREE.SphereGeometry(40, 24, 12), ec = [], ep = eg.attributes.position, ei, cc = new THREE.Color();
      for (ei = 0; ei < ep.count; ei++) { var ey = ep.getY(ei) / 40; if (ey > 0) cc.setHex(0xd9dcdc).lerp(new THREE.Color(0xa9b4c0), Math.pow(ey, .6)); else cc.setHex(0xbfb8a8).lerp(new THREE.Color(0x6e6048), Math.min(1, -ey * 2.5)); ec.push(cc.r, cc.g, cc.b); }
      eg.setAttribute('color', new THREE.Float32BufferAttribute(ec, 3)); es.add(new THREE.Mesh(eg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))); this.env = pm.fromScene(es, .03).texture; pm.dispose(); } catch (e) { this.env = null; }
    var gn = this.tex('grass_nor_gl_1k.jpg', .65), gnF = this.tex('grass_nor_gl_1k.jpg', .31);
    var M = this.mats = {
      grass: new THREE.MeshStandardMaterial({ map: this.tex('grass_diff_2k.jpg', .65), normalMap: gn, normalScale: new THREE.Vector2(.6, .6), roughness: 1, color: 0xc9d2b0 }),
      dirt: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg'), roughness: 1, color: 0xe6d6ba }),
      dirtE: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', .4), roughness: 1, color: 0xe6d6ba }),
      wood: new THREE.MeshStandardMaterial({ map: this.tex('rough_wood_diff_1k.jpg'), roughness: .9, color: 0xf2e6d2 }),
      woodE: new THREE.MeshStandardMaterial({ map: this.tex('rough_wood_diff_1k.jpg', .4), roughness: .9, color: 0xf2e6d2, side: THREE.DoubleSide }),
      bark: new THREE.MeshStandardMaterial({ map: this.tex('bark_brown_02_diff_1k.jpg', 1, 2), roughness: 1, color: 0xdccbb0 }),
      pale: new THREE.MeshStandardMaterial({ map: this.tex('bark_brown_02_diff_1k.jpg', 1, 3), roughness: .95, color: 0xdcc8a2 }),
      hide: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', 2), roughness: .9, color: 0xb59a78, side: THREE.DoubleSide }),
      hide2: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', 2), roughness: .95, color: 0x8f7a66, side: THREE.DoubleSide }),
      iron: new THREE.MeshStandardMaterial({ color: 0x70747a, metalness: .7, roughness: .45 }),
      stone: new THREE.MeshStandardMaterial({ color: 0x77736c, roughness: 1 }),
      coal: new THREE.MeshStandardMaterial({ color: 0x1c1512, roughness: 1 }),
      sack: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', 1), roughness: 1, color: 0xc9b58f }),
      red: new THREE.MeshStandardMaterial({ color: 0xa3241a, roughness: .85, side: THREE.DoubleSide }),
      gold: new THREE.MeshStandardMaterial({ color: 0xffc64d, metalness: .6, roughness: .34, emissive: 0x4a3000 })
    };
    this.farM = new THREE.MeshStandardMaterial({ map: this.tex('grass_diff_2k.jpg', .31), normalMap: gnF, normalScale: new THREE.Vector2(.2, .2), roughness: 1, color: 0xc9d2b0 });
    this.glow = softTex('255,236,190'); this.flame = softTex('255,170,70'); this.blob = softTex('0,0,0'); this.smokeT = softTex('226,226,222');
    this.obst = []; this.stations = {}; this.hitMeshes = []; this.anims = []; this.solids = []; this.walls = []; this.figs = []; this.fires = []; this.props = [];
    this.K = { wall1: 0, wall2: 0, guards: 0, lilia: 0, mandubii: 0, relief: 0, repel: 0, exit: 0, deditio: 0, signa: 0 }; this.built = -1; this.caesarB = false; this.exitOn = false;
    this.heaven(); this.terrain(); this.palisade(); this.works(); this.munitio(); this.townSide(); this.outerSide();
    this.people();
    this.cfg.stations.forEach(function (s) { self.station(s); });
    Object.keys(this.stations).forEach(function (k) { self.stations[k].label = h('div', 'ca-label', '', self.st); });
    this.objEl = h('div', 'ca-obj', '', st); this.progEl = h('div', 'ca-prog', '', st);
    this.helpEl = h('div', 'ca-help', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk · drag to look · click a label', st);
    this.luca = h('div', 'ca-luca', '<img alt="Luca"><div class="b"></div>', st); this.luca.style.display = 'none';
    this.narr = h('div', 'ca-narr', '', st);
    this.choose = h('div', 'ca-choose', '', st);
    this.pos = new THREE.Vector3(-4.5, 1.65, 55); this.yaw = 0; this.pitch = -.03;
    this.controls(); this.resize(); window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { self.resize(); }, 60); });
    this.loadEl.remove(); this.clock = new THREE.Clock(); this.t = 0;
    this.resetScene(true); this.place(); this.refresh(); this.intro(); this.warm();
    var loop = function () { requestAnimationFrame(loop); self.frame(); }; loop();
  };

  /* ------------------------------------------------------------------ sky, sun, far ridges */
  Game.prototype.heaven = function () {
    var S = this.S, U = this.skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
    var dome = new THREE.Mesh(new THREE.SphereGeometry(1400, 24, 14), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float hgt = max(normalize(vP).y, 0.0); gl_FragColor = vec4(mix(hor, top, pow(hgt, 0.5)), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    dome.renderOrder = -10; S.add(dome); this.dome = dome;
    var sunS = this.sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, transparent: true, opacity: 0, fog: false, depthWrite: false, blending: THREE.AdditiveBlending })); sunS.scale.set(230, 230, 1); sunS.position.set(-760, 240, 620); S.add(sunS);
    // long level ridges closing the view up and down the valley, paler with distance
    function ridge(z, base, seed) { var jp = [], ji = [], n = 260, i; for (i = 0; i <= n; i++) { var x = -1300 + i * 2600 / n, hgt = base * (.74 + .26 * Math.sin(x * .0021 + seed)) + base * .12 * Math.sin(x * .0063 + seed * 2) + base * .05 * Math.sin(x * .017 + seed * 3) + base * .018 * Math.sin(x * .049 + seed); jp.push(x, -14, z, x, hgt, z); }
      for (i = 0; i < n; i++) { var q = i * 2; ji.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
      var jg = new THREE.BufferGeometry(); jg.setAttribute('position', new THREE.Float32BufferAttribute(jp, 3)); jg.setIndex(ji); return new THREE.Mesh(jg, new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide })); }
    this.ridges = [ridge(-1000, 70, 1.3), ridge(-1120, 110, 4.1), ridge(1000, 64, 2.2), ridge(1120, 100, 5.3)];
    this.ridges.forEach(function (m, i) { m.renderOrder = -8 - (i % 2); S.add(m); });
  };
  // n = night (0 to 1, not used in this game), d = the next morning (0 to 1)
  Game.prototype.setSky = function (n, d) {
    if (this._n === n && this._d === d) return; this._n = n; this._d = d;
    var c = new THREE.Color(), c2 = new THREE.Color(), c3 = new THREE.Color();
    function col(k) { return c.setHex(SKY.day[k]).lerp(c2.setHex(SKY.night[k]), n).lerp(c3.setHex(SKY.dawn[k]), d); }
    function num(k) { return lerp(lerp(SKY.day[k], SKY.night[k], n), SKY.dawn[k], d); }
    this.skyU.top.value.copy(col('top')); this.skyU.hor.value.copy(col('hor')); this.S.fog.color.copy(col('fog')); this.S.fog.density = num('dens');
    this.sun.color.copy(col('sun')); this.sun.intensity = num('sunI'); this.hemi.color.copy(col('hs')); this.hemi.groundColor.copy(col('hg')); this.hemi.intensity = num('hi');
    var D = [0, 1, 2].map(function (i) { return lerp(lerp(SKY.day.dir[i], SKY.night.dir[i], n), SKY.dawn.dir[i], d); }); this.sun.position.set(D[0], D[1], D[2]).multiplyScalar(100);
    this.waterM.color.copy(col('water')); var self = this; this.ridges.forEach(function (m, i) { m.material.color.copy(col('jura')).lerp(c2.copy(self.skyU.hor.value), i % 2 ? .68 : .35); });
    this.sunS.material.opacity = d * .55; this.night = n * (1 - d);
  };

  /* ------------------------------------------------------------------ the ground between and under the two lines: ramparts and ditches in one skin */
  Game.prototype.terrain = function () {
    var zs = [], z, i, j; for (z = 300; z > 78; z -= 4) zs.push(z); for (z = 78; z >= -100; z--) zs.push(z); for (z = -104; z >= -420; z -= 4) zs.push(z);
    [GATE[0], GATE[1], PLAT[0], PLAT[1]].forEach(function (e) { zs.push(e - .03, e + .03); }); zs.sort(function (a, b) { return b - a; });
    var NP = prof(0, 1).length, pos = new Float32Array(zs.length * NP * 3), uv = [], iG = [], iD = [];
    for (i = 0; i < zs.length; i++) { var p = prof(zs[i], 0), u = 0; for (j = 0; j < NP; j++) { if (j) u += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); pos[(i * NP + j) * 3] = p[j][0]; pos[(i * NP + j) * 3 + 1] = p[j][1]; pos[(i * NP + j) * 3 + 2] = zs[i]; uv.push(u / 2.6, zs[i] / 2.6); } }
    // which stretches of the cross-section are turf and which are bare earth; the strip of the pits is left open (it is drawn with its holes in munitio)
    function pitRow(za, zb) { return LZ.some(function (L) { return za <= L[0] + .001 && zb >= L[1] - .001; }); }
    for (i = 0; i < zs.length - 1; i++) for (j = 0; j < NP - 1; j++) { if (j === PITSEG && pitRow(zs[i], zs[i + 1])) continue; var a = i * NP + j, b = a + 1, c = a + NP, d = c + 1, earth = EARTH[j] && !(j >= 12 && zs[i] > 47.5) || (j === 11 && zs[i] > 20 && zs[i] < 48); (earth ? iD : iG).push(a, b, c, b, d, c); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(iG.concat(iD)); g.addGroup(0, iG.length, 0); g.addGroup(iG.length, iD.length, 1); g.computeVertexNormals();
    var m = this.mesh(g, [this.mats.grass, this.mats.dirt], 0, 0, 0); m.name = 'the rampart'; m.frustumCulled = false;
    this.ter = { geo: g, zs: zs, NP: NP };
  };
  Game.prototype.palisade = function () {
    var M = this.mats, self = this, zz = [], zo = [], z, i;
    for (z = 43.6; z > -200; z -= .2) if (!(z > GATE[0] - .05 && z < GATE[1] + .05)) zz.push(z);
    for (z = 130; z > -200; z -= .2) zo.push(z);
    var prof2 = [[.001, 0], [.1, 0], [.088, .84], [.05, .94], [.001, 1]].map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    var pal = this.pal = new THREE.InstancedMesh(new THREE.LatheGeometry(prof2, 7), M.pale, zz.length + zo.length); pal.name = 'the palisade'; pal.frustumCulled = false; this.S.add(pal);
    this.zoneStakes = []; var mt = new THREE.Matrix4();
    zz.forEach(function (z, i) { var q = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i) - .5) * .05, rnd(i + 9) * 6, (rnd(i + 5) - .5) * .05)), jt = (rnd(i + 77) - .5) * .14, S = { i: i, z: z, q: q, j: jt };
      if (z > 21) self.zoneStakes.push(S); else { mt.compose(new THREE.Vector3(XPAL, WY - .3, z), q, new THREE.Vector3(1, palH(z) + .3 + jt * .5, 1)); pal.setMatrixAt(i, mt); } });
    zo.forEach(function (z, k) { var i = zz.length + k, q = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i) - .5) * .05, rnd(i + 9) * 6, (rnd(i + 5) - .5) * .05)); mt.compose(new THREE.Vector3(MIR - XPAL, WY - .3, z), q, new THREE.Vector3(1, palH(z) + .3 + (rnd(i + 77) - .5) * .07, 1)); pal.setMatrixAt(i, mt); });
    // the rail the stakes are lashed to, on the inner side
    function rail(z0, z1, x) { var r = self.box(.07, .1, Math.abs(z0 - z1), M.bark, x == null ? XPAL - .13 : x, WY + .5, (z0 + z1) / 2); if (x == null) self.walls.push(r); return r; }
    this.zoneRail = rail(43.6, 21); rail(21, GATE[1]); rail(GATE[0], -200); rail(130, -200, MIR - XPAL + .13);
    // for the checks, each stretch of stakes also stands as one unseen slab of the same footprint and height
    function slab(z0, z1) { var m = self.box(.2, PAL + .1, Math.abs(z0 - z1), new THREE.MeshBasicMaterial({ visible: false }), XPAL, WY + PAL / 2, (z0 + z1) / 2); m.name = 'the palisade'; return m; }
    this.zoneSlab = slab(43.6, 21); this.walls.push(slab(21, GATE[1]), slab(GATE[0], -200));
    // the "stags" (cervi, 7.72): big forked branches jutting out where breastwork and rampart meet, to slow a climber. One every meter, on both lines.
    var fork = mergeGeos([stick([0, 0, 0], [1.25, -.12, 0], .05, .03), stick([.62, -.06, 0], [1.2, .2, .28], .03, .008), stick([.7, -.07, 0], [1.3, .12, -.3], .03, .008), stick([1.25, -.12, 0], [1.62, -.2, .05], .03, .006)]);
    var cz = []; for (z = 43; z > -200; z -= 1) if (!(z > GATE[0] - .4 && z < GATE[1] + .4)) cz.push([z, 0]); for (z = 130; z > -200; z -= 1) cz.push([z, 1]);
    var cer = this.cervi = new THREE.InstancedMesh(fork, M.bark, cz.length); cer.frustumCulled = false; cer.name = 'the forked branches'; this.S.add(cer); this.cerviZ = cz;
    cz.forEach(function (c, i) { var out = c[1], q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i + 300) * 6, out ? Math.PI : 0, (rnd(i + 31) - .5) * .25, 'YZX')); mt.compose(new THREE.Vector3(out ? MIR - XPAL - .06 : XPAL + .06, WY + .12 + rnd(i + 3) * .1, c[0] + (rnd(i + 8) - .5) * .3), q, new THREE.Vector3(1, 1, 1).multiplyScalar(c[0] > 21 && !out ? .0001 : .85 + rnd(i) * .3)); cer.setMatrixAt(i, mt); });
  };
  Game.prototype.setBuilt = function (b) {
    if (this.built === b) return; this.built = b; var T = this.ter, a = T.geo.attributes.position, NP = T.NP, self = this;
    T.zs.forEach(function (z, i) { if (z < 20.5 || z > 47) return; var p = prof(z, b); for (var j = 0; j < NP; j++) { a.setX(i * NP + j, p[j][0]); a.setY(i * NP + j, p[j][1]); } });
    a.needsUpdate = true; T.geo.computeVertexNormals(); T.geo.computeBoundingSphere(); T.geo.computeBoundingBox();
    var mt = new THREE.Matrix4(), s = clamp((b - .62) / .38, 0, 1);
    this.zoneStakes.forEach(function (S) { mt.compose(new THREE.Vector3(XPAL, WY * hfac(S.z, b) - .3, S.z), S.q, new THREE.Vector3(1, Math.max(.0001, (palH(S.z) + .3 + S.j * .5) * s), 1)); self.pal.setMatrixAt(S.i, mt); });
    this.pal.instanceMatrix.needsUpdate = true; this.pal.computeBoundingSphere(); this.zoneRail.visible = b > .995;
    this.cerviZ.forEach(function (c, i) { if (c[1] || c[0] <= 21) return; self.cervi.getMatrixAt(i, mt); var p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); mt.decompose(p, q, sc); p.y = WY * hfac(c[0], b) + .14; sc.setScalar(b > .995 ? .95 : .0001); mt.compose(p, q, sc); self.cervi.setMatrixAt(i, mt); });
    this.cervi.instanceMatrix.needsUpdate = true;
  };

  /* ------------------------------------------------------------------ timber works: ramps, towers, the gate, the camp between the lines */
  Game.prototype.works = function () {
    var self = this, M = this.mats, S = this.S, i;
    RAMPS.forEach(function (R) {
      var sh = new THREE.Shape(); sh.moveTo(R[0], -.3); sh.lineTo(R[0], 0); sh.lineTo(R[1], WY); sh.lineTo(R[2], WY); sh.lineTo(R[2], -.3); sh.lineTo(R[0], -.3);
      var m = self.mesh(new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }), M.dirtE, XW0 + .02, 0, 0); m.rotation.y = -Math.PI / 2; m.name = 'the earth ramp'; self.walls.push(m);
      // a timber kerb and posts hold the open side of the ramp
      var zs = [R[0], R[1], R[2]], ys = [0, WY, WY]; for (var k = 0; k < 2; k++) self.walls.push(self.log([XW0 - 3.02, ys[k] + .06, zs[k]], [XW0 - 3.02, ys[k + 1] + .06, zs[k + 1]], .09, M.bark));
      for (k = 0; k <= 6; k++) { var zz = lerp(R[0], R[2], k / 6), top = zz === R[0] ? .3 : (Math.abs(zz - R[0]) >= Math.abs(R[1] - R[0]) ? WY : WY * Math.abs(zz - R[0]) / Math.abs(R[1] - R[0])) + .2; self.walls.push(self.log([XW0 - 3.06, -.3, zz], [XW0 - 3.06, top, zz], .1, M.bark)); }
    });
    TOWERS.forEach(function (z, i) { self.tower(z, false); }); OTOWERS.forEach(function (z) { self.tower(z, true); });
    this.gateWorks();
    // where the work is going on: a stack of cut stakes, baskets of earth, a heap of spoil with the spades left in it
    var pile = new THREE.Group(); pile.position.set(-9.4, 0, 31); S.add(pile);
    for (i = 0; i < 16; i++) { var row = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : 3, k2 = i - [0, 6, 11, 15][row]; self.log([-1.1, .1 + row * .18, (k2 - (5 - row) / 2) * .21], [1.1, .1 + row * .18, (k2 - (5 - row) / 2) * .21 + (rnd(i) - .5) * .05], .1, M.pale, pile, .085); }
    this.solid(-9.4, 31, 1.3, 'the stack of stakes'); this.hard(pile);
    [[-8.9, 27.6], [-9.6, 26.9], [-8.6, 34.2], [-1.2, 33.2], [-1.5, 27.4]].forEach(function (p, k) { var b = new THREE.Group(); b.position.set(p[0], 0, p[1]); S.add(b);
      var wk = new THREE.Mesh(new THREE.CylinderGeometry(.27, .2, .36, 14, 1, true), M.sack); wk.position.y = .18; b.add(wk); var ea = new THREE.Mesh(new THREE.SphereGeometry(.26, 12, 8, 0, 6.3, 0, 1.3), M.dirt); ea.scale.y = .5; ea.position.y = .27; b.add(ea); var bt = new THREE.Mesh(new THREE.CircleGeometry(.2, 12), M.sack); bt.rotation.x = Math.PI / 2; bt.position.y = .005; b.add(bt); self.solid(p[0], p[1], .3, 'a basket of earth'); self.obst.push([p[0], p[1], .55]); self.hard(b); });
    var heap = this.mesh(new THREE.SphereGeometry(1.5, 14, 8, 0, 6.3, 0, 1.5), M.dirt, -10.2, -.1, 38); heap.scale.set(1, .5, 1.2); this.solid(-10.2, 38, 1.6, 'the heap of earth'); this.walls.push(heap);
    // cut turf stacked beside the heap, with two filled baskets standing on it, ready to be carried to the rampart
    var turf = new THREE.Group(); turf.position.set(TURF[0], 0, TURF[1]); S.add(turf); var tb = this.box(.9, .72, 1.9, M.dirt, 0, .36, 0, turf); tb.name = 'the stack of turf'; var tg = this.box(.94, .07, 1.94, M.grass, 0, .745, 0, turf); tg.name = 'the stack of turf'; [.24, .48].forEach(function (y) { self.box(.92, .025, 1.92, M.grass, 0, y, 0, turf); });
    this.hard(turf); this.obst.push([TURF[0], TURF[1] - .5, .95], [TURF[0], TURF[1] + .5, .95]); this.solid(TURF[0], TURF[1] - .48, .45, 'the stack of turf'); this.solid(TURF[0], TURF[1] + .48, .45, 'the stack of turf');
    this.corbes = [0, 1].map(function (k) { var b = new THREE.Group(); S.add(b);
      var wk = new THREE.Mesh(new THREE.CylinderGeometry(.22, .17, .34, 14, 1, true), M.sack); wk.position.y = .17; b.add(wk); var ea = new THREE.Mesh(new THREE.SphereGeometry(.21, 12, 8, 0, 6.3, 0, 1.3), M.dirt); ea.scale.y = .5; ea.position.y = .255; b.add(ea); var bt = new THREE.Mesh(new THREE.CircleGeometry(.17, 12), M.sack); bt.rotation.x = Math.PI / 2; bt.position.y = .005; b.add(bt); var inn = new THREE.Mesh(new THREE.CylinderGeometry(.21, .165, .33, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 1, side: THREE.BackSide })); inn.position.y = .172; b.add(inn);
      return { g: b, earth: ea, rest: new THREE.Vector3(TURF[0] + .28, .78, TURF[1] - .45 + k * .9) }; });
    [[-9.3, 37.2, .25], [-10.9, 36.6, -.2], [-9.2, 39.1, .1]].forEach(function (p, k) { var sp = new THREE.Group(); sp.position.set(p[0], .42, p[1]); sp.rotation.set(p[2], k, p[2] * .6); S.add(sp); self.log([0, .1, 0], [0, 1.15, 0], .017, M.pale, sp); var bl = new THREE.Mesh(new THREE.BoxGeometry(.17, .3, .012), M.iron); bl.position.y = -.02; sp.add(bl); self.log([-.06, 1.15, 0], [.06, 1.15, 0], .016, M.pale, sp); });
    // leather tents of the legions, between the two lines; the general's tent stands near the gate
    [[-17, 40, .1], [-21, 36, -.1], [-30, 39, .2], [-36, 34, 0], [-16.5, 8, 0], [-20.5, 4, .2], [-17, -2, -.1], [-29, 6, .1], [-35, 0, -.15], [-28, -8, 0], [-18, -22, 0], [-22, -27, .15], [-17.5, -32, -.1], [-31, -24, .1], [-36, -30, 0],
      [-17, -46, .1], [-21, -52, 0], [-30, -48, -.2], [-36, -54, .1], [-24, -62, 0], [-33, -68, .15], [-24, -88, .1], [-31, -94, 0], [-19, -98, -.1], [-36, -84, .2], [-28, 20, 0], [-36, 16, .1], [-19, 22, -.1]].forEach(function (p) { self.tent(p[0], p[1], p[2], 3.0, 3.0, 1.55, M.hide); });
    this.praetorium = this.tent(-14, -72.5, Math.PI / 2, 5.2, 7.0, 2.75, M.hide, 2.75);
    [[-24, 30], [-25, -14], [-26, -40], [-27, -76]].forEach(function (f) { self.fire(f[0], f[1]); });
  };
  // a ridge tent of hides: two slopes, closed ends with a door flap, ridge pole
  Game.prototype.tent = function (x, z, yaw, w, d, hgt, mat, rad) {
    var g = new THREE.Group(), y = this.floorY(x, z); g.position.set(x, y, z); g.rotation.y = yaw; this.S.add(g);
    var sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(0, hgt); sh.lineTo(w / 2, 0); sh.lineTo(-w / 2, 0);
    var body = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), mat); body.position.z = -d / 2; body.name = 'a tent'; g.add(body);
    this.log([0, hgt + .03, -d / 2 - .25], [0, hgt + .03, d / 2 + .25], .035, this.mats.bark, g); this.log([0, 0, d / 2 + .02], [0, hgt, d / 2 + .02], .04, this.mats.bark, g); this.log([0, 0, -d / 2 - .02], [0, hgt, -d / 2 - .02], .04, this.mats.bark, g);
    var flap = new THREE.Mesh(new THREE.PlaneGeometry(.55 * w / 3, hgt * .78), this.mats.coal); flap.position.set(.02, hgt * .39, d / 2 + .012); g.add(flap);
    if (x > XO && x < XN) { this.solid(x, z, rad || Math.hypot(w, d) / 2 + .1, 'a tent'); this.hard(g); } return g;
  };
  /* a timber watch-tower on the rampart (turres, 7.72): four posts, a platform with a plank breastwork, a ladder; the wall-walk runs under it.
     The outer line's towers are the same, turned the other way. */
  Game.prototype.tower = function (z, outer) {
    var self = this, M = this.mats, g = new THREE.Group(), H = 3.15, xa = XW0 + .32, xb = XPAL - .14, hz = 1.6, top = WY + H; g.position.set(outer ? MIR : 0, 0, z); if (outer) g.scale.x = -1; this.S.add(g);
    [[xa, -hz], [xa, hz], [xb, -hz], [xb, hz]].forEach(function (p) { self.log([p[0], WY - .5, p[1]], [p[0], top + 1.15, p[1]], .15, M.bark, g, .13); if (!outer) self.solid(p[0], z + p[1], .17, 'a tower post'); });
    this.box(xb - xa + .7, .12, hz * 2 + .7, M.wood, (xa + xb) / 2, top, 0, g);
    [-1, 1].forEach(function (s) { self.log([xa - .3, top - .12, s * (hz - .1)], [xb + .3, top - .12, s * (hz - .1)], .09, M.bark, g); self.log([xa, top - .14, s * hz], [xa, top - .95, s * (hz - .8)], .06, M.bark, g); self.log([xb, top - .14, s * hz], [xb, top - .95, s * (hz - .8)], .06, M.bark, g);
      self.box(xb - xa + .5, 1.0, .06, M.wood, (xa + xb) / 2, top + .56, s * (hz + .2), g); });
    this.box(.06, 1.0, hz * 2 + .46, M.wood, xb + .22, top + .56, 0, g); this.box(.06, 1.0, hz * 2 - 1.2, M.wood, xa - .22, top + .56, -.6, g);
    [-1, 1].forEach(function (s) { self.log([xa, top - .14, s * hz], [xa + .5, top - .56, s * hz], .06, M.bark, g); });
    // the ladder, against the back of the platform
    var lz = hz - .55; [-.22, .22].forEach(function (s) { self.log([xa + .6, WY, lz + s], [xa - .6, top + .5, lz + s], .035, M.bark, g); });
    for (var k = 1; k < 10; k++) { var q = k / 10.4; this.log([lerp(xa + .6, xa - .6, q), lerp(WY, top + .5, q), lz - .22], [lerp(xa + .6, xa - .6, q), lerp(WY, top + .5, q), lz + .22], .022, M.bark, g); }
    if (!outer) { this.solid(xa + .45, z + lz, .3, 'a tower ladder'); this.obst.push([xa + .3, z + lz, .6], [xa, z - hz, .42], [xa, z + hz, .42]); this.hard(g); }
    return g;
  };
  /* the gate through the inner rampart: timber-lined passage, two doors, the wall-walk carried over on beams */
  Game.prototype.gateWorks = function () {
    // GH: the gateway stands higher than the wall-walk, as a low gate tower, so that there is 2.9 m of clear height under its beams (a man with a javelin walks through upright)
    var self = this, M = this.mats, zc = (GATE[0] + GATE[1]) / 2, hw = (GATE[1] - GATE[0]) / 2, g = new THREE.Group(); g.position.set(0, 0, zc); this.S.add(g);
    [-1, 1].forEach(function (s) {
      self.box(XW1 - XW0 + 3.2, GH + .1, .12, M.wood, (XW0 + XW1) / 2, GH / 2, s * (hw + .02), g);
      [XW0 - .5, XW0 + 1.2, XW1 - 1.2, XW1 + .5].forEach(function (x) { self.log([x, -.3, s * (hw - .12)], [x, GH + .05, s * (hw - .12)], .13, M.bark, g); self.solid(x, zc + s * (hw - .12), .15, 'a gate post'); });
      self.box(XW1 - XW0 + .1, .9, .08, M.wood, (XW0 + XW1) / 2, GH + .5, s * (hw + .3), g);
    });
    for (var k = 0; k < 6; k++) { var bm = this.log([XW0 - .1 + k * .78, GH - .12, -hw - .3], [XW0 - .1 + k * .78, GH - .12, hw + .3], .1, M.bark, g); bm.name = 'a beam of the gateway'; }
    this.box(XW1 - XW0 + .1, .1, hw * 2 + .7, M.wood, (XW0 + XW1) / 2, GH + .02, 0, g);
    this.box(.1, PAL + .05, hw * 2 + .7, M.wood, XW1 + .02, GH + PAL / 2, 0, g); this.box(.08, .9, hw * 2 + .7, M.wood, XW0 + .02, GH + .5, 0, g);
    this.doors = [-1, 1].map(function (s) { var p = new THREE.Group(); p.position.set(XW0 + 1.2, 0, s * (hw - .26)); g.add(p);
      var leaf = self.box(.09, 2.75, hw - .3, M.wood, 0, 1.4, -s * (hw - .3) / 2, p); leaf.name = 'the gate'; [.4, 2.4].forEach(function (y) { self.box(.12, .12, hw - .34, M.bark, -.02, y, -s * (hw - .3) / 2, p); });
      return { p: p, s: s }; });
    this.gateG = g; this.hard(g); this.setGate(1);
  };
  // 0 = open (each leaf swung back against the side of the passage), 1 = shut
  Game.prototype.setGate = function (k) { if (this._gate === k) return; this._gate = k; this.doors.forEach(function (d) { d.p.rotation.y = d.s * (1 - k) * (Math.PI / 2 - .06); }); };
  Game.prototype.fire = function (x, z) {
    var self = this, M = this.mats, g = new THREE.Group(), y = this.floorY(x, z); g.position.set(x, y, z); this.S.add(g);
    for (var i = 0; i < 9; i++) { var s = new THREE.Mesh(new THREE.DodecahedronGeometry(.13 + rnd(i + x) * .05, 0), M.stone); s.position.set(Math.cos(i * .7) * .52, .06, Math.sin(i * .7) * .52); s.rotation.set(i, i * 2, 0); g.add(s); }
    for (i = 0; i < 5; i++) this.log([Math.cos(i * 1.26) * .42, .05, Math.sin(i * 1.26) * .42], [-Math.cos(i * 1.26) * .12, .34, -Math.sin(i * 1.26) * .12], .055, M.coal, g);
    var fl = []; for (i = 0; i < 3; i++) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.flame, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .8 })); sp.position.set((i - 1) * .12, .5 + i * .16, 0); g.add(sp); fl.push(sp); }
    this.fires.push({ fl: fl, ph: rnd(x + z) * 6 }); this.solid(x, z, .75, 'a camp fire'); this.hard(g);
  };

  /* ------------------------------------------------------------------ the hidden works in front of the inner line (BG 7.72 to 7.73) */
  Game.prototype.munitio = function () {
    var self = this, M = this.mats, S = this.S, mt = new THREE.Matrix4(), i, z, r;
    function free(z, pad) { return !(z > PLAT[0] - (pad || 0) && z < PLAT[1] + (pad || 0)); }
    // water led from the river into the farther ditch (7.72)
    var n = 256, hg = new Float32Array(n * n), W = [[3, 1, .42], [2, 5, .45], [5, 8, .34], [6, 3, .34], [7, 9, .3], [13, 5, .2], [11, 17, .16], [23, 14, .1]], x, y;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) { var v = 0; for (i = 0; i < W.length; i++) v += W[i][2] * Math.sin((W[i][0] * x + W[i][1] * y) / n * Math.PI * 2 + i * 1.7); hg[y * n + x] = v; }
    var nt = canvasTex(n, n, function (g) { var im = g.createImageData(n, n), d = im.data; for (y = 0; y < n; y++) for (x = 0; x < n; x++) { var dx = hg[y * n + (x + 1) % n] - hg[y * n + (x + n - 1) % n], dy = hg[((y + 1) % n) * n + x] - hg[((y + n - 1) % n) * n + x], l = Math.hypot(dx * 3, dy * 3, 1), o = (y * n + x) * 4; d[o] = 128 - dx * 3 / l * 127; d[o + 1] = 128 - dy * 3 / l * 127; d[o + 2] = 1 / l * 255; d[o + 3] = 255; } g.putImageData(im, 0, 0); });
    nt.colorSpace = THREE.NoColorSpace; nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(1.4, 60);
    var WM = this.waterM = new THREE.MeshStandardMaterial({ color: 0x4a7f98, roughness: .2, metalness: .35, normalMap: nt, normalScale: new THREE.Vector2(.3, .3), transparent: true, opacity: .93 });
    [[47, PLAT[1]], [PLAT[0], -420]].forEach(function (zr) { var w = self.mesh(new THREE.PlaneGeometry(4.2, zr[0] - zr[1]), WM, 14.4, -.6, (zr[0] + zr[1]) / 2); w.rotation.x = -Math.PI / 2; w.name = 'the water in the ditch'; });
    var nt2 = nt.clone(); nt2.repeat.set(2, 90); nt2.needsUpdate = true; var RM = this.riverM = WM.clone(); RM.normalMap = nt2;
    var rv = this.mesh(new THREE.PlaneGeometry(14.6, 900), RM, 141, -.62, -20); rv.rotation.x = -Math.PI / 2; rv.name = 'the river';
    this.anims.push(function (t) { nt.offset.y = -t * .006; nt2.offset.y = -t * .03; nt2.offset.x = Math.sin(t * .1) * .02; RM.color.copy(WM.color); });
    // 1. sharpened branches in five rows, sunk in trenches and woven together (cippi)
    var cg = mergeGeos([stick([0, -.25, 0], [.16, .95, .05], .05, .006), stick([.03, .25, 0], [-.3, .9, .22], .03, .004), stick([.07, .45, .01], [.42, .98, -.2], .028, .004), stick([.02, .1, 0], [-.12, .7, -.3], .03, .004)]);
    var cl = []; CIP.forEach(function (cx, ri) { for (z = 46.4; z > -150; z -= .62) if (free(z, .2)) cl.push([cx, z + (ri % 2) * .31]); });
    var cip = this.cippi = new THREE.InstancedMesh(cg, M.pale, cl.length); cip.frustumCulled = false; cip.name = 'the sharpened branches'; S.add(cip);
    cl.forEach(function (c, i) { mt.compose(new THREE.Vector3(c[0] + (rnd(i) - .5) * .25, 0, c[1] + (rnd(i + 50) - .5) * .2), new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i + 2) - .5) * .5, rnd(i + 7) * 6.3, .15 + rnd(i + 4) * .45, 'YZX')), new THREE.Vector3(1, .85 + rnd(i + 9) * .45, 1)); cip.setMatrixAt(i, mt); });
    // 2. the "lilies" (lilia): pits three feet deep in eight slanting rows, a sharpened stake as thick as a thigh standing four fingers out of each, hidden under brushwood
    var hole = canvasTex(1024, 1024, function (g, w) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = '#000'; var R = w * .31 / (2 * LILD); [[0, 0], [w, 0], [0, w], [w, w], [w / 2, w / 2]].forEach(function (c) { g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.fill(); }); });
    hole.colorSpace = THREE.NoColorSpace; hole.wrapS = hole.wrapT = THREE.RepeatWrapping; hole.repeat.set(1 / (2 * LILD), 1 / (2 * LILD)); hole.offset.set(-LIL0 / (2 * LILD), 0); hole.anisotropy = 8;
    var dm = this.tex('raked_dirt_diff_1k.jpg', 1 / 2.6); var stripM = new THREE.MeshStandardMaterial({ map: dm, alphaMap: hole, alphaTest: .5, roughness: 1, color: 0xe6d6ba });
    var pits = [];
    LZ.forEach(function (L) {
      var zs = self.ter.zs.filter(function (q) { return q <= L[0] + .001 && q >= L[1] - .001; }), pp = [], uu = [], ix = [];
      zs.forEach(function (q, k) { pp.push(LX[0], 0, q, LX[1], 0, q); uu.push(LX[0], q, LX[1], q); if (k) { var a = (k - 1) * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uu, 2)); g.setIndex(ix); g.computeVertexNormals(); var m = self.mesh(g, stripM, 0, 0, 0); m.name = 'the ground of the pits';
      for (r = 0; r < 8; r++) { var z0 = Math.ceil((L[1] + .5 - (r % 2) * LILD) / (2 * LILD)), z1 = Math.floor((L[0] - .5 - (r % 2) * LILD) / (2 * LILD)); for (var q = z0; q <= z1; q++) pits.push([LIL0 + r * LILD, q * 2 * LILD + (r % 2) * LILD]); }
    });
    var pitG = mergeGeos([new THREE.CylinderGeometry(.33, .13, .6, 14, 1, true).translate(0, -.3, 0), new THREE.CircleGeometry(.13, 12).rotateX(-Math.PI / 2).translate(0, -.6, 0)]);
    var pitM = new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', 1.5, .6), color: 0x6a5a48, roughness: 1, side: THREE.BackSide });
    var pm = new THREE.InstancedMesh(pitG, pitM, pits.length); pm.frustumCulled = false; pm.name = 'the pits'; S.add(pm);
    var stG = mergeGeos([new THREE.CylinderGeometry(.075, .075, .42, 9).translate(0, -.39, 0), new THREE.ConeGeometry(.075, .25, 9).translate(0, -.055, 0)]);
    var sm = this.liliaStakes = new THREE.InstancedMesh(stG, new THREE.MeshStandardMaterial({ map: this.tex('bark_brown_02_diff_1k.jpg', 1, 1), color: 0x9a8468, roughness: 1 }), pits.length); sm.frustumCulled = false; sm.name = 'the stakes in the pits'; S.add(sm);
    var twig = canvasTex(1024, 1024, function (g, w) { g.clearRect(0, 0, w, w); for (var k = 0; k < 520; k++) { var a = rnd(k) * 6.283, d = Math.pow(rnd(k + 900), .7) * w * .44, cx = w / 2 + Math.cos(a) * d, cy = w / 2 + Math.sin(a) * d, len = 60 + rnd(k + 3) * 150, an = rnd(k + 5) * 3.142, v = rnd(k + 8);
      g.strokeStyle = k % 5 === 0 ? 'rgb(' + Math.round(70 + v * 50) + ',' + Math.round(84 + v * 46) + ',' + Math.round(44 + v * 24) + ')' : 'rgb(' + Math.round(96 + v * 70) + ',' + Math.round(74 + v * 56) + ',' + Math.round(48 + v * 40) + ')'; g.lineWidth = 3 + rnd(k + 11) * 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - Math.cos(an) * len / 2, cy - Math.sin(an) * len / 2); g.quadraticCurveTo(cx + (rnd(k + 13) - .5) * 40, cy + (rnd(k + 14) - .5) * 40, cx + Math.cos(an) * len / 2, cy + Math.sin(an) * len / 2); g.stroke(); } });
    var bm = this.brushM = new THREE.MeshStandardMaterial({ map: twig, roughness: 1, transparent: true, alphaTest: .05, depthWrite: false });
    var br = this.brush = new THREE.InstancedMesh(new THREE.CircleGeometry(.5, 14).rotateX(-Math.PI / 2), bm, pits.length); br.frustumCulled = false; br.name = 'the brushwood'; br.renderOrder = 1; S.add(br);
    pits.forEach(function (p, i) { mt.makeTranslation(p[0], 0, p[1]); pm.setMatrixAt(i, mt); mt.makeTranslation(p[0], 0, p[1]); sm.setMatrixAt(i, mt); mt.compose(new THREE.Vector3(p[0], .035, p[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(i) * 6.3), new THREE.Vector3(1, 1, 1)); br.setMatrixAt(i, mt); });
    this.pits = pits;
    // 3. the "goads" (stimuli): stakes a foot long with iron barbs, sunk whole into the ground and scattered everywhere: only the barbs show
    var barb = mergeGeos([new THREE.CylinderGeometry(.035, .035, .03, 7).translate(0, .012, 0), stick([0, .02, 0], [.03, .085, 0], .008, .003, 5), stick([.03, .085, 0], [.062, .06, 0], .004, .001, 5), stick([0, .02, 0], [-.026, .075, .012], .007, .002, 5)]);
    var sl = []; for (i = 0; i < 2400; i++) { var sx = STIM[0] + rnd(i + 1000) * (STIM[1] - STIM[0]), sz = 46 - rnd(i + 2000) * 196; if (free(sz, .3)) sl.push([sx, sz]); }
    var stm = this.stimuli = new THREE.InstancedMesh(barb, new THREE.MeshStandardMaterial({ color: 0x4c4a48, metalness: .6, roughness: .5 }), sl.length); stm.frustumCulled = false; stm.name = 'the barbed stakes'; S.add(stm);
    sl.forEach(function (p, i) { mt.compose(new THREE.Vector3(p[0], 0, p[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(i + 4) * 6.3), new THREE.Vector3(1, 1, 1)); stm.setMatrixAt(i, mt); });
    this.stimList = sl;
    // the road from the gate toward the town: trodden earth
    var rm = new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', 44.6, 1.31), roughness: 1, color: 0xe6d6ba, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    var road = this.mesh(new THREE.PlaneGeometry(116, 3.4, 40, 1), rm, 16.6 + 58, .012, ROADZ); road.rotation.x = -Math.PI / 2; road.name = 'the road';
    // javelins in flight; each stays standing in the ground where it comes down
    this.pila = []; for (var v2 = 0; v2 < 2; v2++) for (var j = 0; j < 5; j++) { var p = new THREE.Group(), nn = v2 * 5 + j; this.log([0, -.75, 0], [0, .55, 0], .013, M.pale, p); this.log([0, .55, 0], [0, 1.15, 0], .006, M.iron, p); var pt = new THREE.Mesh(new THREE.ConeGeometry(.014, .06, 4), M.iron); pt.position.y = 1.18; p.add(pt); p.visible = false; S.add(p);
      this.pila.push({ g: p, v: v2, j: j, to: [33.6 + rnd(nn + 20) * 5.4, 0, (rnd(nn + 40) - .5) * 2.4], t0: TA + 1.2 + 2.3 * v2 + j * .13 + rnd(nn) * .2 }); }
  };

  /* ------------------------------------------------------------------ the town side: open ground, the trench of twenty feet, the river, the hill, Alesia */
  Game.prototype.grid = function (xs, zs, fy, mat, name) {
    var pos = [], uv = [], idx = [], i, j; for (i = 0; i < zs.length; i++) for (j = 0; j < xs.length; j++) { pos.push(xs[j], fy(xs[j], zs[i]), zs[i]); uv.push(xs[j] / 5.2, zs[i] / 5.2); }
    for (i = 0; i < zs.length - 1; i++) for (j = 0; j < xs.length - 1; j++) { var a = i * xs.length + j, b = a + 1, c = a + xs.length, d = c + 1; idx.push(a, b, c, b, d, c); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); var m = this.mesh(g, mat, 0, 0, 0); m.name = name; return m;
  };
  Game.prototype.townSide = function () {
    var self = this, M = this.mats, S = this.S, xs = [XN, 60, 80, 100, 115, 122, TRENCH[0] - .02, TRENCH[0] + .02, TRENCH[1] - .02, TRENCH[1] + .02, 133, 137, 141, 145, 149], zs = [], x, z, i;
    for (x = 155; x <= 330; x += 6) xs.push(x); for (x = 345; x <= 560; x += 24) xs.push(x);
    for (z = 480; z >= -540; z -= 10) zs.push(z); zs.push(-91.02, -90.98, -81.42, -81.38); zs.sort(function (a, b) { return b - a; });
    this.grid(xs, zs, townY, this.farM, 'the plain and the hill');
    // the wall of the town: the Gallic wall Caesar describes at 7.23, beams laid lengthwise two feet apart with great stones between their ends, row over row
    var wt = this.wallT = this.tex('rock_face_diff_1k.jpg', 1, 1), TW = 24, TH = 14, wallM = new THREE.MeshStandardMaterial({ roughness: 1, color: 0xf2ece0 });
    var ws = canvasTex(2048, 1024, function (g, w, hh) { g.fillStyle = '#8b8378'; g.fillRect(0, 0, w, hh); }); ws.wrapS = ws.wrapT = THREE.RepeatWrapping; wallM.map = ws; this.murusT = ws;
    this.paintMurus = function () { var c = ws.image, g = c.getContext('2d'), w = c.width, hh = c.height, img = wt.image, k, r, px = w / TW, rows = 6, rh = hh / rows; if (!img || !img.width) return false;
      for (k = 0; k < 2; k++) g.drawImage(img, k * w / 2, 0, w / 2, hh);
      g.fillStyle = 'rgba(232,222,200,.42)'; g.fillRect(0, 0, w, hh);
      // each course: a row of great stones, and under it the line of beams with their squared ends showing two feet apart
      for (r = 0; r < rows; r++) { var y0 = r * rh; g.fillStyle = 'rgba(46,32,20,.82)'; g.fillRect(0, y0, w, rh * .2); for (k = 0; k < 16; k++) { var bx = (k + (r % 2) * .5) * .6 * px, v = rnd(r * 16 + k);
          g.fillStyle = 'rgb(' + Math.round(70 + v * 30) + ',' + Math.round(48 + v * 20) + ',' + Math.round(30 + v * 14) + ')'; g.fillRect(bx + 8, y0 - rh * .05, .3 * px, rh * .3); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(bx + 8, y0 + rh * .25, .3 * px, 7);
          g.fillStyle = 'rgba(30,24,18,.55)'; g.fillRect(bx + .45 * px + rnd(k + r) * 30, y0 + rh * .2, 5, rh * .8); } }
      ws.needsUpdate = true; if (self.towT) self.towT.needsUpdate = true; return true; };
    var wp = [], wu = [], wi = [], run = 0, px0 = null, pz0 = null, k = 0;
    for (z = 252; z >= -312; z -= 6) { var wx = wallX(z), wy = townY(wx, z); if (px0 != null) run += Math.hypot(wx - px0, z - pz0); px0 = wx; pz0 = z; wp.push(wx, wy - 3, z, wx, wy + 11, z); wu.push(run / TW, 0, run / TW, 1); if (k) { var a = (k - 1) * 2; wi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } k++; }
    var wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); wg.setAttribute('uv', new THREE.Float32BufferAttribute(wu, 2)); wg.setIndex(wi); wg.computeVertexNormals(); var wm = this.mesh(wg, wallM, 0, 0, 0); wm.name = 'the wall of Alesia'; wallM.side = THREE.DoubleSide;
    // the gate of the town, above the road, between two towers of the same stone and timber
    var gx = wallX(ROADZ), gy = townY(gx, ROADZ), gg = new THREE.Group(); gg.position.set(gx - .6, gy, ROADZ); S.add(gg); gg.name = 'the gate of Alesia';
    var towM = wallM.clone(); towM.map = ws.clone(); towM.map.repeat.set(.3, 1.1); towM.map.needsUpdate = true; this.towT = towM.map;
    [-1, 1].forEach(function (s) { self.box(7, 19, 7, towM, -.5, 6.5, s * 7.2, gg); self.box(8.2, 2.6, 8.2, M.wood, -.5, 17.2, s * 7.2, gg); var rf = new THREE.Mesh(new THREE.ConeGeometry(6.4, 5, 4), new THREE.MeshStandardMaterial({ map: self.tex('thatch_roof_angled_diff_1k.jpg', 2, 1), roughness: 1, color: 0xf3dba0 })); rf.rotation.y = Math.PI / 4; rf.position.set(-.5, 21, s * 7.2); gg.add(rf); });
    this.box(1.2, 1.4, 8, M.wood, -.6, 9.6, 0, gg); this.box(.5, 8.6, 7.4, M.coal, .2, 4.6, 0, gg); [-1, 1].forEach(function (s) { self.box(.5, 8.8, 3.3, M.wood, -.9 - .0, 4.6, s * 2.4, gg).rotation.y = s * .5; });
    // roofs behind the wall: round and long houses of timber, thatched (straw roofs "in the Gallic way", BG 5.43)
    var th = this.tex('thatch_roof_angled_diff_1k.jpg', 3, 2), thM = new THREE.MeshStandardMaterial({ map: th, roughness: 1, color: 0xf3dba0 }), daub = new THREE.MeshStandardMaterial({ color: 0x9c8a70, roughness: 1 });
    var cone = new THREE.ConeGeometry(1, 1, 20, 1, true), drum = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true), n = 0, placed = [];
    var roofs = new THREE.InstancedMesh(cone, thM, 170), walls = new THREE.InstancedMesh(drum, daub, 170), mt = new THREE.Matrix4(); roofs.frustumCulled = walls.frustumCulled = false; roofs.name = 'the roofs of Alesia';
    for (i = 0; i < 1500 && n < 170; i++) { var hz = 220 - rnd(i + 11) * 500, hx = wallX(hz) + 10 + rnd(i + 21) * 76, rr = 3.8 + rnd(i + 31) * 3.4; if (placed.some(function (p) { return Math.hypot(p[0] - hx, p[1] - hz) < p[2] + rr + .8; }) || (Math.abs(hz - ROADZ) < 12 && hx < wallX(hz) + 16)) continue; placed.push([hx, hz, rr]);
      var hy = townY(hx, hz) + 1.5, rh = rr * (1.05 + rnd(i + 41) * .5); mt.compose(new THREE.Vector3(hx, hy + 4.6 + rh / 2, hz), new THREE.Quaternion(), new THREE.Vector3(rr + .7, rh, rr + .7)); roofs.setMatrixAt(n, mt); mt.compose(new THREE.Vector3(hx, hy + 2.3, hz), new THREE.Quaternion(), new THREE.Vector3(rr, 4.8, rr)); walls.setMatrixAt(n, mt); n++; }
    roofs.count = walls.count = n; S.add(roofs); S.add(walls); this.roofN = n;
    // smoke of a few hearths
    this.smoke = []; placed.filter(function (p, q) { return q % 12 === 3; }).forEach(function (p, q) { for (var e = 0; e < 5; e++) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: self.smokeT, transparent: true, opacity: .34 - e * .055, depthWrite: false })); sp.scale.set(9 + e * 7, 12 + e * 8, 1); sp.position.set(p[0] + e * 3.5, townY(p[0], p[1]) + 12 + e * 10, p[1] + e * 2.5); S.add(sp); self.smoke.push({ sp: sp, x: sp.position.x, ph: q + e }); } });
    this.anims.push(function (t) { self.smoke.forEach(function (s) { s.sp.position.x = s.x + Math.sin(t * .2 + s.ph) * 1.2; }); });
    // thickets on the open ground and along the river, and woods on the slopes
    var leaf = canvasTex(512, 512, function (c, w) { c.clearRect(0, 0, w, w); c.scale(2, 2); w = 256; for (var k = 0; k < 420; k++) { var a = rnd(k) * 6.283, d = Math.pow(rnd(k + 900), .6) * w * .46, v = rnd(k + 3), lx = w / 2 + Math.cos(a) * d, ly = w / 2 + Math.sin(a) * d * .9;
      c.fillStyle = 'rgb(' + Math.round(28 + v * 58) + ',' + Math.round(52 + v * 72) + ',' + Math.round(20 + v * 34) + ')'; c.beginPath(); c.ellipse(lx, ly, 5 + rnd(k + 5) * 7, 2.5 + rnd(k + 7) * 3.5, rnd(k + 11) * 3.2, 0, 7); c.fill(); } });
    var LM = this.leafM = new THREE.MeshLambertMaterial({ map: leaf, alphaTest: .45, side: THREE.DoubleSide }), DM = new THREE.MeshLambertMaterial({ color: 0x1c2a16 });
    var cpz = [], cuv = [], cix = [], nq = 54; for (i = 0; i < nq; i++) { var ca = rnd(i + 1) * 6.283, ce = Math.asin(rnd(i + 2) * 2 - 1), cr = .25 + .6 * rnd(i + 3), cc = new THREE.Vector3(Math.cos(ca) * Math.cos(ce) * cr, Math.sin(ce) * cr * .8, Math.sin(ca) * Math.cos(ce) * cr), cs = .42 + rnd(i + 4) * .3,
      qq = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i + 5) * 6.3, rnd(i + 6) * 6.3, rnd(i + 7) * 6.3));
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) { var v = new THREE.Vector3(e[0] * cs, e[1] * cs, 0).applyQuaternion(qq).add(cc); cpz.push(v.x, v.y, v.z); cuv.push((e[0] + 1) / 2, (e[1] + 1) / 2); }); cix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    var crown = new THREE.BufferGeometry(); crown.setAttribute('position', new THREE.Float32BufferAttribute(cpz, 3)); crown.setAttribute('uv', new THREE.Float32BufferAttribute(cuv, 2)); crown.setIndex(cix); crown.computeVertexNormals();
    var heart = new THREE.IcosahedronGeometry(.5, 1);
    function foliage(parent, x, y, z, sx, sy, k) { var cr = new THREE.Mesh(crown, LM); cr.scale.set(sx, sy, sx); cr.position.set(x, y, z); cr.rotation.y = rnd(k) * 6.3; parent.add(cr); var ht = new THREE.Mesh(heart, DM); ht.scale.set(sx, sy, sx); ht.position.set(x, y, z); parent.add(ht); return ht; }
    THICK.forEach(function (p, i) { var bs = 1.55 + rnd(i + 5) * .25, bu = foliage(S, p[0], self.floorY(p[0], p[1]) + bs * .78, p[1], bs * 1.9, bs * 1.55, i); bu.name = 'a thicket'; self.solid(p[0], p[1], bs * 1.0, 'a thicket'); self.walls.push(bu); });
    var spots = []; for (i = 0; i < 40; i++) spots.push([152 + rnd(i + 300) * 62, 330 - rnd(i + 500) * 700]); for (i = 0; i < 16; i++) spots.push([118 + rnd(i + 340) * 5, 300 - rnd(i + 540) * 640]); for (i = 0; i < 44; i++) spots.push([-96 - rnd(i + 700) * 260, 300 - rnd(i + 800) * 640]);
    spots.forEach(function (p, k) { if (p[0] < 0 && p[0] > -175 && Math.abs(p[1] + 30) < 70) return; if (Math.abs(p[1] - ROADZ) < 7) return; if (p[0] > 0 && p[0] > wallX(p[1]) - 26) return; var y = self.floorY(p[0], p[1]), hh = 4.2 + rnd(k + 1) * 3.4, t = new THREE.Group(); t.position.set(p[0], y, p[1]); S.add(t);
      self.log([0, -.2, 0], [(rnd(k) - .5) * .3, hh, (rnd(k + 2) - .5) * .3], .26, M.bark, t, .13);
      for (var q = 0; q < 4; q++) { var s = (1.6 + rnd(k * 4 + q) * 1.0) * 1.8; foliage(t, (rnd(k * 3 + q) - .5) * 2.2, hh + .6 + q * .75 + rnd(k + q * 5) * .5, (rnd(k * 5 + q) - .5) * 2.2, s, s * (.8 + rnd(k + q) * .4), k * 7 + q); } });
  };
  /* the outer side: level ground, the hill of the relief army, and its standards */
  Game.prototype.outerSide = function () {
    var self = this, M = this.mats, xs = [], zs = [], x, z;
    for (x = XO; x >= -134; x -= 4) xs.push(x); for (x = -142; x >= -206; x -= 8) xs.push(x); for (x = -225; x >= -560; x -= 25) xs.push(x); xs.reverse();
    for (z = 480; z >= -540; z -= 10) zs.push(z);
    this.grid(xs, zs, outY, this.farM, 'the outer hills');
  };

  /* ================================================================== walking
     The figures that travel are the approved figures exported WITH their skeletons (lib/alesia/<name>_rig.glb, build_figure_alesia.py ... rig).
     A stride is not a recorded clip: it is worked out from how far the figure has gone. While a foot is on the ground it stays where it was put
     (so feet do not slide), the other swings forward, the hips dip a little at each step, and the knees bend to fit (a two-bone reach).
     Arms that carry a shield, a javelin or a staff stay as posed; a free arm swings. stride() is a pure function of distance, so every
     moment of every walk can be checked. The same joints are used for the few gestures of the surrender. */
  var RIGGED = { legionarius: 1, caesar: 1, bellator: 1, bellator2: 1, vercingetorix: 1, nobilis: 1 };
  //            D = meters per full stride (two steps); lift = how high the swinging foot rises; armL / armR = that arm is free to swing;
  //            tilt = a held spear or javelin is sloped back so its butt clears the ground
  var GAIT = { legionarius: { D: 1.3, lift: .085, tilt: .42, out: .25 }, caesar: { D: 1.18, lift: .07 }, bellator: { D: 1.22, lift: .08, tilt: .42, out: .16 }, bellator2: { D: 1.22, lift: .08, tilt: .42, out: .16 },
    vercingetorix: { D: 1.04, lift: .065, armL: 1, armR: 1, swing: .18 }, nobilis: { D: 1.2, lift: .075, armL: 1, armR: 1, swing: .2 } };
  var DUTY = .62, TOE = .17, AXX = null, AXY = null, AXZ = null, TQ = null, TQ2 = null;
  function cloneRig(src) {
    var c = src.clone(true), bones = {}, skel = {};
    c.traverse(function (o) { if (o.isBone) bones[o.name] = o; });
    c.traverse(function (o) { if (o.isSkinnedMesh) { var sk = o.skeleton; if (!skel[sk.uuid]) skel[sk.uuid] = new THREE.Skeleton(sk.bones.map(function (b) { return bones[b.name]; }), sk.boneInverses); o.bind(skel[sk.uuid], o.bindMatrix); } });
    return c;
  }
  Game.prototype.rigUp = function (F) {
    var m = F.m, root = F.root; root.updateMatrixWorld(true); if (!AXX) { AXX = new THREE.Vector3(1, 0, 0); AXY = new THREE.Vector3(0, 1, 0); AXZ = new THREE.Vector3(0, 0, 1); TQ = new THREE.Quaternion(); TQ2 = new THREE.Quaternion(); }
    var rq = root.getWorldQuaternion(new THREE.Quaternion()).invert(), rm = new THREE.Matrix4().copy(root.matrixWorld).invert();
    // a joint remembers how it lay at rest, so it can be turned about the figure's own sideways (or upright) axis whatever its bone's own axes are
    function J(n) { var b = m.getObjectByName(n.replace(/\./g, '')); if (!b) return null; var C = rq.clone().multiply(b.parent.getWorldQuaternion(new THREE.Quaternion())); return { b: b, q0: b.quaternion.clone(), C: C, Ci: C.clone().invert(), p: b.getWorldPosition(new THREE.Vector3()).applyMatrix4(rm) }; }
    var R = { w: 0, all: [], on: false }; ['L', 'R'].forEach(function (s) { var g = R[s] = { hip: J('upperleg01.' + s), knee: J('lowerleg01.' + s), foot: J('foot.' + s), arm: J('upperarm01.' + s), fore: J('lowerarm01.' + s), wrist: J('wrist.' + s) };
      var h = g.hip.p, k = g.knee.p, a = g.foot.p; g.lt = Math.hypot(k.y - h.y, k.z - h.z); g.ls = Math.hypot(a.y - k.y, a.z - k.z); g.a1 = Math.atan2(k.z - h.z, h.y - k.y); g.a2 = Math.atan2(a.z - k.z, k.y - a.y); g.hy = h.y; g.hz = h.z; g.ay = a.y; g.az = a.z;
      R.all.push(g.hip, g.knee, g.foot, g.arm, g.fore, g.wrist); });
    R.neck = [J('neck01'), J('neck02'), J('head')].filter(Boolean); R.neck.forEach(function (j) { R.all.push(j); }); R.J = J;
    // 163 bones a figure, most of them never moved (fingers, face, toes): none is recomputed unless stride() has turned it
    m.traverse(function (o) { if (o.isBone) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
    var G = F.gt = {}, src = GAIT[F.key], k; for (k in src) G[k] = src[k];
    // how far the hips must come down at the moment both feet are on the ground, so that both legs can reach
    var g0 = R.L, S = G.D * DUTY, reach = (g0.lt + g0.ls) * .985, need = (g0.hy - g0.ay) - Math.sqrt(Math.max(.01, reach * reach - Math.pow(S * .5 * .86, 2))); G.dip = clamp(need, .012, .075);
    return R;
  };
  function turn2(J, ang, angZ) { J.b.quaternion.copy(J.Ci).multiply(TQ2.setFromAxisAngle(AXZ, angZ)).multiply(TQ.setFromAxisAngle(AXX, ang)).multiply(J.C).multiply(J.q0); J.b.updateMatrix(); }
  function turn(J, ang, ax) { J.b.quaternion.copy(J.Ci).multiply(TQ.setFromAxisAngle(ax || AXX, ang)).multiply(J.C).multiply(J.q0); J.b.updateMatrix(); }
  // s = meters walked so far; w = how fully the figure is walking (0 standing as posed, 1 in full stride)
  Game.prototype.stride = function (F, s, w) {
    var R = F.rig; if (!R) return; if (w <= 0) { if (R.w || R.on) { R.all.forEach(function (j) { j.b.quaternion.copy(j.q0); j.b.updateMatrix(); }); F.m.position.y = 0; if (F.staff) F.staff.position.y = 0; R.w = 0; R.on = false; } return; }
    R.w = w; var G = F.gt, D = G.D, S = D * DUTY, uL = ((s / D) % 1 + 1) % 1, PI2 = Math.PI * 2;
    var bob = w * (.006 + G.dip * (.5 + .5 * Math.cos(2 * PI2 * (uL - .04)))); F.m.position.y = -bob; if (F.staff) F.staff.position.y = bob + .05 * w;
    ['L', 'R'].forEach(function (sd, i) { var g = R[sd], u = (uL + i * .5) % 1, z, y, pitch, q, e;
      // on the ground the foot stays put, and near the end the heel comes up over the toes; in the air it swings through and the toes come up for the next heel strike
      if (u < DUTY) { q = u / DUTY; z = S / 2 - S * q; e = ease(seg(q, .7, 1)); pitch = .55 * e - .2 * (1 - ease(seg(q, 0, .14))); y = TOE * Math.sin(Math.max(0, pitch)); }
      else { q = (u - DUTY) / (1 - DUTY); e = ease(q); z = -S / 2 + S * e; pitch = lerp(.55, -.2, e); y = TOE * Math.sin(Math.max(0, pitch)) + G.lift * Math.sin(Math.PI * q); }
      z *= w; y *= w; pitch *= w;
      var vz = g.az - g.hz + z, vy = (g.ay + y) - (g.hy - bob), d = Math.min(Math.hypot(vz, vy), (g.lt + g.ls) * .9995), phi = Math.atan2(vz, -vy);
      var a = Math.acos(clamp((g.lt * g.lt + d * d - g.ls * g.ls) / (2 * g.lt * d), -1, 1)), kn = Math.acos(clamp((g.lt * g.lt + g.ls * g.ls - d * d) / (2 * g.lt * g.ls), -1, 1));
      var alpha = phi + a, gamma = alpha - (Math.PI - kn), d1 = alpha - g.a1, d2 = (gamma - g.a2) - d1;
      turn(g.hip, -d1); turn(g.knee, -d2); turn(g.foot, pitch + (gamma - g.a2)); });
    var sw = (G.swing || .32) * w, c = Math.cos(PI2 * uL);
    if (G.armL) { turn(R.L.arm, c * sw); turn(R.L.fore, -.12 * w * (1 - c)); }
    if (G.armR) { turn(R.R.arm, -c * sw); turn(R.R.fore, -.12 * w * (1 + c)); }
    if (G.tilt) turn(R.R.wrist, G.tilt * w);
    // a shield hangs a little out from the body while its bearer walks, so the near knee passes inside it
    if (G.out) turn(R.L.arm, G.out * w, AXZ);
  };
  // a walk of a known length: full stride in the middle, easing out of and into the standing pose over the first and last steps
  // the carrying of earth at the works: when each man lifts his basket, sets out, tips it on the rampart, turns, and is back (seconds into the beat)
  function labT(k, len) { var a0 = .2 + k * .7, T0 = a0 + 1.9, t1 = T0 + len / 1.25, t2 = t1 + 1.7, t3 = t2 + .9, t4 = t3 + len / 1.25; return { a0: a0, T0: T0, t1: t1, t2: t2, t3: t3, t4: t4, end: t4 + 1.6 }; }
  Game.prototype.walk = function (F, s, len) { F._s = s; F._w = clamp(Math.min(s, len - s) / .4, 0, 1); };
  // a figure somewhere along its route: standing as posed before the start, walking on the way, turned to its last facing at the end
  Game.prototype.along = function (F, R, s, endYaw) {
    s = clamp(s, 0, R.len); var p = R.at(s), yaw = endYaw == null ? p[2] : mixAng(p[2], endYaw, ease(seg(s, R.len - .9, R.len)));
    this.put(F, p[0], p[1], yaw); this.walk(F, s, R.len);
  };
  // where the wrist is, in the figure's own frame (x to its left, y up, z the way it faces)
  Game.prototype.wrist = function (F, sd) { F.m.updateMatrixWorld(true); return F.m.worldToLocal(F.rig[sd].wrist.b.getWorldPosition(new THREE.Vector3())); };
  /* a hand that can close round a shaft laid across the palm (the method of the Daedalus builder, done here at run time): the knuckle line and the way the
     fingers point give the palm; each finger joint in turn is bent until that part of the finger rests on the shaft. The joints and their angles are found once. */
  Game.prototype.grip = function (F, sd, rho) {
    var R = F.rig, m = F.m, self = this, V3 = THREE.Vector3; F.root.updateMatrixWorld(true);
    function loc(b) { return m.worldToLocal(b.getWorldPosition(new V3())); }
    function B(n) { return m.getObjectByName((n + '.' + sd).replace(/\./g, '')); }
    var J = {}, fi, sg; for (fi = 1; fi <= 5; fi++) for (sg = 1; sg <= 3; sg++) { J[fi + '' + sg] = R.J('finger' + fi + '-' + sg + '.' + sd); R.all.push(J[fi + '' + sg]); }
    var f2 = loc(B('finger2-1')), f5 = loc(B('finger5-1')), k = f5.clone().sub(f2).normalize(), f = loc(B('finger3-2')).sub(loc(B('finger3-1'))).normalize(), pn = new V3().crossVectors(k, f).normalize();
    if ((sd === 'R') === (pn.x < 0)) pn.multiplyScalar(-1);                    // the palm of a hanging hand faces the thigh
    var C0 = f2.clone().add(f5).multiplyScalar(.5).addScaledVector(pn, rho + .011).addScaledVector(f, .018), list = [];
    function far(p) { var d = p.clone().sub(C0); return d.sub(k.clone().multiplyScalar(d.dot(k))).length(); }
    function tail(fi, sg) { m.updateMatrixWorld(true); if (sg < 3) return loc(J[fi + '' + (sg + 1)].b); var a = loc(J[fi + '3'].b), b = loc(J[fi + '2'].b); return a.clone().add(a.clone().sub(b).multiplyScalar(.85)); }
    for (fi = 2; fi <= 5; fi++) { var sign = 0; for (sg = 1; sg <= 3; sg++) { var j = J[fi + '' + sg], a = 0;
        if (!sign) { turn(j, .3, k); var d1 = far(tail(fi, 1)); turn(j, -.3, k); var d2 = far(tail(fi, 1)); sign = d1 < d2 ? 1 : -1; turn(j, 0, k); }
        while (a < 1.75 && far(tail(fi, sg)) > rho + .009) { a += .05; turn(j, sign * a, k); }
        list.push({ j: j, a: sign * a, ax: k }); } }
    // the thumb comes over from the other side
    var th = loc(J['13'].b).sub(loc(J['11'].b)).normalize(), ta = new V3().crossVectors(th, pn).normalize(), s1; turn(J['12'], .3, ta); m.updateMatrixWorld(true); var e1 = far(loc(J['13'].b)); turn(J['12'], -.3, ta); m.updateMatrixWorld(true); s1 = e1 < far(loc(J['13'].b)) ? 1 : -1; turn(J['12'], 0, ta);
    list.push({ j: J['12'], a: s1 * .5, ax: ta }, { j: J['13'], a: s1 * .55, ax: ta });
    list.forEach(function (q) { turn(q.j, 0, q.ax); }); m.updateMatrixWorld(true);
    var wb = R[sd].wrist.b, toW = function (p) { return wb.worldToLocal(m.localToWorld(p.clone())); }, c0 = toW(C0), c1 = toW(C0.clone().add(k));
    return { list: list, rho: rho, close: function (c) { list.forEach(function (q) { turn(q.j, q.a * c, q.ax); }); },
      // where the middle of the closed hand is now, and which way the shaft in it runs (from the little finger to the forefinger), in the figure's frame
      point: function () { m.updateMatrixWorld(true); return m.worldToLocal(wb.localToWorld(c0.clone())); }, axis: function () { m.updateMatrixWorld(true); var a = m.worldToLocal(wb.localToWorld(c0.clone())), b = m.worldToLocal(wb.localToWorld(c1.clone())); return a.sub(b).normalize(); } };
  };
  // the three arm angles (shoulder forward, shoulder inward, elbow) that bring a point of the hand (the wrist, or pt()) to a target: found once by trying them, as a careful person would with a jointed doll
  Game.prototype.reach = function (F, sd, target, pt) {
    var g = F.rig[sd], best = null, self = this, a, b, c, z0 = this.wrist(F, sd).z, x0 = Math.abs(this.wrist(F, sd).x); pt = pt || function () { return self.wrist(F, sd); };
    turn(g.arm, -.6); var sa = this.wrist(F, sd).z > z0 ? -1 : 1; turn(g.arm, 0); turn(g.fore, -.6); var sb = this.wrist(F, sd).z > z0 ? -1 : 1; turn(g.fore, 0); turn2(g.arm, 0, .3); var sc = Math.abs(this.wrist(F, sd).x) < x0 ? 1 : -1; turn(g.arm, 0);
    function tryIt(a, b, c) { turn2(g.arm, sa * a, sc * c); turn(g.fore, sb * b); var d = pt().distanceTo(target); if (!best || d < best.err) best = { a: sa * a, b: sb * b, c: sc * c, err: d, ua: a, ub: b, uc: c }; }
    for (a = -.3; a <= 2.21; a += .125) for (b = 0; b <= 2.21; b += .125) for (c = -.2; c <= .61; c += .1) tryIt(a, b, c);
    var a0 = best.ua, b0 = best.ub, c0 = best.uc; for (a = a0 - .12; a <= a0 + .121; a += .03) for (b = b0 - .12; b <= b0 + .121; b += .03) for (c = c0 - .09; c <= c0 + .091; c += .03) tryIt(a, Math.max(0, b), c);
    turn2(g.arm, best.a, best.c); turn(g.fore, best.b); best.p = pt().clone(); turn(g.arm, 0); turn(g.fore, 0); return best;
  };
  /* a thing a figure carries that can leave it (a sword thrown down, a shield, a spear): while it is carried the figure's own piece is shown; once it is
     let go, a loose copy of the same piece takes over, starting exactly where the carried one was. piv: the point of it that comes to rest on the ground. */
  Game.prototype.prop = function (F, re, sign, name) {
    var self = this, parts = [], g = new THREE.Group(), box = new THREE.Box3(), inv; F.root.updateMatrixWorld(true); inv = new THREE.Matrix4().copy(F.m.matrixWorld).invert();
    F.m.traverse(function (o) { if (o.isMesh && re.test(o.name)) parts.push(o); });
    parts.forEach(function (o) { var p = o.geometry.attributes.position, arr = new Float32Array(p.count * 3), t = new THREE.Vector3(), i; if (o.isSkinnedMesh) o.skeleton.update();
      for (i = 0; i < p.count; i++) { if (o.getVertexPosition) o.getVertexPosition(i, t); else t.fromBufferAttribute(p, i); t.applyMatrix4(o.matrixWorld).applyMatrix4(inv); arr[i * 3] = t.x; arr[i * 3 + 1] = t.y; arr[i * 3 + 2] = t.z; box.expandByPoint(t); }
      var ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.BufferAttribute(arr, 3)); if (o.geometry.attributes.uv) ng.setAttribute('uv', o.geometry.attributes.uv); if (o.geometry.index) ng.setIndex(o.geometry.index); ng.computeVertexNormals();
      var nm = new THREE.Mesh(ng, o.material); nm.name = o.name + '_loose'; nm.renderOrder = 2; g.add(nm); });
    var piv = new THREE.Vector3((box.min.x + box.max.x) / 2, sign > 0 ? box.min.y : name === 'sword' ? box.max.y - .2 : (box.min.y + box.max.y) / 2, sign > 0 ? box.max.z : box.min.z);
    g.children.forEach(function (c) { c.position.copy(piv).multiplyScalar(-1); c.visible = false; }); g.position.copy(piv); g.visible = false; F.m.add(g);
    var P = { F: F, g: g, parts: parts, piv: piv, sign: sign, name: name, box: box, len: box.max.y - box.min.y, on: false }; this.props.push(P); return P;
  };
  // carried by its bearer (on = false) or loose (on = true) at a place and a turn given in the bearer's own frame
  Game.prototype.loose = function (P, on, pos, quat) {
    if (P.on !== on) { P.on = on; P.parts.forEach(function (o) { o.visible = !on && !P.always; }); }
    if (!on) { var w = P.always ? (P.F._w || 0) : 0; P.g.position.copy(P.piv); P.g.position.x -= .035 * w; P.g.rotation.set(0, 0, -.1 * w); }
    var vis = (on || !!P.always) && P.F.on; if (P.g.visible !== vis) { P.g.visible = vis; P.g.children.forEach(function (c) { c.visible = vis; }); }
    if (on) { P.g.position.copy(pos); if (quat && quat.isQuaternion) P.g.quaternion.copy(quat); else P.g.rotation.set(quat || 0, 0, 0); }
  };

  /* ================================================================== people */
  Game.prototype.cast = function (key, parent) {
    var src = ASSET[key];
    if (!src._prep) { src._prep = true; var lo = Infinity, sp = [];
      if (RIGGED[key]) src.updateMatrixWorld(true);
      var env = this.env; src.traverse(function (o) { if (!o.isMesh) return; if (/body$/.test(o.material.name)) { o.material.transparent = false; o.material.alphaTest = 0; o.material.depthWrite = true; }
        if (env && (o.material.metalness > .4 || /^(mail|giron|gbronze|ggold)/.test(o.material.name))) { o.material.envMap = env; o.material.envMapIntensity = /^mail/.test(o.material.name) ? .45 : .8; }
        if (/spear/.test(o.name) && !RIGGED[key]) { o.geometry.computeBoundingBox(); lo = Math.min(lo, o.geometry.boundingBox.min.y + o.position.y); sp.push(o); } });
      // a spear rests its butt on the ground beside the foot: it must not go down into the earth
      if (lo < -.005) sp.forEach(function (o) { o.position.y -= lo; }); }
    var m = RIGGED[key] ? cloneRig(src) : src.clone(true); parent.add(m); m.traverse(function (o) { if (o.isMesh) o.renderOrder = 2; }); return m;
  };
  Game.prototype.fig = function (name, key, x, z, yaw) {
    var root = new THREE.Group(); this.S.add(root); var m = this.cast(key, root);
    var sh = new THREE.Mesh(new THREE.CircleGeometry(.5, 16), new THREE.MeshBasicMaterial({ map: this.blob, transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .025; sh.renderOrder = 1; root.add(sh);
    var F = { name: name, key: key, root: root, m: m, r: /^(legionarius|bellator|bellator2)$/.test(key) ? .45 : ({ aquilifer: .48, centurio: .46, senex_stans: .4 })[key] || .36, gait: 0, mv: 0, on: true }; this.figs.push(F); this.put(F, x, z, yaw || 0); if (RIGGED[key]) F.rig = this.rigUp(F); return F;
  };
  Game.prototype.put = function (F, x, z, yaw) { var p = F.root.position; p.set(x, this.floorY(x, z), z); if (yaw != null) F.root.rotation.y = yaw; };
  Game.prototype.show = function (F, on) { F.on = on; F.root.visible = on; F.m.visible = on; };
  // something that stands on the ground with the right hand on it: the eagle's staff, a standard
  Game.prototype.inHand = function (F, obj, shaft, dz, at) { var hr = at || F.m.getObjectByName('hand_R'); F.root.updateMatrixWorld(true); var hp = F.m.worldToLocal(hr.getWorldPosition(new THREE.Vector3())), g = new THREE.Group(); g.position.set(hp.x, 0, hp.z + (dz == null ? .035 : dz)); g.add(obj); F.m.add(g); F.held = shaft; F.hand = hr; F.staff = obj; return obj; };
  /* where a pole stands in a closed fist: the place, level with the hand, that has the hand's own skin all round it and the most room (found from the figure itself,
     because the point the builder gives for the hand is at the knuckles, not in the hollow of the fist). Returns a marker fixed to the figure at that place. */
  Game.prototype.fistHollow = function (F) {
    var body = null, m = F.m, hr0 = m.getObjectByName('hand_R'); F.root.updateMatrixWorld(true); m.traverse(function (o) { if (o.isMesh && /_body$/.test(o.name)) body = o; });
    var hr = m.worldToLocal(hr0.getWorldPosition(new THREE.Vector3())), p = body.geometry.attributes.position, pts = [], t = new THREE.Vector3(), best = null, i, dx, dz;
    for (i = 0; i < p.count; i++) { t.fromBufferAttribute(p, i); body.localToWorld(t); m.worldToLocal(t); if (Math.abs(t.y - hr.y) < .05 && Math.hypot(t.x - hr.x, t.z - hr.z) < .16) pts.push([t.x, t.z]); }
    for (dx = -.13; dx <= .13; dx += .004) for (dz = -.13; dz <= .13; dz += .004) { var x = hr.x + dx, z = hr.z + dz, min = 9, sec = {}; pts.forEach(function (q) { var d = Math.hypot(q[0] - x, q[1] - z); if (d < min) min = d; if (d < .07) sec[Math.floor((Math.atan2(q[1] - z, q[0] - x) + Math.PI) / (Math.PI / 4))] = 1; }); if (Object.keys(sec).length >= 7 && (!best || min > best.min)) best = { x: x, z: z, min: min }; }
    var mk = new THREE.Object3D(); mk.name = 'grip_R'; mk.position.set(best ? best.x : hr.x, hr.y, best ? best.z : hr.z); m.add(mk); F.grip = { room: best ? best.min : 0, found: !!best }; return mk;
  };
  // a plain military standard: a pole, a crossbar and a cloth (the reward's Roman vexilla, and the far "signa" of the relief army)
  Game.prototype.standard = function (hgt, cloth, parent, cw) {
    var g = new THREE.Group(), M = this.mats, sh = this.log([0, .02, 0], [0, hgt, 0], .026, M.bark, g); this.log([-(cw || .6) * .57, hgt - .12, 0], [(cw || .6) * .57, hgt - .12, 0], .018, M.bark, g);
    cw = cw || .6; var c = new THREE.Mesh(new THREE.PlaneGeometry(cw, cw * 1.03), cloth); c.position.set(0, hgt - .14 - cw * .52, .01); g.add(c); var tip = new THREE.Mesh(new THREE.ConeGeometry(.035, .16, 6), M.iron); tip.position.y = hgt + .08; g.add(tip); (parent || this.S).add(g); g.userData.shaft = sh; return g;
  };
  Game.prototype.people = function () {
    var self = this, M = this.mats, F = this.F = {}, PI = Math.PI, i;
    // Romans
    F.caesar = this.fig('Caesar', 'caesar', -3, 44.5, 1.0);
    F.e1 = this.fig('legionary beside Caesar before the town 1', 'legionarius', -1.5, 43.0, .8); F.e2 = this.fig('legionary beside Caesar before the town 2', 'legionarius', -1.7, 46.0, 1.0);
    // the centurion stands in the natural stance, hand on hip, his head turned to the rising rampart; his body is toward the men who carry the earth
    F.centurio = this.fig('the centurion', 'centurio', -3.3, 31.4, .12); F.centurio.m.traverse(function (o) { if (o.isMesh && /_vitis$/.test(o.name)) F.centurio.held = o; }); F.centurio.hand = F.centurio.m.getObjectByName('hand_R');
    F.w1 = this.fig('legionary at the works 1', 'legionarius', LAB[0][0][0], LAB[0][0][1], -PI / 2); F.w2 = this.fig('legionary at the works 2', 'legionarius', LAB[1][0][0], LAB[1][0][1], -PI / 2);
    // these two have laid their shields and javelins by, to carry earth: the same pieces lie on the ground near the stack of stakes
    [F.w1, F.w2].forEach(function (f, k) { f.r = .3; f.gt.tilt = 0; f.gt.out = 0; f.root.updateMatrixWorld(true);
      var sh = self.prop(f, /_(shield|boss|spina)$/, -1, 'shield'), pl = self.prop(f, /_(pilum|pilum_iron|pilum_point)$/, 1, 'javelin'), hold = new THREE.Group(); hold.position.set(-10.6 + k * 1.5, 0, 33.3 + k * .5); hold.rotation.y = .5 + k * .5; self.S.add(hold);
      [sh, pl].forEach(function (P, n) { P.fixed = true; P.on = true; P.parts.forEach(function (o) { o.visible = false; }); hold.add(P.g); P.g.position.set(n ? .62 : 0, n ? .016 : .012, n ? -1.1 : 0); P.g.rotation.set(n ? PI / 2 : -PI / 2, 0, 0); P.g.visible = true; P.g.children.forEach(function (c) { c.visible = true; }); });
      self.solid(hold.position.x, hold.position.z, .5, 'arms laid by');
      f.carry = { R: self.reach(f, 'R', new THREE.Vector3(-.285, 1.02, .37)), L: self.reach(f, 'L', new THREE.Vector3(.285, 1.02, .37)) }; f.lab = LAB[k]; f.len = Math.hypot(LAB[k][1][0] - LAB[k][0][0], LAB[k][1][1] - LAB[k][0][1]); f.head = Math.atan2(LAB[k][1][0] - LAB[k][0][0], LAB[k][1][1] - LAB[k][0][1]); f.basket = self.corbes[k]; });
    F.guards = [-1.0, -2.0].map(function (z, k) { return self.fig('guard ' + (k + 1), 'legionarius', XLINE, z, PI / 2); });
    F.sentries = [POSTS[0], POSTS[1]].map(function (z, k) { return self.fig('sentry ' + (k + 1), 'legionarius', XLINE, z, PI / 2); });
    F.runners = [-49.9, -51.0, -52.1].map(function (z, k) { var f = self.fig('soldier running to the wall ' + (k + 1), 'legionarius', XLINE, z, PI / 2); f.z0 = z; f.z1 = POSTS[k + 2]; return f; });
    F.l1 = this.fig('legionary of Caesar\'s guard 1', 'legionarius', -17, -76.6, 0); F.l2 = this.fig('legionary of Caesar\'s guard 2', 'legionarius', -18.6, -75.2, 0);
    // the eagle-bearer stands on the wall beside the gate
    F.aquilifer = this.fig('the eagle-bearer', 'aquilifer', 2.9, -81.7, PI / 2); var st = new THREE.Group(), staff = this.log([0, .03, 0], [0, 2.62, 0], .02, M.bark, st);
    var eg = ASSET.aquila.clone(true); eg.traverse(function (o) { if (o.isMesh) { var dark = /eye/.test(o.material.name); o.material = new THREE.MeshStandardMaterial({ color: dark ? 0x2a1206 : 0xffc64d, metalness: dark ? .5 : .62, roughness: dark ? .3 : .36, emissive: dark ? 0 : 0x3d2800, vertexColors: !!o.geometry.attributes.color }); } });
    eg.scale.setScalar(.62); st.add(eg); eg.updateMatrixWorld(true); var eb = new THREE.Box3().setFromObject(eg); eg.position.y = 2.58 - eb.min.y; eg.position.x = -(eb.min.x + eb.max.x) / 2; eg.position.z = -(eb.min.z + eb.max.z) / 2; eg.rotation.y = 0;
    var gl = this.eagleGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .0 })); gl.scale.set(1.9, 1.9, 1); gl.position.y = 3.0; st.add(gl); this.inHand(F.aquilifer, st, staff, 0, this.fistHollow(F.aquilifer));   // the pole stands in the hollow of his closed hand
    // the people of the town (7.78): an elder and four women. All five glide: the women's floor-length dress has no legs under it, and the elder's long tunic tore when he was made to stride.
    F.cives = CIVES.map(function (q, k) { var f = self.fig(k ? 'woman of the town ' + k : 'the elder of the town', q[0], q[1], q[2], -PI / 2); f.home = [q[1], q[2]]; var T = THICK[k < 2 ? 0 : k < 4 ? 1 : 2], side = k < 2 ? (k ? 1 : -1) : k % 2 ? -1 : 1; if (k === 4) side = 1;
      f.rt = route([[T[0] + 3.4 + (k > 2 ? 1.3 : 0), T[1] + side * .5], [T[0] + 1.2, T[1] + side * 3.3], [T[0] - 3.2, T[1] + side * 2.6], [q[1] + 12, q[2]], [q[1], q[2]]]); f.delay = [0, 1.2, 2.2, 3.6, 4.6][k]; return f; });
    DUR.mandubii = Math.ceil(Math.max.apply(null, F.cives.map(function (f) { return f.delay + f.rt.len / VC; })) + 2.5);
    var el = this.elder = F.cives[0]; el.m.traverse(function (o) { if (o.isMesh && /_staff$/.test(o.name)) el.held = o; }); el.hand = el.m.getObjectByName('hand_R');
    // when the elder has stopped he leans on his staff: the standing elder (natural stance) takes the place of the walking one, one fading into the other
    var es = this.elderS = this.fig('the elder of the town, standing', 'senex_stans', CIVES[0][1], CIVES[0][2], -PI / 2); es.m.traverse(function (o) { if (o.isMesh && /_staff$/.test(o.name)) es.held = o; }); es.hand = es.m.getObjectByName('hand_R'); es.tArr = el.delay + el.rt.len / VC;
    [el, es].forEach(function (f) { f.mats = []; f.m.traverse(function (o) { if (o.isMesh) [].concat(o.material).forEach(function (mt) { if (f.mats.indexOf(mt) < 0) { f.mats.push(mt); mt.userData.t0 = mt.transparent; mt.userData.o0 = mt.opacity; mt.userData.d0 = mt.depthWrite; } }); }); });
    // the warriors who come against the wall, from behind the thickets, and go back
    F.att = [0, 1, 2, 3, 4, 5].map(function (k) { var T = THICK[3 + (k >> 1)], side = k % 2 ? -1 : 1, hx = 44.4 + (k % 2) * 1.7, hz = -33.4 - k * 2.5, f = self.fig('Gallic warrior before the wall ' + (k + 1), k % 2 ? 'bellator2' : 'bellator', hx, hz, -PI / 2);
      f.rt = route([[T[0] + 3.3, T[1] + side * .7], [T[0] + 1.0, T[1] + side * 3.2], [T[0] - 3.4, T[1] + side * 2.6], [hx + 14, hz], [hx, hz]]); return f; });
    // the relief army on the far hill: ten warriors come up over the ridge; three of them carry standards
    var bann = new THREE.MeshStandardMaterial({ color: 0x8e2f26, roughness: .9, side: THREE.DoubleSide });
    F.relief = []; for (i = 0; i < 10; i++) { var rz = -21.5 - i * 1.9, rx = -115 - (i % 3) * 2.4, f = this.fig('warrior of the relief army ' + (i + 1), i % 2 ? 'bellator' : 'bellator2', rx, rz, PI / 2); f.far = true; f.rt = route([[rx - 19, rz + 2], [rx - 8, rz + 1], [rx, rz]]);
      if (i % 4 === 1) { f.m.traverse(function (o) { if (o.isMesh && /_spear/.test(o.name)) o.visible = false; }); var sd = this.standard(4.6, bann, null, 1.15); sd.scale.setScalar(1.35); this.inHand(f, sd, sd.userData.shaft); f.noSpear = true; }
      F.relief.push(f); }
    // Vercingetorix, the chief who comes with him, and two warriors
    F.verc = this.fig('Vercingetorix', 'vercingetorix', 47.5, -86.6, -PI / 2); F.nobilis = this.fig('the Gallic chief', 'nobilis', 48.2, -85.0, -PI / 2);
    F.ded = [F.verc, F.nobilis, this.fig('warrior with Vercingetorix 1', 'bellator', 49.6, -83.6, -PI / 2), this.fig('warrior with Vercingetorix 2', 'bellator2', 50.4, -85.6, -PI / 2)];
    var ends = [[12.4, ROADZ], [14.7, -87.5], [16.9, -86.0], [17.6, -88.2]];
    F.ded.forEach(function (f, k) { var p0 = [f.root.position.x, f.root.position.z], e = ends[k]; f.rt = route([p0, [47.2 + k * .5, -88.6 - (k % 2) * .5], [42.6, -88.4 - (k % 2) * .4], [37.6 + k * .8, e[1]], e]); f.end = e; });
    var Lmax = Math.max.apply(null, F.ded.map(function (f) { return f.rt.len; })); F.ded.forEach(function (f, k) { f.lag = [0, 3.2, 6.4, 8.2][k] + 0 * Lmax; f.halt = f.lag + f.rt.len / VD; });
    // what they throw down: the two swords, and each warrior's shield and spear
    F.ded.forEach(function (f, k) { f.root.updateMatrixWorld(true);
      var R0 = f.rig; if (k < 2) { f.sword = self.prop(f, /_(scabbard|hilt|hilt_guard|pommel)$/, -1, 'sword'); f.sword.always = true; f.sword.parts.forEach(function (o) { o.visible = false; }); f.hand = self.grip(f, 'R', .02); var grip = f.sword.piv.clone().add(new THREE.Vector3(0, GRIPY, .028)); f.grasp = self.reach(f, 'R', grip, f.hand.point); f.hold = self.reach(f, 'R', new THREE.Vector3(grip.x - .06, grip.y + .1, grip.z + .4), f.hand.point);
        turn2(R0.R.arm, f.hold.a, f.hold.c); turn(R0.R.fore, f.hold.b); f.hand.close(1); var hq0 = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), f.hand.axis()); f.holdQ0 = hq0; f.holdP0 = f.hand.point().sub(new THREE.Vector3(0, GRIPY, .028).applyQuaternion(hq0)); f.hand.close(0); turn(R0.R.arm, 0); turn(R0.R.fore, 0);
        // which way the neck bends forward
        var R = f.rig, hd = R.neck[R.neck.length - 1], z0 = f.m.worldToLocal(hd.b.getWorldPosition(new THREE.Vector3())).z; turn(R.neck[0], .3); f.m.updateMatrixWorld(true); f.bowSign = f.m.worldToLocal(hd.b.getWorldPosition(new THREE.Vector3())).z > z0 ? 1 : -1; turn(R.neck[0], 0); }
      else { f.shield = self.prop(f, /_(shield|boss|spina)$/, -1, 'shield'); f.spear = self.prop(f, /_(spear|spear_tip)$/, 1, 'spear'); } });
    // Caesar's way from his tent out through the gate to the ground before the camp, with two of his guard
    this.RT = { caesar: route([[-14, -76.7], [-12.5, -79.5], [-7, -84.4], [6.4, -84.4], [8.2, ROADZ], [9.4, ROADZ]]), l1: route([[-17, -76.6], [-16, -77.5], [-13, -80.2], [-7, -84.4], [6.0, -84.4], [7.4, -87.1], [8.4, -87.6]]), l2: route([[-18.6, -75.2], [-17, -76.6], [-16, -77.5], [-13, -80.2], [-7, -84.4], [6.0, -84.4], [6.3, -88.9], [11.4, -89.5]]) };
    DUR.exit = Math.ceil(this.RT.l2.len / VEX + 1);
    DUR.deditio = Math.ceil(F.ded[3].halt + GEST[3] + 12);
    // the reward: standards on the towers and above the gate, lying down until they are raised
    this.signaL = [-72.6, -48.9, -25.2, -1.5].map(function (z, k) { var piv = new THREE.Group(); piv.position.set(XPAL - .55, WY + 3.15 + .09, z - 1.55); self.S.add(piv); var s = self.standard(3.0, M.red, piv); return { piv: piv, k: k, z: z }; });
  };

  /* ================================================================== pose(): where everything is, from the beat numbers in this.K. Nothing else moves the cast. */
  Game.prototype.pose = function () {
    var self = this, K = this.K, F = this.F, PI = Math.PI, t, i;
    this.figs.forEach(function (f) { f._s = 0; f._w = 0; });
    this.setBuilt(.5 * K.wall1 + .5 * K.wall2);
    // Caesar: before the town; then by his tent; then out through the gate with two of his guard
    var tx = K.exit * DUR.exit, sC = tx * VEX;
    if (!this.caesarB) this.put(F.caesar, -3, 44.5, 1.0); else this.along(F.caesar, this.RT.caesar, sC, PI / 2);
    this.along(F.l1, this.RT.l1, sC, PI / 2); this.along(F.l2, this.RT.l2, sC, PI / 2);
    this.setGate(1 - ease(seg(tx, 0, 3))); this.gateFree = K.exit >= 1 || (K.exit > 0 && this._gate < .05 && F.l2.root.position.x > 6.9);
    // the two men at the works: each lifts a basket of earth from the stack of turf, carries it to the rampart, tips it out, and brings the basket back
    var tl = K.wall2 * DUR.wall2;
    [F.w1, F.w2].forEach(function (f, k) { var T = labT(k, f.len), go = trap(seg(tl, T.T0, T.t1)), back = trap(seg(tl, T.t3, T.t4)), q = go - back, A = f.lab[0], B = f.lab[1];
      var yaw = back > 0 ? mixAng(f.head + PI, -PI / 2, ease(seg(tl, T.t4, T.t4 + .7))) : go >= 1 ? mixAng(f.head, f.head + PI, ease(seg(tl, T.t2, T.t3))) : mixAng(-PI / 2, f.head, ease(seg(tl, T.a0 + 1.0, T.T0)));
      self.put(f, lerp(A[0], B[0], q), lerp(A[1], B[1], q), yaw); self.walk(f, back > 0 ? f.len * back : f.len * go, f.len); f.T = T; });
    // the guards go from under the tower to their posts along the palisade
    function facing(k, rest, go) { return lerp(rest, go, ease(Math.min(seg(k, 0, .12), seg(1 - k, 0, .12)))); }
    var gk = ease(K.guards); this.put(F.guards[0], XLINE, lerp(-1.0, 4.4, gk), facing(K.guards, PI / 2, 0)); this.put(F.guards[1], XLINE, lerp(-2.0, 2.4, gk), facing(K.guards, PI / 2, 0)); this.walk(F.guards[0], 5.4 * gk, 5.4); this.walk(F.guards[1], 4.4 * gk, 4.4);
    // the brushwood over the pits
    var bo = 1 - ease(K.lilia); if (this._bo !== bo) { this._bo = bo; this.brushM.opacity = bo; this.brush.visible = bo > .01; }
    // the people of the town come down from behind the thickets and stop before the Roman works
    var tm = K.mandubii * DUR.mandubii; F.cives.forEach(function (f) { var s = Math.max(0, tm - f.delay) * VC; self.along(f, f.rt, s, -PI / 2); self.show(f, K.mandubii > 0); });
    var es = this.elderS, fu = seg(tm, es.tArr + .3, es.tArr + 1.5); if (this._fu !== fu || this._fk !== (K.mandubii > 0)) { this._fu = fu; this._fk = K.mandubii > 0;
      function fade(f, o) { f.mats.forEach(function (mt) { var full = o >= 1; mt.transparent = full ? mt.userData.t0 : true; mt.opacity = mt.userData.o0 * o; mt.depthWrite = full ? mt.userData.d0 : o > .5; }); }
      fade(this.elder, 1 - fu); fade(es, fu); }
    if (fu >= 1) this.show(this.elder, false); this.show(es, K.mandubii > 0 && fu >= 1); if (K.mandubii > 0 && fu > 0 && fu < 1) { es.root.visible = true; es.m.visible = true; }
    // the relief army comes over the far ridge; when the lines have held, it goes back over it
    var tr = K.repel * DUR.repel, flee = ease(seg(tr, TFLEE[0], TFLEE[1]));
    F.relief.forEach(function (f, n) { var e = ease(seg(K.relief * DUR.relief, n * .35, n * .35 + 11)), s = f.rt.len * e * (1 - flee), p = f.rt.at(s); self.put(f, p[0], p[1], flee > 0 && flee < 1 ? p[2] + PI : p[2]); self.walk(f, flee > 0 ? f.rt.len * flee : s, f.rt.len); self.show(f, K.relief > 0 && flee < 1); });
    // the last attack: three soldiers run to their posts; the warriors come on as far as the hidden stakes; two flights of javelins fall short; the warriors go back
    F.runners.forEach(function (f) { var k = seg(tr, 0, 7.2), e = trap(k), len = Math.abs(f.z1 - f.z0); self.put(f, XLINE, lerp(f.z0, f.z1, e), facing(k, PI / 2, 0)); self.walk(f, len * e, len); });
    F.att.forEach(function (f, n) { var lag = n * .5, adv = trap(seg(tr, lag, lag + TA)), back = trap(seg(tr, TB + 1.6 + lag * .3, TB + 1.6 + lag * .3 + TA * .82)), L = f.rt.len, p = f.rt.at(L * (adv - back)), turnK = ease(seg(tr, TB + lag * .3, TB + 1.6 + lag * .3));
      self.put(f, p[0], p[1], back > 0 ? p[2] + PI : mixAng(adv >= 1 ? -PI / 2 : p[2], PI / 2, turnK)); self.walk(f, back > 0 ? L * back : L * adv, L); self.show(f, tr > 0 && back < 1); });
    this.pila.forEach(function (P) { var u = (tr - P.t0) / 1.6, z0 = POSTS[P.j], g = P.g, a = new THREE.Vector3(XPAL - .3, WY + 1.9, z0), b = new THREE.Vector3(P.to[0], .5, z0 + P.to[2]), hh = 3.2, uu = clamp(u, 0, 1); g.visible = u > 0;
      if (g.visible) { g.position.lerpVectors(a, b, uu); g.position.y += 4 * hh * uu * (1 - uu); var vel = b.clone().sub(a); vel.y += 4 * hh * (1 - 2 * uu); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vel.normalize()); } });
    // the surrender
    var td = K.deditio * DUR.deditio;
    F.ded.forEach(function (f, k) { self.along(f, f.rt, Math.max(0, td - f.lag) * VD, -PI / 2); self.show(f, K.deditio > 0); });
    this.figs.forEach(function (f) { if (f.rig && f.on) self.stride(f, f._s, f._w); });
    // ... the arms of the two men at the works come round their baskets, and the baskets go with their hands
    [F.w1, F.w2].forEach(function (f, k) { var T = f.T, c = ease(seg(tl, T.a0, T.a0 + .8)) * (1 - ease(seg(tl, T.t4 + .7, T.t4 + 1.5))), R = f.rig, Bk = f.basket, tip = ease(seg(tl, T.t1 + .15, T.t1 + .75)) * (1 - ease(seg(tl, T.t2 - .5, T.t2)));
      if (c > 0) { turn2(R.R.arm, f.carry.R.a * c, f.carry.R.c * c); turn(R.R.fore, f.carry.R.b * c * (1 - .25 * tip)); turn2(R.L.arm, f.carry.L.a * c, f.carry.L.c * c); turn(R.L.fore, f.carry.L.b * c * (1 - .25 * tip)); R.on = true; }
      var hnd = ease(seg(tl, T.a0 + .7, T.a0 + 1.0)) * (1 - ease(seg(tl, T.t4 + .7, T.t4 + 1.0))), g = Bk.g; f.root.updateMatrixWorld(true);
      var wl = R.L.wrist.b.getWorldPosition(new THREE.Vector3()), wr = R.R.wrist.b.getWorldPosition(new THREE.Vector3()), mid = wl.add(wr).multiplyScalar(.5), fy = f.root.rotation.y; mid.x += Math.sin(fy) * (.07 + .1 * tip); mid.z += Math.cos(fy) * (.07 + .1 * tip); mid.y -= .27;
      g.position.copy(Bk.rest).lerp(mid, hnd); g.rotation.set(0, 0, 0); g.rotation.order = 'YXZ'; g.rotation.y = hnd > 0 ? fy : 0; g.rotation.x = 1.25 * tip;
      var full = tl < T.t1 + .6 ? 1 : 1 - ease(seg(tl, T.t1 + .6, T.t1 + 1.3)); Bk.earth.visible = full > .02; Bk.earth.scale.set(full, .5 * full, full); Bk.held = hnd; Bk.mid = mid; });
    // ... its gestures: the hand takes the sword, holds it out, lets it fall; the head bows. The warriors let shield and spear fall.
    F.ded.forEach(function (f, k) {
      var tv = td - f.halt - GEST[k], R = f.rig;
      if (k < 2) {
        var P = f.sword, g = ease(seg(tv, 0, 1.1)), hd = ease(seg(tv, 1.6, 2.9)), rel = seg(tv, 3.9, 4.75), back = ease(seg(tv, 4.75, 6.4)), a, b, Q = self._q = self._q || new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), GO = new THREE.Vector3(0, GRIPY, .028);
        if (tv > 0 && f.on) { a = lerp(lerp(lerp(0, f.grasp.a, g), f.hold.a, hd), 0, back); b = lerp(lerp(lerp(0, f.grasp.b, g), f.hold.b, hd), 0, back); var c3 = lerp(lerp(lerp(0, f.grasp.c, g), f.hold.c, hd), 0, back); turn2(R.R.arm, a, c3); turn(R.R.fore, b); R.on = true;
          // the fingers close on the hilt as the hand comes to it, and open to let it go
          f.hand.close(ease(seg(tv, .55, 1.25)) * (1 - ease(seg(tv, 3.75, 4.05))));
          var bow = .16 * ease(seg(tv, 6.2, 8.4)); if (k === 0) R.neck.forEach(function (j) { turn(j, f.bowSign * bow); }); }
        if (tv < 1.1 || !f.on) self.loose(P, false);
        else {
          // in the hand the sword lies along the closed fingers; it turns into that line as it is lifted
          var hq = new THREE.Quaternion().setFromUnitVectors(UP, f.hand.axis()), lift = ease(seg(tv, 2.0, 2.9));
          if (rel <= 0) { var into = ease(seg(tv, 1.1, 1.6)); Q.identity().slerp(hq, lift); self.loose(P, true, P.piv.clone().lerp(f.hand.point().sub(GO.clone().applyQuaternion(Q)), into), Q); P.inHand = into >= 1; f.holdQ = f.holdQ || new THREE.Quaternion(); if (tv > 3.0) { f.holdQ.copy(Q); f.holdP = P.g.position.clone(); } }
          else { var from = f.holdP0, fq = f.holdQ0, to = new THREE.Vector3(P.piv.x * .5, .012, 1.42), tq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0)), e = rel * rel, pos = from.clone().lerp(to, rel); pos.y = lerp(from.y, to.y, e) + .16 * Math.sin(Math.PI * rel) * (1 - rel); Q.copy(fq).slerp(tq, ease(rel)); self.loose(P, true, pos, Q); } }
        P.rel = rel; if (rel > 0 || tv < 1.1) P.inHand = false;
      } else {
        var u = seg(tv, 0, .85), u2 = seg(tv, .5, 1.5), Ps = f.shield, Pp = f.spear;
        if (tv <= 0 || !f.on) { self.loose(Ps, false); self.loose(Pp, false); }
        else { var ts = new THREE.Vector3(Ps.piv.x, .012, 1.3), ps = Ps.piv.clone().lerp(ts, u); ps.y = lerp(Ps.piv.y, .012, u * u) + .12 * Math.sin(Math.PI * u) * (1 - u); self.loose(Ps, true, ps, -PI / 2 * ease(u));
          var tp = new THREE.Vector3(Pp.piv.x - .08, .014, .5), pp = Pp.piv.clone().lerp(tp, u2); pp.y = lerp(Pp.piv.y, .014, u2 * u2); self.loose(Pp, true, pp, PI / 2 * ease(u2)); }
        Ps.rel = u; Pp.rel = u2;
      }
    });
    // the reward: the standards are raised on the towers, one after another
    var ks = K.signa; this.signaL.forEach(function (s) { var e = ease(seg(ks * DUR.signa, 5 + s.k * 4.5, 8.5 + s.k * 4.5)); s.piv.rotation.x = PI / 2 * (1 - e) * .985; s.up = e; });
    this.eagleGlow.material.opacity = ks > 0 ? .16 + .05 * Math.sin(this.t * 2) : 0;
    // light: the day of the siege, and the morning after the last fight
    var dawn = ease(seg(tr, TDAWN[0], TDAWN[1]));
    if (this.skyFix) this.setSky(this.skyFix[0], this.skyFix[1]); else this.setSky(0, dawn);
    var tt = this.t; this.fires.forEach(function (f) { var fl = .85 + .15 * Math.sin(tt * 9 + f.ph) * Math.sin(tt * 5.3 + f.ph * 2); f.fl.forEach(function (s, q) { s.scale.set((.75 - q * .15) * fl + .05, (1.0 - q * .2) * fl + .05, 1); }); });
  };
  // run one beat in real time, with its sound and its line of the reading
  Game.prototype.run = function (b) {
    var self = this; this.K[b] = 0; this.tween(DUR[b], function (k) { self.K[b] = k; });
    function later(s, fn) { self.tween(s, function () {}, fn); }
    if (b === 'wall1') { this.sfx('cornu', .7); this.sfx('work', .7); } else if (b === 'wall2') { this.sfx('work', .8); later(7, function () { self.sfx('work', .6); }); } else if (b === 'guards') this.sfx('cornu', .55);
    else if (b === 'mandubii') this.sfx('steps', .35);
    else if (b === 'relief') { this.sfx('horns', .75); later(8, function () { self.sfx('horns', .5); }); }
    else if (b === 'repel') { this.sfx('cornu', .7); later(4, function () { self.sfx('horns', .45); }); later(TA + 1.2, function () { self.sfx('pila', .85); }); later(TDAWN[0] + 2, function () { self.tell('Rōmānī Gallōs vīcērunt, et Gallī in fugā erant.', 'The Romans conquered the Gauls, and the Gauls were in flight.', 9); }); }
    else if (b === 'exit') { this.sfx('gate', .7); later(3, function () { self.sfx('steps', .6); }); }
    else if (b === 'deditio') { var F = this.F; this.drumS = this.sfx('drum', .5); this.tell('Vercingetorix ex oppidō vēnit.', 'Vercingetorix came out of the town.', 11);
      later(F.verc.halt + 1.5, function () { if (self.drumS) { self.drumS.pause(); self.drumS = null; } });
      later(F.verc.halt + 2.6, function () { self.tell(NARR.deditio[0], NARR.deditio[1], 11); });
      [F.verc.halt + GEST[0] + 4.75, F.nobilis.halt + GEST[1] + 4.75, F.ded[2].halt + GEST[2] + .85, F.ded[3].halt + GEST[3] + .85].forEach(function (s, k) { later(s, function () { self.sfx('arms', k < 2 ? .8 : .65); }); });
      later(F.ded[3].halt + GEST[3] + 4, function () { self.tell(NARR.deditio2[0], NARR.deditio2[1], 8); }); }
    if (NARR[b] && b !== 'deditio') this.tell(NARR[b][0], NARR[b][1], b === 'wall2' ? 8 : 9);
  };
  Game.prototype.tell = function (la, en, secs) { var n = this.narr, self = this; n.innerHTML = '<span lang="la">' + la + '</span><i>' + en + '</i>'; n.classList.add('on'); this.tween(secs || 8, function () {}, function () { if (n.innerHTML.indexOf(la) >= 0) n.classList.remove('on'); }); };

  // everything that will appear later (javelins, the Gauls, the loose arms) is made ready for drawing now, so its first appearance does not stall a scene
  Game.prototype.warm = function () {
    var self = this; this.figs.forEach(function (f) { f.root.visible = true; f.m.visible = true; }); this.pila.forEach(function (P) { P.g.visible = true; }); this.props.forEach(function (P) { P.g.visible = true; P.g.children.forEach(function (c) { c.visible = true; }); });
    try { this.r.compile(this.S, this.cam); } catch (e) {} this.props.forEach(function (P) { var v = P.on || !!P.always; P.g.visible = v; P.g.children.forEach(function (c) { c.visible = v; }); }); this.pose();
  };
  Game.prototype.station = function (s) {
    var self = this, g = new THREE.Group(), b = BEAT[s.kind]; this.S.add(g); g.position.set(s.x, s.x > XN || s.x < XO ? this.floorY(s.x, s.z) : profY(s.x, s.z, 1), s.z);
    var S = { cfg: s, g: g, beat: b, headY: { adventus: 2.25, opus: 2.35, vigiles: 2.6, fossae: 1.6, cives: 2.5, auxilium: 6.5, vallum: 2.7, deditio: 2.4 }[s.kind] || 2.4 };
    S.reset = function () { if (b) self.K[b] = 0; };
    S.react = function (quiet) { if (!b) return; if (quiet) self.K[b] = 1; else self.run(b); };
    var box = { fossae: [20, 2.4, 24], cives: [9, 3.4, 9], auxilium: [26, 22, 56], vallum: [2.2, 2.8, 12], deditio: [2, 2.6, 2] }[s.kind] || [1.8, 2.4, 1.8];
    var hit = new THREE.Mesh(new THREE.BoxGeometry(box[0], box[1], box[2]), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = box[1] / 2; hit.userData.hit = s.id; g.add(hit); this.hitMeshes.push(hit); S.hit = hit;
    this.stations[s.id] = S;
  };

  Game.prototype.tween = function (dur, fn, end) { this.tweens = this.tweens || []; this.tweens.push({ t: 0, dur: dur, fn: fn, end: end }); };
  Game.prototype.startAmb = function () {
    if (muted || !this.cfg.audio) return;
    if (!this.amb) { this.amb = new Audio(this.base + this.cfg.audio.amb); this.amb.loop = true; this.amb.volume = .4; }
        var p = this.amb.play(); if (p && p.catch) p.catch(function () {});
  };
  Game.prototype.sfx = function (k, vol) { if (muted || !this.cfg.audio[k]) return null; var src = this.cfg.audio[k];
    if (Array.isArray(src)) { var last = this._last = this._last || {}, i; do { i = Math.floor(Math.random() * src.length); } while (src.length > 1 && i === last[k]); last[k] = i; src = src[i]; }   // a different take each time, never the same twice in a row
    var a = new Audio(this.base + src); a.volume = vol == null ? .85 : vol; var p = a.play(); if (p && p.catch) p.catch(function () {}); return a; };

  Game.prototype.resize = function () { var w = this.st.clientWidth, hh = this.st.clientHeight; if (!w || !hh) return; this.r.setSize(w, hh, false); this.cam.aspect = w / hh; this.cam.updateProjectionMatrix(); };
  Game.prototype.controls = function () {
    var self = this, st = this.st, cv = this.cv, down = null;
    st.addEventListener('keydown', function (e) {
      if (e.target !== st) return;
      var k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) { self.keys[k] = true; e.preventDefault(); self.startAmb(); }
    });
    st.addEventListener('keyup', function (e) { self.keys[e.key.toLowerCase()] = false; });
    st.addEventListener('blur', function () { self.keys = {}; });
    cv.addEventListener('pointerdown', function (e) { ctx(); self.startAmb(); st.focus({ preventScroll: true }); down = { x: e.clientX, y: e.clientY, moved: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener('pointermove', function (e) {
      self.mouse = self.ndc(e.clientX, e.clientY);
      if (down && !self.parade) { var dx = e.clientX - down.x, dy = e.clientY - down.y; down.moved += Math.abs(dx) + Math.abs(dy); down.x = e.clientX; down.y = e.clientY;
        if (down.moved > 5) { self.yaw -= dx * .005; self.pitch = clamp(self.pitch - dy * .004, -.7, .6); } }
    });
    cv.addEventListener('pointerup', function () { var click = down && down.moved <= 5; down = null; if (click && !self.parade) self.open(self.pick(self.mouse)); });
    cv.addEventListener('pointerleave', function () { self.mouse = null; });
  };
  Game.prototype.ndc = function (cx, cy) { var b = this.cv.getBoundingClientRect(); return new THREE.Vector2((cx - b.left) / b.width * 2 - 1, -(cy - b.top) / b.height * 2 + 1); };
  Game.prototype.pick = function (m) { if (!m) return null; var rc = new THREE.Raycaster(); rc.setFromCamera(m, this.cam); var hit = rc.intersectObjects(this.hitMeshes, false)[0]; return hit ? hit.object.userData.hit : null; };
  Game.prototype.say = function (img, html) {
    if (img) this.luca.querySelector('img').src = this.base + this.cfg.luca + img; this.luca.querySelector('.b').innerHTML = html; this.luca.style.display = html ? '' : 'none';
  };
  Game.prototype.closeChoose = function () { this.choose.classList.remove('on'); this.cur = null; if (this.st) this.st.focus({ preventScroll: true }); };
  Game.prototype.count = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return st.done[s.id]; }).length; };
  Game.prototype.next = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return !st.done[s.id]; })[0]; };
  Game.prototype.card = function (img, html, btn, fn, alt, altFn) {
    var self = this; this.cardOn = true;
    var c = h('div', 'ca-card', '<div class="in"><img src="' + this.base + this.cfg.luca + img + '" alt="Luca"><div>' + html + '<button class="go">' + esc(btn) + '</button>' + (alt ? '<button class="alt">' + esc(alt) + '</button>' : '') + '</div></div>', this.st);
    function close() { c.remove(); self.cardOn = false; self.st.focus({ preventScroll: true }); }
    c.querySelector('.go').onclick = function () { close(); if (fn) fn(); };
    if (alt) c.querySelector('.alt').onclick = function () { close(); if (altFn) altFn(); };
  };
  Game.prototype.confetti = function (n, cols) {
    var st = this.st;
    for (var i = 0; i < n; i++) { var c = h('div', 'ca-conf', null, st); c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
      c.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(' + (st.clientHeight + 40) + 'px) rotate(' + (360 + Math.random() * 360) + 'deg)' }], { duration: 2400 + Math.random() * 2000, delay: Math.random() * 1500, easing: 'ease-in', fill: 'forwards' }); }
    setTimeout(function () { [].forEach.call(st.querySelectorAll('.ca-conf'), function (e) { e.remove(); }); }, 6500);
  };

  /* two sounds run under the game: the wind over the plain, and the camp */
  Game.prototype.startAmb = function () {
    var self = this, A = this.cfg.audio; if (muted || !A) return;
    if (!this.loops) this.loops = ['amb', 'camp'].map(function (k) { var a = new Audio(self.base + A[k]); a.loop = true; a.volume = 0; return a; });
    this.loops.forEach(function (a) { var p = a.play(); if (p && p.catch) p.catch(function () {}); });
  };
  Game.prototype.closeChoose = function () { this.choose.classList.remove('on'); this.cur = null; this.fovT = 64; if (this.st) this.st.focus({ preventScroll: true }); };

  Game.prototype.resetScene = function (keepDone) {
    var self = this; this.tweens = []; if (this.narr) this.narr.classList.remove('on'); this.K.signa = 0; if (this.drumS) { this.drumS.pause(); this.drumS = null; }
    this.cfg.stations.forEach(function (s) { var S = self.stations[s.id]; if (!S) return; S.reset(); if (keepDone && self.state.done[s.id]) S.react(true); });
    this.caesarB = !!(keepDone && this.state.done.opus); this.exitOn = !!(keepDone && this.state.done.vallum); this.K.exit = this.exitOn ? 1 : 0;
    if (this.choose) this.closeChoose(); this.pose();
  };
  // where you stand when the game opens: before the town, or a few steps before the next unfinished stop
  Game.prototype.place = function () {
    var nx = this.next(), z = nx ? PLACE[nx.id] : -84.4, x = nx ? at(z).cx : 4.6; this.pos.set(x, at(z).y + 1.65, z); this.yaw = nx ? (nx.id === 'adventus' ? -.62 : 0) : -Math.PI / 2; this.pitch = nx && nx.id === 'adventus' ? .04 : -.03;
  };
  // the ground you can walk on: the way between the lines and along the wall; and, once Caesar has gone out, the gateway and the ground before the camp
  Game.prototype.inWalk = function (x, z) {
    var p = at(z); if (z >= ZMIN && z <= ZMAX && Math.abs(x - p.cx) <= p.hw - .25) return true;
    if (!this.gateFree) return false;
    if (z >= GATE[0] + .5 && z <= GATE[1] - .5 && x >= -1.9 && x <= 6.4) return true;
    return x >= 5.9 && x <= 23.4 && z >= -85.5 && z <= -80.3;
  };
  // a walking figure that comes upon the student does not pass through: the student is moved a step out of its way, and told so
  Game.prototype.aside = function () {
    var self = this, P = this.pos, nxt = this.next(), moved = false;
    function free(x, z, me) { if (!self.inWalk(x, z) || (nxt && z < nxt.stop)) return false; if (self.obst.some(function (o) { return Math.hypot(o[0] - x, o[1] - z) < o[2]; })) return false;
      return !self.figs.some(function (f) { var q = f.root.position; return f !== me && f.on && q.x < 30 && q.x > -20 && Math.hypot(q.x - x, q.z - z) < f.r + .3; }); }
    this.figs.forEach(function (f) { var q0 = f.root.position, ax = f._ax == null ? q0.x : f._ax, az = f._az == null ? q0.z : f._az; f._ax = q0.x; f._az = q0.z; if (!f.on || !(f._w > 0)) return;
      // the whole step the figure has just taken is looked at, not only where it stands now (a slow machine draws few pictures, and the steps between them are long)
      var sx = q0.x - ax, sz = q0.z - az, sl = sx * sx + sz * sz, u = sl > 1e-8 && sl < 16 ? clamp(((P.x - ax) * sx + (P.z - az) * sz) / sl, 0, 1) : 1, q = { x: ax + sx * u, y: q0.y, z: az + sz * u }; if (sl >= 16 || sl <= 1e-8) q = { x: q0.x, y: q0.y, z: q0.z };
      var dx = P.x - q.x, dz = P.z - q.z, d = Math.hypot(dx, dz), need = f.r + .5; if (d >= need || Math.abs(q.y + 1.65 - P.y) > 1.3) return;
      var hy = f.root.rotation.y, hx = Math.sin(hy), hz = Math.cos(hy), side = (dx * hz - dz * hx) >= 0 ? 1 : -1, px = hz * side, pz = -hx * side, ux = d > .01 ? dx / d : px, uz = d > .01 ? dz / d : pz, done = false;
      [[px, pz], [ux, uz], [-px, -pz], [hx, hz]].forEach(function (v) { if (done) return; [need - d + .06, need + .1, need + .5, need + 1.1].forEach(function (s) { if (done) return; var x = P.x + v[0] * s, z = P.z + v[1] * s; if (Math.hypot(x - q.x, z - q.z) >= need - .01 && free(x, z, f)) { P.x = x; P.z = z; done = moved = true; } }); }); });
    if (moved) { this.nudged = (this.nudged || 0) + 1; if (this.t - (this._warn3 || -9) > 7) { this._warn3 = this.t; this.say('luca-muestra.png', 'You step aside to let them pass.'); } }
  };
  Game.prototype.blocked = function (nx, nz) {
    if (!this.inWalk(nx, nz)) return true;
    var nxt = this.next(); if (nxt && nz < nxt.stop) return true;
    if (this.obst.some(function (o) { return Math.hypot(o[0] - nx, o[1] - nz) < o[2]; })) return true;
    return this.figs.some(function (f) { var q = f.root.position; return f.on && q.x < 30 && q.x > -20 && Math.hypot(q.x - nx, q.z - nz) < f.r + .3; });
  };

  /* ================================================================== the sentences */
  Game.prototype.open = function (id) {
    if (!id || this.cardOn || this.parade) return;
    var self = this, S = this.stations[id], s = S.cfg, st = this.state;
    var d = Math.hypot(this.pos.x - S.g.position.x, this.pos.z - S.g.position.z);
    var nxt = this.next(); if (!st.done[id] && nxt && nxt.id !== id) { this.say('luca-muestra.png', 'First things first: the story goes in order. Next is <b>' + esc(nxt.label) + '</b>.'); return; }
    if (id === 'deditio' && !st.done[id] && this.K.exit < 1) { this.say('luca-muestra.png', 'Wait: Caesar is going out through the gate to the ground before the camp. Follow him.'); return; }
    if (d > (s.reach || 11)) { this.say('luca-muestra.png', 'Walk closer to <b>' + esc(s.label) + '</b> first. Use <b>W</b> or the up arrow.'); return; }
    var done = !!st.done[id], c = this.choose; this.cur = id; if (s.zoom) { this.fovT = s.zoom; this.face(S); }
    var opts = shuffle([s.ans].concat(Object.keys(s.opts)));
    var gap = done ? '<span class="gap ok">' + esc(s.ans) + '</span>' : '<span class="gap">?</span>', F = s.forms;
    var rows = F.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
    c.innerHTML = '<div class="k">' + esc(s.label) + ' · <span lang="la">' + esc(s.word) + '</span> (' + esc(s.mean) + ')</div>'
      + '<div class="s" lang="la">' + esc(s.la).replace('___', gap) + '</div><div class="en">' + esc(s.en) + '</div>'
      + '<div class="opts">' + (done ? '' : opts.map(function (o) { return '<button lang="la">' + esc(o) + '</button>'; }).join('')) + '</div>'
      + '<div class="fb' + (done ? ' ok' : '') + '">' + (done ? '✓ ' + esc(s.why) : esc(s.ask)) + '</div>'
      + '<div class="row"><button class="fm">📖 ' + esc(F.btn) + '</button><button class="cl">Close</button></div>'
      + '<div class="ca-forms' + (F.cols.length > 5 ? ' wide' : '') + '"><h4 lang="la">' + esc(F.head) + '</h4><table><tr>' + F.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + rows + '</table>' + (F.note ? '<p class="nt">' + esc(F.note) + '</p>' : '') + '</div>';
    c.classList.add('on');
    c.querySelector('.fm').onclick = function () { c.querySelector('.ca-forms').classList.toggle('on'); };
    c.querySelector('.cl').onclick = function () { self.closeChoose(); };
    [].forEach.call(c.querySelectorAll('.opts button'), function (b) {
      b.onclick = function () {
        if (b.classList.contains('no') || st.done[id]) return;
        var v = b.textContent, fb = c.querySelector('.fb');
        if (v === s.ans) {
          b.classList.add('yes'); st.done[id] = true; if (!st.tried[id]) st.first[id] = true; self.save();
          self.sfx('ok', .5);
          c.querySelector('.gap').outerHTML = '<span class="gap ok">' + esc(s.ans) + '</span>';
          fb.className = 'fb ok'; fb.innerHTML = '✓ ' + esc(s.why) + '<br>' + esc(s.react);
          [].forEach.call(c.querySelectorAll('.opts button'), function (x) { if (x !== b) x.classList.add('no'); });
          self.refresh(); self.say('luca-bien.png', '<b>Well done!</b> ' + esc(s.react) + (GO[id] ? ' ' + GO[id] : ''));
          var all = self.count() === self.cfg.stations.length;
          // the scene always answers, even if the card is closed at once; the timers run on the game's own clock, so Start over cancels them
          self.tween(1.7, function () {}, function () { if (self.cur === id) self.closeChoose(); self.face(S); S.react(); if (all) self.tween(DUR.deditio + 2.5, function () {}, function () { self.finale(); }); });
        } else {
          b.classList.add('no'); st.tried[id] = true; self.save(); no();
          fb.className = 'fb'; fb.textContent = s.opts[v] + ' Try again.';
          self.say('luca-piensa.png', s.tip);
        }
      };
    });
  };
  Game.prototype.face = function (S) {
    var self = this, y0 = this.yaw, dx = S.g.position.x - this.pos.x, dz = S.g.position.z - this.pos.z, y1 = Math.atan2(-dx, -dz), p0 = this.pitch, d = Math.hypot(dx, dz);
    var p1 = clamp(Math.atan2(S.headY * .6 + S.g.position.y - this.pos.y, Math.max(d, 3)), -.4, .4);
    while (y1 - y0 > Math.PI) y1 -= 2 * Math.PI; while (y1 - y0 < -Math.PI) y1 += 2 * Math.PI;
    this.tween(.8, function (k) { var e = ease(k); self.yaw = y0 + (y1 - y0) * e; self.pitch = p0 + (p1 - p0) * e; });
  };
  Game.prototype.refresh = function () {
    var n = this.count(), N = this.cfg.stations.length, nx = this.next();
    this.progEl.textContent = '🛡 ' + n + ' / ' + N;
    this.objEl.innerHTML = nx ? 'You are with Caesar\'s army before <b lang="la">Alesia</b>, 52 BCE. ' + (n ? 'Next: <b>' + esc(nx.label) + '</b>.' : 'Walk forward. Start with <b>' + esc(nx.label) + '</b>.') : '<b>Alesia has fallen.</b> Every sentence is done.';
  };
  Game.prototype.intro = function () {
    var self = this, n = this.count();
    this.card('luca-hola.png', '<h3>Obsidiō Alesiae</h3><p>52 BCE. Vercingetorix and his army are shut inside Alesia, the town on the hill. Caesar will not storm it. He rings the hill with a wall, and then builds a second wall facing outward, against the army that is coming to save the town. Walk between the two walls and watch what happens, as Caesar tells it in <i>Dē Bellō Gallicō</i> 7.68 to 7.89.</p>'
      + '<p>Eight places each hold a Latin sentence with one word missing. Four ask for a verb of the 4th conjugation, four for a form of <i lang="la">is, ea, id</i>.</p>'
      + '<ol><li>Walk with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or the arrow keys. Drag the picture to look around.</li><li>Click a label. Pick the Latin that fits the gap.</li><li>Get it right and the story moves on. It goes in order.</li></ol>'
      + '<p>Stuck? Every sentence has a <b>📖</b> button that shows all the forms. Wrong picks are fine: you can try again.</p><p><b>Get all eight right on the first try to see the standards raised along the wall.</b></p>',
      n ? 'Keep going (' + n + ' of 8 done)' : 'Begin', function () {
      self.say('luca-hola.png', n ? 'Welcome back. The wall goes on toward the gate.' : 'Hello! I am Luca. That is Alesia: the walled town up on the hill, ahead and to your right. Caesar stands just ahead, looking at it. Walk forward and click his label.'); self.startAmb(); ctx();
    });
  };
  Game.prototype.finale = function () {
    var self = this, st = this.state, first = Object.keys(st.first).length;
    if (st.finished && this.parade) return; st.finished = true; this.save();
    try { this.root.dispatchEvent(new CustomEvent('mw-game', { bubbles: true, detail: { game: 'alesia', first: first, of: 8 } })); } catch (e) {}
    if (first === 8) { this.signa(false); return; }
    this.sfx('victory', .7);
    this.card('luca-lee.png', '<h3>Alesia capta</h3><p>The two walls held. The army that came to save the town was driven off, and the next day Vercingetorix gave himself up to Caesar. He was kept a prisoner for six years.</p><p>You finished all eight sentences, <b>' + first + ' of 8</b> on the first try.</p>'
      + '<p>Get all eight right on the first try and you will see the standards raised along the wall. Press <b>Start over</b> to try for 8 of 8.</p>',
      'Start over and try for 8 of 8', function () { self.bReset.onclick(); }, 'Stay before the camp');
  };

  /* ================================================================== 8 of 8: the standards are raised on the towers, one after another, and the eagle shines above the gate */
  Game.prototype.signa = function (preview) {
    var self = this; if (this.parade) return; this.parade = 'signa'; this.closeChoose(); this.say('', ''); this._prev = !!preview;
    if (preview) { this._keep = { K: JSON.parse(JSON.stringify(this.K)), c: this.caesarB, e: this.exitOn, pos: this.pos.clone(), yaw: this.yaw, pitch: this.pitch }; this.tweens = []; ['wall1', 'wall2', 'guards', 'lilia', 'mandubii', 'relief', 'repel', 'exit', 'deditio'].forEach(function (b) { self.K[b] = 1; }); this.caesarB = true; this.exitOn = true; }
    this.K.signa = .0001; this.startAmb(); this.music = this.sfx('triumph', .7);
    this.banner = h('div', 'ca-banner', '<span lang="la">Caesar vīcit</span><small>' + (preview ? 'Teacher preview' : '8 of 8 on the first try') + '</small>', this.st);
    this.skip = h('button', 'ca-skip', 'Skip ▶', this.st); this.skip.onclick = function () { self.endSigna(); };
    this.camFix = new THREE.Vector3(21, 2.0, -79.6); var cf = this.camFix, y0 = this.yaw, p0 = this.pitch;
    this.tell(NARR.signa[0], NARR.signa[1], 14);
    this.signaTw = { t: 0, dur: DUR.signa, fn: function (k) { self.K.signa = Math.max(.0001, k); var t = k * DUR.signa, tz = lerp(-84.4, -30, ease(seg(t, 3, 24))), tx = XPAL - .5, ty = lerp(3.4, 8.4, ease(seg(t, 3, 9))), dx = tx - cf.x, dz = tz - cf.z, y1 = Math.atan2(-dx, -dz), p1 = Math.atan2(ty - cf.y, Math.hypot(dx, dz)), q = ease(seg(k, 0, .06));
      self.yaw = mixAng(y0, y1, q); self.pitch = lerp(p0, p1, q); self.fovT = lerp(52, 30, ease(seg(t, 6, 26))); }, end: function () { self.endSigna(); } };
    this.tweens.push(this.signaTw);
  };
  Game.prototype.endSigna = function (silent) {
    var self = this; if (this.parade !== 'signa') return; this.parade = null; this.camFix = null; this.tweens = this.tweens.filter(function (t) { return t !== self.signaTw; }); this.K.signa = 1; this.fovT = 64; this.narr.classList.remove('on');
    if (this.banner) this.banner.remove(); if (this.skip) this.skip.remove(); if (this.music) { this.music.pause(); this.music = null; }
    this.yaw = -2.2; this.pitch = .12; this.pos.set(14, 1.65, -81.5);
    if (this._prev) { var k = this._keep, KK = this.K; Object.keys(k.K).forEach(function (b) { KK[b] = k.K[b]; }); this.K.signa = 0; this.caesarB = k.c; this.exitOn = k.e; this.pos.copy(k.pos); this.yaw = k.yaw; this.pitch = k.pitch; this._prev = false; this.pose(); }
    if (silent) return; this.confetti(90, ['#a3241a', '#d9a930', '#f6eedb']); this.sfx('victory', .7);
    this.card('luca-eureka.png', '<h3>Signa</h3><p><b>Eight of eight on the first try.</b> You read every verb by its tense and its ending, and every pronoun by the noun it stands for and the job it does.</p><p>The standards, the <i lang="la">signa</i>, stand on the towers, and the eagle of the legion above the gate. Caesar says that Vercingetorix was given up and the arms were thrown down. The great rising of Gaul was over.</p>', 'Stay before the camp', null, 'Start over', function () { self.bReset.onclick(); });
  };

  Game.prototype.frame = function () {
    var raw = this.clock.getDelta(), dt = Math.min(raw, .05), dtT = Math.min(raw, 2), K = this.keys, self = this; this.t += dt;   // staged scenes keep real time even at one picture a second: each is placed by its progress, so a long step does no harm
    if (!this.parade) {
      var turn = (K.a || K.arrowleft ? 1 : 0) - (K.d || K.arrowright ? 1 : 0), go = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0);
      if (this.choose.classList.contains('on') || this.cardOn) { turn = go = 0; }
      this.yaw += turn * 1.6 * dt;
      if (go) {
        var nx = this.pos.x - Math.sin(this.yaw) * go * 3.8 * dt, nz = this.pos.z - Math.cos(this.yaw) * go * 3.8 * dt, c1 = at(nz).cx, onWay = Math.abs(this.pos.x - at(this.pos.z).cx) <= at(this.pos.z).hw, slide = onWay ? this.pos.x + clamp(c1 - this.pos.x, -3 * dt, 3 * dt) : this.pos.x;
        if (!this.blocked(nx, nz)) { this.pos.x = nx; this.pos.z = nz; }
        else if (!this.blocked(nx, this.pos.z)) this.pos.x = nx; else if (!this.blocked(this.pos.x, nz)) this.pos.z = nz;
        else if (!this.blocked(slide, nz)) { this.pos.x = slide; this.pos.z = nz; }
        else if (!this.blocked(slide, this.pos.z) && Math.abs(slide - this.pos.x) > 1e-4) this.pos.x = slide;
        // Luca explains a closed way whichever of the moves above was tried
        if (go > 0 && Math.cos(this.yaw) > .3 && this.next() && nz < this.next().stop && this.t - (this._warn || -9) > 6) { this._warn = this.t; this.say('luca-muestra.png', 'The way is closed until you finish <b>' + esc(this.next().label) + '</b>. Click its label.'); }
        if (!this.gateFree && this.exitOn && nx > -1.6 && Math.abs(nz + 84.4) < 2 && this.t - (this._warn2 || -9) > 6) { this._warn2 = this.t; this.say('luca-muestra.png', 'Let Caesar and his guard go through the gate first, then follow close behind them.'); }
      }
      // Caesar goes from the place before the town to his tent while your back is turned; later he goes out through the gate when you come down from the wall
      if (!this.caesarB && this.state.done.opus && this.pos.z < 14 && Math.cos(this.yaw) > .5) this.caesarB = true;
      if (!this.exitOn && this.state.done.vallum && this.pos.z < -57) { this.exitOn = true; this.run('exit'); this.say('luca-muestra.png', 'The gate opens. Caesar goes out to the ground before the camp. Follow him through <b>the gate</b>.'); }
    }
    (this.tweens || []).slice().forEach(function (tw) { tw.t += dtT; var k = Math.min(1, tw.t / tw.dur); tw.fn(k); if (k >= 1) { tw.done = true; if (tw.end) tw.end(); } });
    this.tweens = (this.tweens || []).filter(function (tw) { return !tw.done; });
    var gy = at(this.pos.z).y; if (this.pos.x > XW0 + .2 && this.pos.z < -60) gy = 0; this.pos.y += (gy + 1.65 - this.pos.y) * Math.min(1, dt * 9);
    this.cam.position.copy(this.camFix || this.pos); this.cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    if (Math.abs(this.cam.fov - this.fovT) > .05) { this.cam.fov += (this.fovT - this.cam.fov) * Math.min(1, dt * 3.5); this.cam.updateProjectionMatrix(); }
    this.pose(); if (!this.parade && !this.camFix) this.aside();
    this.anims.forEach(function (f) { f(self.t); });
    // a figure that glides sways a little as it moves; far figures are not drawn
    var cp = this.cam.position; this.figs.forEach(function (f) { var fp = f.root.position, mv = f.px == null ? 0 : Math.hypot(fp.x - f.px, fp.z - f.pz), m = f.m; f.px = fp.x; f.pz = fp.z; if (f.rig) { } else if (mv > 1e-4 && mv < 1) { f.gait += mv * 3.3; m.position.y = Math.abs(Math.sin(f.gait)) * .016; m.rotation.z = Math.sin(f.gait) * .022; m.rotation.x = .03; } else { m.position.y = 0; m.rotation.z *= .8; m.rotation.x *= .8; }
      if (f.on) f.root.visible = f.far || Math.hypot(f.root.position.x - cp.x, f.root.position.z - cp.z) < 135; });
    if (this.loops) { this.loops[0].volume = muted ? 0 : .4; this.loops[1].volume = muted ? 0 : .26 * clamp(1 - (this.pos.x - 2) / 8, .35, 1); }
    this.dome.position.copy(cp);
    if (!this._murus && this.paintMurus()) this._murus = true;
    var hv = this.parade ? null : this.pick(this.mouse); this.cv.classList.toggle('hot', !!hv);
    var w = this.st.clientWidth, hh = this.st.clientHeight, st = this.state, nxt = this.next();
    Object.keys(this.stations).forEach(function (k) {
      var S = self.stations[k], L = S.label, gp = S.g.position, v = new THREE.Vector3(gp.x, gp.y + S.headY + .3, gp.z).project(self.cam);
      var d = Math.hypot(cp.x - gp.x, cp.z - gp.z), isNext = !!(nxt && nxt.id === k), reach = (S.cfg.reach || 11);
      if (self.parade || v.z > 1 || Math.abs(v.x) > 1.2 || (d > reach + 8 && !isNext) || d > Math.max(40, reach + 12)) { L.style.display = 'none'; return; }
      L.style.display = ''; L.style.left = ((v.x + 1) / 2 * w) + 'px'; L.style.top = ((1 - v.y) / 2 * hh) + 'px';
      var html = (st.done[k] ? '✓ ' : '') + '<span lang="la">' + esc(S.cfg.word) + '</span><i>' + esc(S.cfg.label) + '</i>';
      if (L._h !== html) { L.innerHTML = html; L._h = html; }
      L.classList.toggle('ok', !!st.done[k]); L.classList.toggle('hover', hv === k); L.classList.toggle('next', isNext);
    });
    this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt;
    if (this.fpsT > 4) { var fps = this.fpsN / this.fpsT; this.fps = fps; this.fpsN = this.fpsT = 0; if (fps < 35 && !this.lowQ) { this.lowQ = true; this.r.setPixelRatio(1); this.resize(); } }
    this.r.render(this.S, this.cam);
  };

  /* three.js + the glTF loader, once per page; then the figures and the eagle */
  var waiting = null;
  function script(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function load(cb) {
    if (THREE && THREE.GLTFLoader) { cb(true); return; }
    if (waiting) { waiting.push(cb); return; } waiting = [cb];
    (window.THREE ? Promise.resolve() : script(DIR + 'three.min.js')).then(function () { THREE = window.THREE; return THREE.GLTFLoader ? null : script(DIR + 'gltf-loader.js'); })
      .then(function () { var w = waiting; waiting = null; w.forEach(function (f) { try { f(!!(THREE && THREE.GLTFLoader)); } catch (e) { if (window.console) console.error('alesia', e); } }); })
      .catch(function () { var w = waiting || []; waiting = null; w.forEach(function (f) { f(false); }); });
  }
  var KEYS = ['caesar', 'centurio', 'legionarius', 'aquilifer', 'bellator', 'bellator2', 'femina', 'femina2', 'vercingetorix', 'nobilis', 'senex', 'senex_stans', 'aquila'];
  function preload(tick, cb) {
    var left = KEYS.length, bad = false, L = new THREE.GLTFLoader();
    function fin() { tick(KEYS.length - left + 1, KEYS.length); if (--left) return; cb(!bad); }
    // a file that fails to arrive is asked for again, twice, before the game gives up
    function get(k, tries) { L.load(DIR + 'alesia/' + k + (RIGGED[k] ? '_rig' : '') + '.glb', function (g) { ASSET[k] = g.scene;
      // the eagle's vertex colors were baked dark for a shinier material: lift them, as castra.js does
      if (k === 'aquila') g.scene.traverse(function (o) { var c = o.isMesh && o.geometry.attributes.color; if (c) { for (var i = 0; i < c.array.length; i++) if (c.itemSize === 3 || i % c.itemSize < 3) { var d = c.normalized ? (c.array instanceof Uint16Array ? 65535 : 255) : 1, v = c.array[i] / d; c.array[i] = (.42 + .58 * v) * d; } c.needsUpdate = true; } });
      fin(); }, undefined, function () { if (tries > 0) setTimeout(function () { get(k, tries - 1); }, 900); else { bad = true; fin(); } }); }
    KEYS.forEach(function (k) { if (ASSET[k]) fin(); else get(k, 2); });
  }
  function init() {
    [].forEach.call(document.querySelectorAll('.alesia'), function (el) {
      if (el._ca) return;
      var base = el.getAttribute('data-base') || ''; if (base && !/\/$/.test(base)) base += '/';
      el._ca = new Game(el, el.getAttribute('data-cfg') || 'games/alesia-m04.json', base);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
