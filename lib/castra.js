/* Castra Caesaris: a 3D walk-through of a Roman marching camp (Latin 1 S2, Module 1, Lesson 1.06).
   v2 2026-12-21 (David's review): a full gold aquila with its S P Q R plaque that rises into the sky, real-sized tents,
   a grand praetorium, legionaries living in the camp (Rocketbox people dressed as Roman soldiers), a proper bow rack,
   a brass fanfare on every right answer, a victory fanfare at the end, and for 8 of 8 on the first try a triumphal
   procession through the camp led by the eagle.
   Markup: <div class="castra" data-cfg="games/castra-m01.json"></div>  + <script src="../lib/castra.js"></script>
   No spoken Latin (David 2026-12-21). Sound: ElevenLabs (ambience, cornū, fanfares, march, triumph music).
   Textures: Poly Haven (CC0). People: Microsoft Rocketbox (MIT), walk/wave clips from lucas.glb. Fires 'mw-game' at the end. */
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var DIR = SRC ? SRC.replace(/[^\/]*$/, '') : '../lib/';
  var THREE;

  var CSS = [
    '.ca{font-family:"Segoe UI",Lato,Arial,sans-serif;color:#3b2a1a;border:2px solid #8a6a43;border-radius:6px;background:#f6eedb;margin:18px 0;overflow:hidden;user-select:none}',
    '.ca-head{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(#fbf5e4,#efe2c2);border-bottom:2px solid #8a6a43;flex-wrap:wrap}',
    '.ca-title{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:26px;color:#7a2e1c;line-height:1.05;font-weight:bold}',
    '.ca-title small{display:block;font-family:"Segoe UI",Arial,sans-serif;font-weight:600;font-size:13px;color:#6b5d4a;letter-spacing:.04em}',
    '.ca-btns{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}',
    '.ca-hb{font:600 14px "Segoe UI",Arial,sans-serif;border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:6px;padding:4px 10px;cursor:pointer}.ca-hb:hover{background:#fdeec8}',
    '.ca-stage{position:relative;background:#46506a;overflow:hidden;outline:none;height:580px}',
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
    '.ca-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;text-align:center;padding:20px;background:#46506a}',
    '.ca-ldp{position:absolute;z-index:4;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(43,29,18,.8);color:#f3cf7a;font:600 14px "Segoe UI";padding:4px 12px;border-radius:12px}'
  ].join('\n');

  function addCSS() { if (document.getElementById('ca-css')) return; var s = document.createElement('style'); s.id = 'ca-css'; s.textContent = CSS; document.head.appendChild(s); }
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
  function spqrTex() {
    return canvasTex(1024, 400, function (g, w, hh) {
      var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#b3261b'); gr.addColorStop(1, '#7c140d'); g.fillStyle = gr; g.fillRect(0, 0, w, hh);
      g.strokeStyle = '#f2c94c'; g.lineWidth = 22; g.strokeRect(18, 18, w - 36, hh - 36); g.lineWidth = 6; g.strokeRect(48, 48, w - 96, hh - 96);
      g.fillStyle = '#f7d36b'; g.font = 'bold 230px "Times New Roman",Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = 'rgba(60,20,0,.7)'; g.shadowBlur = 10; g.shadowOffsetY = 6; g.fillText('S·P·Q·R', w / 2, hh / 2 + 12);
    });
  }
  function shieldTex() {   // the oval scutum of the late Republic: painted leather over plywood, a wooden spine, edged in bronze
    return canvasTex(512, 1024, function (g, w, hh) {
      g.clearRect(0, 0, w, hh); g.save(); g.beginPath(); g.ellipse(w / 2, hh / 2, w / 2 - 4, hh / 2 - 4, 0, 0, Math.PI * 2); g.clip();
      g.fillStyle = '#9c1c14'; g.fillRect(0, 0, w, hh);
      for (var i = 0; i < 5000; i++) { g.fillStyle = 'rgba(0,0,0,' + Math.random() * .07 + ')'; g.fillRect(Math.random() * w, Math.random() * hh, 3, 3); }
      g.restore();
      g.strokeStyle = '#c8904a'; g.lineWidth = 16; g.beginPath(); g.ellipse(w / 2, hh / 2, w / 2 - 12, hh / 2 - 12, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#7a1510'; g.fillRect(w / 2 - 14, 40, 28, hh - 80);
    });
  }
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

  /* ================================================================== the aquila: a feathered gold eagle on Jupiter's thunderbolt, the S P Q R plaque, the pole */
  function featherBump() {   // overlapping scallops, used as a bump map so the gold body reads as feathers
    return canvasTex(256, 256, function (g, w) {
      g.fillStyle = '#808080'; g.fillRect(0, 0, w, w);
      for (var r = -1; r < 9; r++) for (var c = -1; c < 9; c++) {
        var x = c * 32 + (r % 2) * 16, y = r * 30, gr = g.createRadialGradient(x + 16, y + 4, 2, x + 16, y + 4, 22);
        gr.addColorStop(0, '#d0d0d0'); gr.addColorStop(.75, '#909090'); gr.addColorStop(1, '#303030');
        g.fillStyle = gr; g.beginPath(); g.ellipse(x + 16, y + 6, 17, 22, 0, 0, Math.PI); g.fill();
      }
    });
  }
  /* v3 2026-12-22: David chose design B (laurel wreath). The eagle is now a sculpted model, lib/castra/aquila.glb
     (built by fourday/latin/games/aquila/build_aquila.py in Blender): eagle, thunderbolt, laurel wreath, turned socket and carrying hook.
     Here we only add the wooden shaft and the iron foot. If the model cannot load, the older hand-built eagle below is used. */
  var AQ = null, AQ_S = 1.5, AQ_BOLT = -.53;   // model scale; height of the thunderbolt relative to the standard's origin
  function makeAquila(gold, wood, red) {
    if (!AQ) return makeAquilaOld(gold, wood, red);
    var A = new THREE.Group(), eagle = new THREE.Group(); A.add(eagle);
    var m = AQ.clone(true); m.scale.setScalar(AQ_S); m.position.y = AQ_BOLT; eagle.add(m);
    m.traverse(function (o) { if (!o.isMesh) return; o.castShadow = true;
      var src = o.material, dark = /eye/.test(src.name), mat = new THREE.MeshStandardMaterial({ color: dark ? 0x2a1206 : (/laurel/.test(src.name) ? 0xf2b648 : 0xffc64d), metalness: dark ? .6 : 1, roughness: dark ? .25 : (/feath/.test(src.name) ? .3 : .22), envMapIntensity: gold.envMapIntensity, vertexColors: !!o.geometry.attributes.color });
      if (src.normalMap) { mat.normalMap = src.normalMap; mat.normalScale.set(.7, .7); }
      o.material = mat; });
    var top = -(AQ_BOLT - .7 * AQ_S) - .02, len = 3.7 - top;   // the shaft starts inside the socket
    var pole = new THREE.Mesh(new THREE.CylinderGeometry(.052, .056, len, 14), wood); pole.position.y = -top - len / 2; pole.castShadow = true; A.add(pole);
    var foot = new THREE.Mesh(new THREE.ConeGeometry(.058, .24, 10), new THREE.MeshStandardMaterial({ color: 0x8a8d92, metalness: .9, roughness: .4 })); foot.rotation.x = Math.PI; foot.position.y = -3.8; A.add(foot);
    A.userData.eagle = eagle; A.userData.pole = pole; A.userData.poleTop = top; A.userData.poleLen = len;
    return A;   // origin as before: the spike foot is 3.88 m below it
  }
  function makeAquilaOld(gold, wood, red) {
    var A = new THREE.Group(), eagle = new THREE.Group(); A.add(eagle);
    var bump = featherBump(); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(3, 3);
    var goldF = gold.clone(); goldF.bumpMap = bump; goldF.bumpScale = .55; goldF.roughness = .24; bump.repeat.set(5, 5);
    function M(geo, mat, x, y, z, parent) { var m = new THREE.Mesh(geo, mat || gold); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; (parent || eagle).add(m); return m; }
    var featherGeo = {};
    function feather(len, wid) {   // a long leaf with a raised quill; points along +y from its base
      var k = len.toFixed(2) + ':' + wid.toFixed(3); if (featherGeo[k]) return featherGeo[k];
      var s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(wid, len * .15, wid * 1.05, len * .7, wid * .25, len); s.lineTo(0, len * 1.02); s.lineTo(-wid * .25, len); s.bezierCurveTo(-wid * 1.05, len * .7, -wid, len * .15, 0, 0);
      return (featherGeo[k] = new THREE.ExtrudeGeometry(s, { depth: .004, bevelEnabled: true, bevelThickness: .006, bevelSize: .005, bevelSegments: 2, curveSegments: 8 }));
    }
    // wings raised almost straight up and close together, as on Antony's legionary denarii (32-31 BCE) and the Musius stele
    [-1, 1].forEach(function (sx) {
      var wg = new THREE.Group(); wg.position.set(sx * .07, .1, -.03); wg.rotation.y = sx * -.42; wg.rotation.z = sx * -.1; eagle.add(wg);
      var arm = function (t) { return new THREE.Vector3(sx * (.03 + .13 * t + .04 * t * t), .02 + .6 * t, 0); };   // shoulder (t=0) up to the wrist (t=1)
      // flight feathers: long and upright at the top, shorter and fanning outward lower down the trailing edge
      for (var i = 0; i < 14; i++) {
        var t = 1 - i / 13, b = arm(t), ang = (96 - i * 5.8) * Math.PI / 180, len = .46 - Math.abs(i - 1.5) * .012 - (i > 8 ? (i - 8) * .02 : 0);
        var f = M(feather(len, .042), gold, b.x, b.y, -.014 - i * .0014, wg); f.rotation.z = sx * -(Math.PI / 2 - ang);
      }
      for (i = 0; i < 11; i++) { var t2 = .97 - i / 11, b2 = arm(t2), ang2 = (88 - i * 5.6) * Math.PI / 180;
        var f2 = M(feather(.19, .038), gold, b2.x + sx * .015, b2.y - .03, .006, wg); f2.rotation.z = sx * -(Math.PI / 2 - ang2); }
      for (i = 0; i < 10; i++) { var t3 = .95 - i / 10.5, b3 = arm(t3), ang3 = (80 - i * 5) * Math.PI / 180;
        var f3 = M(feather(.095, .033), gold, b3.x, b3.y - .02, .02, wg); f3.rotation.z = sx * -(Math.PI / 2 - ang3); }
      var pts = []; for (var q = 0; q <= 8; q++) pts.push(arm(q / 8).add(new THREE.Vector3(-sx * .012, .01, .022)));
      M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .02, 8), goldF, 0, 0, 0, wg);
      M(new THREE.SphereGeometry(.048, 12, 10), goldF, sx * .025, .03, .01, wg).scale.set(1, 1.3, .8);
    });
    // body: a deep, proud breast covered in scale-feathers
    var body = M(new THREE.LatheGeometry([new THREE.Vector2(0, -.24), new THREE.Vector2(.06, -.21), new THREE.Vector2(.105, -.12), new THREE.Vector2(.125, .0), new THREE.Vector2(.115, .1), new THREE.Vector2(.085, .18), new THREE.Vector2(.05, .24), new THREE.Vector2(0, .26)], 28), goldF, 0, .02, .03);
    body.scale.set(1.15, .86, 1.05); body.rotation.x = .28; body.position.set(0, 0, .05);
    // feathered thighs ("trousers") and talons on the thunderbolt
    [-1, 1].forEach(function (sx) {
      var th = M(new THREE.CylinderGeometry(.04, .022, .15, 12), goldF, sx * .07, -.25, .08); th.rotation.z = sx * .12;   // feathered 'trousers'
      var leg = M(new THREE.CylinderGeometry(.014, .017, .08, 8), gold, sx * .06, -.3, .07);
      for (var c = -1; c <= 1; c++) { var cl = M(new THREE.ConeGeometry(.009, .07, 6), gold, sx * .06 + c * .018, -.345, .1); cl.rotation.x = 1.9; }
      var back = M(new THREE.ConeGeometry(.009, .06, 6), gold, sx * .06, -.345, .035); back.rotation.x = -1.9;
    });
    // tail: a fan of broad feathers below and behind
    for (var tf = -3; tf <= 3; tf++) { var tl = M(feather(.22, .04), gold, tf * .012, -.12, -.06 - Math.abs(tf) * .002); tl.rotation.z = Math.PI + tf * .16; tl.rotation.x = .35; }
    // neck ruff and head in profile, with a heavy hooked beak and a brow over the eye
    var nk = M(new THREE.CylinderGeometry(.05, .075, .1, 16), goldF, 0, .23, .1); nk.rotation.x = .7;
    var hd = new THREE.Group(); hd.position.set(0, .29, .15); hd.rotation.y = 1.25; hd.rotation.z = -.3; eagle.add(hd);
    var skull = M(new THREE.SphereGeometry(.06, 24, 16), gold, 0, 0, 0, hd); skull.scale.set(.78, .74, 1.4);
    var nape = M(new THREE.SphereGeometry(.055, 16, 12), goldF, 0, -.015, -.045, hd); nape.scale.set(.85, .9, 1.1);
    var bs = new THREE.Shape(); bs.moveTo(0, .022); bs.quadraticCurveTo(.07, .03, .085, -.02); bs.quadraticCurveTo(.088, -.045, .07, -.05); bs.quadraticCurveTo(.07, -.025, .05, -.018); bs.lineTo(0, -.022); bs.lineTo(0, .022);
    var beak = M(new THREE.ExtrudeGeometry(bs, { depth: .03, bevelEnabled: true, bevelThickness: .008, bevelSize: .006, bevelSegments: 3, curveSegments: 10 }), gold, 0, -.01, .05, hd);
    beak.rotation.y = -Math.PI / 2; beak.position.set(-.017, -.006, .062); beak.scale.setScalar(1.35);
    [-1, 1].forEach(function (sx) { var br = M(new THREE.BoxGeometry(.016, .014, .06), gold, sx * .036, .022, .045, hd); br.rotation.z = sx * -.35; });
    [-1, 1].forEach(function (sx) { M(new THREE.SphereGeometry(.009, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3a1a05, metalness: .6, roughness: .2 }), sx * .04, .008, .045, hd); });
    // the eagle stands on Jupiter's thunderbolt (fulmen): a ribbed spindle, with zigzag bolts ending in arrowheads
    var fb = new THREE.Group(); fb.position.set(0, -.39, .06); eagle.add(fb);
    var sp = []; for (var k = 0; k <= 16; k++) { var x = -.36 + .72 * k / 16, rr = .055 * Math.pow(Math.cos(x / .36 * Math.PI / 2), .7) * (k % 2 ? 1 : .82) + .004; sp.push(new THREE.Vector2(rr, x)); }
    var spindle = M(new THREE.LatheGeometry(sp, 18), goldF, 0, 0, 0, fb); spindle.rotation.z = Math.PI / 2;
    M(new THREE.BoxGeometry(.2, .05, .12), gold, 0, .05, 0, fb);   // the eagle's footing
    [[-1, .09], [-1, -.02], [1, .09], [1, -.02]].forEach(function (d, i) {
      var sx = d[0], y0 = -.06 - (i % 2) * .07, pts = [new THREE.Vector3(0, y0, 0), new THREE.Vector3(sx * .12, y0, 0), new THREE.Vector3(sx * .12, y0 + .05, 0), new THREE.Vector3(sx * .3 + d[1], y0 + .05, 0)];
      for (var j = 0; j < 3; j++) { var a = pts[j], b = pts[j + 1], seg = M(new THREE.CylinderGeometry(.007, .007, a.distanceTo(b), 6), gold, (a.x + b.x) / 2, (a.y + b.y) / 2, 0, fb); seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); }
      var tip = M(new THREE.ConeGeometry(.022, .06, 4), gold, pts[3].x + sx * .025, pts[3].y, 0, fb); tip.rotation.z = -sx * Math.PI / 2;
    });
    // pole: a turned gold socket under the thunderbolt, then the wooden shaft with a curved carrying hook and an iron spike foot
    var sock = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(.02, 0), new THREE.Vector2(.05, -.03), new THREE.Vector2(.035, -.08), new THREE.Vector2(.05, -.12), new THREE.Vector2(.032, -.3), new THREE.Vector2(.04, -.34)], 18), gold);
    sock.position.y = -.62; sock.castShadow = true; A.add(sock);
    var pole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, 3.2, 12), wood); pole.position.y = -2.1; pole.castShadow = true; A.add(pole);
    var hk = new THREE.Mesh(new THREE.TorusGeometry(.07, .012, 8, 16, Math.PI * 1.1), gold); hk.position.set(.07, -1.55, 0); hk.rotation.z = -Math.PI * .05; A.add(hk);
    var hkb = new THREE.Mesh(new THREE.CylinderGeometry(.034, .034, .06, 12), gold); hkb.position.y = -1.48; A.add(hkb);
    var foot = new THREE.Mesh(new THREE.ConeGeometry(.04, .22, 10), M_iron()); foot.rotation.x = Math.PI; foot.position.y = -3.8; A.add(foot);
    function M_iron() { return new THREE.MeshStandardMaterial({ color: 0x8a8d92, metalness: .9, roughness: .4 }); }
    eagle.scale.setScalar(1.35);
    A.userData.eagle = eagle; A.userData.pole = pole; A.userData.poleTop = .5; A.userData.poleLen = 3.2;
    return A;   // origin = the eagle's body; the spike foot is 3.88 m below it
  }

  /* ================================================================== Game */
  function Game(root, cfgPath, base) {
    var self = this;
    this.root = root; this.base = base; this.key = 'castra:' + cfgPath; this.keys = {};
    addCSS(); root.classList.add('ca');
    var head = h('div', 'ca-head', null, root);
    this.titleEl = h('div', 'ca-title', 'Castra Caesaris<small>Loading…</small>', head);
    var btns = h('div', 'ca-btns', null, head);
    this.bSound = h('button', 'ca-hb', muted ? '🔇 Sound off' : '🔊 Sound on', btns);
    this.bFull = h('button', 'ca-hb', '⛶ Full screen', btns);
    this.bReset = h('button', 'ca-hb', '↺ Start over', btns);
    if (/triumph/.test(location.hash)) { this.bPrev = h('button', 'ca-hb', '▶ Teacher preview: the triumph', btns); this.bPrev.onclick = function () { if (self.people) self.triumph(true); }; }
    this.st = h('div', 'ca-stage', null, root); this.st.tabIndex = 0;
    this.loadEl = h('div', 'ca-load', "Loading Caesar's camp…", this.st);
    this.bSound.onclick = function () { muted = !muted; try { localStorage.setItem('dg-muted', muted ? '1' : '0'); } catch (e) {} self.bSound.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      [self.amb, self.music, self.marchA].forEach(function (a) { if (a) a.muted = muted; }); if (!muted) self.startAmb(); };
    this.bFull.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); };
    this.bReset.onclick = function () { if (self.parade) return; try { localStorage.removeItem(self.key); } catch (e) {} self.state = self.fresh(); self.resetScene(); self.refresh(); self.intro(); };
    fetch(base + cfgPath).then(function (r) { if (!r.ok) throw new Error('cfg ' + r.status); return r.json(); }).then(function (cfg) {
      self.cfg = cfg; self.titleEl.innerHTML = esc(cfg.title) + '<small>' + esc(cfg.where) + '</small>';
      load(function (ok) { if (!ok) { self.loadEl.textContent = 'The 3D camp could not load in this browser.'; return; } if (root.getAttribute('data-view') === 'aquila') self.viewAquila(); else self.build(); });
    }).catch(function (e) { self.loadEl.textContent = 'The game could not load (' + e.message + ').'; });
  }
  // a turntable of the aquila alone, for comparing it with the ancient evidence (data-view="aquila")
  Game.prototype.viewAquila = function () {
    var self = this, st = this.st, r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
    st.insertBefore(r.domElement, st.firstChild); this.loadEl.remove(); [].forEach.call(this.root.querySelectorAll('.ca-hb'), function (b) { b.style.display = 'none'; });
    var S = new THREE.Scene(), env = new THREE.Scene(), sky = new THREE.Mesh(new THREE.SphereGeometry(50, 16, 8), new THREE.MeshBasicMaterial({ color: 0xbfc8d6, side: THREE.BackSide })); env.add(sky);
    var sun = new THREE.Mesh(new THREE.SphereGeometry(6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); sun.position.set(-20, 25, 20); env.add(sun);
    var gnd = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: 0x5a5040 })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -5; env.add(gnd);
    var pm = new THREE.PMREMGenerator(r); S.environment = pm.fromScene(env, .02).texture; S.background = new THREE.Color(0xe9e2d2);
    S.add(new THREE.HemisphereLight(0xffffff, 0x665544, .8)); var dl = new THREE.DirectionalLight(0xfff0d8, 2.2); dl.position.set(-3, 4, 5); S.add(dl);
    var gold = new THREE.MeshStandardMaterial({ color: 0xffc94a, metalness: 1, roughness: .2, envMapIntensity: 1.6 });
    var A = makeAquila(gold, new THREE.MeshStandardMaterial({ color: 0x4a2f18, roughness: .7 }), new THREE.MeshStandardMaterial({ color: 0xa8231a })); S.add(A);
    var cam = new THREE.PerspectiveCamera(32, 1, .05, 100); cam.position.set(0, -.2, 5.6); cam.lookAt(0, -.2, 0);
    var drag = null, spin = 0; st.addEventListener('pointerdown', function (e) { drag = e.clientX; }); window.addEventListener('pointerup', function () { drag = null; });
    st.addEventListener('pointermove', function (e) { if (drag != null) { A.rotation.y += (e.clientX - drag) * .01; drag = e.clientX; } });
    function size() { var w = st.clientWidth, hh = st.clientHeight; r.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); } size(); window.addEventListener('resize', size);
    (function loop() { requestAnimationFrame(loop); if (drag == null) A.rotation.y += .004; r.render(S, cam); })();
  };
  Game.prototype.fresh = function () { return { done: {}, first: {}, tried: {}, finished: false }; };
  Game.prototype.T = function (k, d) { var t = this.cfg && this.cfg.text; return t && t[k] != null ? t[k] : d; };   // per-course wording (2026-12-31)
  Game.prototype.save = function () { try { localStorage.setItem(this.key, JSON.stringify(this.state)); } catch (e) {} };

  Game.prototype.tex = function (f, rep, srgb) {
    var t = this.TL.load(DIR + 'castra/tex/' + f); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (rep) t.repeat.set(rep[0], rep[1]); if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso; return t;
  };
  Game.prototype.mesh = function (geo, mat, x, y, z, parent) {
    var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; (parent || this.S).add(m); return m;
  };

  /* ================================================================== the camp */
  var W = 22;   // the palisade runs from -W to +W; the gate is in the south wall (z = +W)
  Game.prototype.build = function () {
    var self = this, st = this.st;
    try { this.state = JSON.parse(localStorage.getItem(this.key)) || this.fresh(); } catch (e) { this.state = this.fresh(); }
    var r = this.r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.aniso = Math.min(8, r.capabilities.getMaxAnisotropy ? r.capabilities.getMaxAnisotropy() : 4);
    st.insertBefore(r.domElement, st.firstChild); this.cv = r.domElement;
    var S = this.S = new THREE.Scene();
    // evening sky dome, also used (blurred) as the reflection map, so the gold shines
    var skyGeo = new THREE.SphereGeometry(400, 32, 16), cols = [], pos = skyGeo.attributes.position, top = new THREE.Color(0x3d5c8f), mid = new THREE.Color(0xe2a46a), low = new THREE.Color(0xf6d6a0);
    for (var i = 0; i < pos.count; i++) { var y = pos.getY(i) / 400, c = y > .1 ? mid.clone().lerp(top, Math.min(1, (y - .1) / .5)) : low.clone().lerp(mid, Math.max(0, (y + .05) / .15)); cols.push(c.r, c.g, c.b); }
    skyGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    var sky = new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })); S.add(sky);
    var envScene = new THREE.Scene(); envScene.add(sky.clone());
    var sunBall = new THREE.Mesh(new THREE.SphereGeometry(30, 16, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c0 })); sunBall.position.set(-220, 120, -110); envScene.add(sunBall);
    var gnd = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial({ color: 0x4d4a30 })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -2; envScene.add(gnd);
    var pm = new THREE.PMREMGenerator(r); S.environment = pm.fromScene(envScene, .02).texture; pm.dispose();
    S.fog = new THREE.Fog(0xdcae80, 60, 210);
    this.cam = new THREE.PerspectiveCamera(62, 1, .05, 800);
    S.add(new THREE.HemisphereLight(0xffe2c0, 0x5a5040, .75));
    var sun = this.sun = new THREE.DirectionalLight(0xffc08a, 2.6); sun.position.set(-24, 15, 18); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
    var sc = sun.shadow.camera; sc.left = sc.bottom = -30; sc.right = sc.top = 30; sc.far = 100; S.add(sun);
    this.TL = new THREE.TextureLoader();
    var grassT = this.tex('grass_diff_1k.jpg', [50, 50]), grassN = this.tex('grass_nor_gl_1k.jpg', [50, 50], false);
    var ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ map: grassT, normalMap: grassN, roughness: 1, envMapIntensity: .3 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
    var M = this.mats = {
      dirtV: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', [2, 16]), roughness: 1, envMapIntensity: .3 }),
      dirtH: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', [16, 2]), roughness: 1, envMapIntensity: .3 }),
      earth: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', [10, 1]), roughness: 1, envMapIntensity: .3 }),
      earth1: new THREE.MeshStandardMaterial({ map: this.tex('raked_dirt_diff_1k.jpg', [1, 1]), roughness: 1, envMapIntensity: .3 }),
      bark: new THREE.MeshStandardMaterial({ map: this.tex('bark_brown_02_diff_1k.jpg', [1, 2]), roughness: .95, envMapIntensity: .3 }),
      plank: new THREE.MeshStandardMaterial({ map: this.tex('weathered_planks_diff_1k.jpg', [1, 2]), roughness: .9, envMapIntensity: .3 }),
      wood: new THREE.MeshStandardMaterial({ map: this.tex('weathered_planks_diff_1k.jpg', [1, 1]), roughness: .9, envMapIntensity: .3 }),
      darkwood: new THREE.MeshStandardMaterial({ color: 0x4a2f18, roughness: .7 }),
      leather: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', [1.5, 1.5]), color: 0xd8b688, roughness: .85, envMapIntensity: .4 }),
      leatherDk: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', [1, 1]), color: 0x8a6440, roughness: .85, envMapIntensity: .4 }),
      crimson: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', [2, 1]), color: 0xc23a2a, roughness: .8, envMapIntensity: .4 }),
      cream: new THREE.MeshStandardMaterial({ map: this.tex('fabric_leather_02_diff_1k.jpg', [2, 1]), color: 0xf3e6c8, roughness: .85, envMapIntensity: .4 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xffc94a, metalness: 1, roughness: .2, envMapIntensity: 1.6 }),
      bronze: new THREE.MeshStandardMaterial({ color: 0xc8904a, metalness: 1, roughness: .32, envMapIntensity: 1.2 }),
      iron: new THREE.MeshStandardMaterial({ color: 0xd6d8dc, metalness: .95, roughness: .28, envMapIntensity: 1.5 }),
      red: new THREE.MeshStandardMaterial({ color: 0xa8231a, roughness: .75 }),
      rope: new THREE.LineBasicMaterial({ color: 0x6b5534 }),
      stone: new THREE.MeshStandardMaterial({ color: 0x9a948a, roughness: .95 })
    };
    this.obst = []; this.boxes = [];
    // roads: via praetoria (north-south, from the gate to the general's tent) and via principalis (east-west)
    var road = new THREE.Mesh(new THREE.PlaneGeometry(5, 44), M.dirtV); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, 3); road.receiveShadow = true; S.add(road);
    var road2 = new THREE.Mesh(new THREE.PlaneGeometry(42, 5), M.dirtH); road2.rotation.x = -Math.PI / 2; road2.position.set(0, .025, -5); road2.receiveShadow = true; S.add(road2);
    var road3 = new THREE.Mesh(new THREE.PlaneGeometry(5, 26), M.dirtV); road3.rotation.x = -Math.PI / 2; road3.position.set(0, .022, 34); road3.receiveShadow = true; S.add(road3);
    // distant hills of Gaul
    var hillMat = new THREE.MeshStandardMaterial({ color: 0x66704a, roughness: 1, flatShading: true });
    [[-80, -110, 50, 18], [15, -140, 70, 26], [100, -100, 45, 15], [-140, 10, 55, 18], [140, 40, 60, 20], [-50, 140, 50, 15], [80, 130, 55, 17]].forEach(function (hh) {
      var m = new THREE.Mesh(new THREE.ConeGeometry(hh[2], hh[3], 9, 1), hillMat); m.position.set(hh[0], hh[3] / 2 - 1, hh[1]); m.scale.z = .6; S.add(m);
    });
    this.stations = {}; this.hitMeshes = []; this.anims = []; this.fires = [];
    this.walls(); this.tents(); this.praetorium();
    this.cfg.stations.forEach(function (s) { self.station(s); });
    Object.keys(this.stations).forEach(function (k) { self.stations[k].label = h('div', 'ca-label', '', self.st); });
    // HUD
    this.objEl = h('div', 'ca-obj', '', st); this.progEl = h('div', 'ca-prog', '', st);
    this.helpEl = h('div', 'ca-help', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk · drag to look · click a label', st);
    this.luca = h('div', 'ca-luca', '<img alt="Luca"><div class="b"></div>', st); this.luca.style.display = 'none';
    this.choose = h('div', 'ca-choose', '', st);
    this.ldp = h('div', 'ca-ldp', 'The legion is arriving…', st);
    this.pos = new THREE.Vector3(0, 1.65, 31); this.yaw = 0; this.pitch = -.03;
    this.controls(); this.resize(); window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { self.resize(); }, 60); });
    this.loadEl.remove(); this.clock = new THREE.Clock(); this.t = 0;
    this.resetScene(true); this.refresh(); this.intro();
    this.loadPeople();
    var loop = function () { requestAnimationFrame(loop); self.frame(); }; loop();
  };

  Game.prototype.walls = function () {
    var self = this, S = this.S, M = this.mats;
    // ditch-and-bank with a palisade of sharpened stakes, corner towers, a gate with a two-story gatehouse
    var logGeo = new THREE.CylinderGeometry(.17, .2, 3.4, 7), tipGeo = new THREE.ConeGeometry(.17, .4, 7);
    var logs = new THREE.InstancedMesh(logGeo, M.bark, 600), tips = new THREE.InstancedMesh(tipGeo, M.bark, 600); logs.castShadow = tips.castShadow = true; logs.receiveShadow = true;
    var n = 0, mtx = new THREE.Matrix4();
    function wall(x1, z1, x2, z2) {
      var len = Math.hypot(x2 - x1, z2 - z1), k = Math.round(len / .37);
      for (var j = 0; j <= k; j++) { var f = j / k, x = x1 + (x2 - x1) * f, z = z1 + (z2 - z1) * f, hh = (j % 3) * .08; mtx.makeTranslation(x, 2.3 + hh, z); logs.setMatrixAt(n, mtx); mtx.makeTranslation(x, 4.2 + hh, z); tips.setMatrixAt(n++, mtx); }
      var bank = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x2 - x1) + 1.6, .9, Math.abs(z2 - z1) + 1.6), M.earth); bank.position.set((x1 + x2) / 2, .45, (z1 + z2) / 2); bank.receiveShadow = true; S.add(bank);
    }
    wall(-W, -W, W, -W); wall(-W, -W, -W, W); wall(W, -W, W, W); wall(-W, W, -3.2, W); wall(3.2, W, W, W);
    logs.count = tips.count = n; S.add(logs); S.add(tips);
    // gatehouse
    [-3.6, 3.6].forEach(function (x) { self.mesh(new THREE.BoxGeometry(1.8, 6.4, 1.8), M.plank, x, 3.2, W); self.mesh(new THREE.BoxGeometry(2.2, .25, 2.2), M.plank, x, 6.5, W); });
    this.mesh(new THREE.BoxGeometry(9.4, .5, 2.2), M.plank, 0, 5.2, W);
    for (var b = -4; b <= 4; b++) this.mesh(new THREE.BoxGeometry(.18, .9, .18), M.plank, b * 1.05, 5.9, W + .95);
    // banners on the gate towers
    var banner = new THREE.MeshStandardMaterial({ color: 0xa8231a, side: THREE.DoubleSide, roughness: .8 });
    [-3.6, 3.6].forEach(function (x) { self.mesh(new THREE.CylinderGeometry(.04, .04, 2.4, 6), M.darkwood, x, 7.7, W);
      var f = self.mesh(new THREE.PlaneGeometry(1.1, .8, 10, 1), banner, x + .58, 8.4, W); self.waving(f, 1.1); });
    // corner towers
    [[-W, -W], [W, -W], [-W, W], [W, W]].forEach(function (p) {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { self.mesh(new THREE.BoxGeometry(.25, 6, .25), M.plank, p[0] + q[0] * .9, 3, p[1] + q[1] * .9); });
      self.mesh(new THREE.BoxGeometry(2.4, .25, 2.4), M.plank, p[0], 5.6, p[1]);
      self.mesh(new THREE.ConeGeometry(1.9, 1.3, 4), M.leatherDk, p[0], 7.0, p[1]).rotation.y = Math.PI / 4;
    });
  };
  Game.prototype.waving = function (mesh, w) {
    var p = mesh.geometry.attributes.position, base = p.array.slice();
    this.anims.push(function (t) { for (var j = 0; j < p.count; j++) { var x = base[j * 3], f = (x + w / 2) / w; p.setZ(j, base[j * 3 + 2] + Math.sin(t * 3.2 + x * 5) * .09 * f); } p.needsUpdate = true; });
  };

  /* contubernium tents: leather, 3 m long, 3 m wide, 2.3 m high, closed at the back, door flaps at the front, guy ropes */
  Game.prototype.tentProto = function () {
    if (this._tent) return this._tent;
    var M = this.mats, g = new THREE.Group();
    var sh = new THREE.Shape(); sh.moveTo(-1.55, 0); sh.lineTo(0, 2.3); sh.lineTo(1.55, 0); sh.lineTo(-1.55, 0);
    var body = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.2, bevelEnabled: false }), M.leather); body.position.z = -1.6; body.castShadow = body.receiveShadow = true; g.add(body);
    // walls 0.5 m high under the roof edge (the Roman tent stood on low side walls)
    [-1, 1].forEach(function (sx) { var wl = new THREE.Mesh(new THREE.BoxGeometry(.04, .45, 3.2), M.leatherDk); wl.position.set(sx * 1.55, .22, 0); g.add(wl); });
    // the door: a dark opening and two flaps pinned back
    var door = new THREE.Shape(); door.moveTo(-.6, 0); door.lineTo(0, 1.6); door.lineTo(.6, 0); door.lineTo(-.6, 0);
    var dm = new THREE.Mesh(new THREE.ShapeGeometry(door), new THREE.MeshBasicMaterial({ color: 0x1c130b })); dm.position.z = 1.605; g.add(dm);
    [-1, 1].forEach(function (sx) { var f = new THREE.Shape(); f.moveTo(0, 0); f.lineTo(sx * -.55, 1.45); f.lineTo(sx * .25, 0); f.lineTo(0, 0);
      var fm = new THREE.Mesh(new THREE.ShapeGeometry(f), M.leatherDk); fm.material.side = THREE.DoubleSide; fm.position.set(sx * .62, 0, 1.62); fm.rotation.y = sx * .5; g.add(fm); });
    // ridge pole ends, poles at the front
    var rp = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 3.4, 6), M.darkwood); rp.rotation.x = Math.PI / 2; rp.position.y = 2.32; g.add(rp);
    [-1.7, 1.7].forEach(function (z) { var p = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 2.4, 6), M.darkwood); p.position.set(0, 1.2, z); g.add(p); });
    // guy ropes to pegs
    var pts = [];
    [-1, 1].forEach(function (sx) { [-1.2, 0, 1.2].forEach(function (z) { pts.push(new THREE.Vector3(sx * 1.2, .7, z), new THREE.Vector3(sx * 2.4, .02, z)); }); });
    [-1, 1].forEach(function (sz) { pts.push(new THREE.Vector3(0, 2.38, sz * 1.75), new THREE.Vector3(0, .02, sz * 3.0)); });
    g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), M.rope));
    this._tent = g; return g;
  };
  Game.prototype.tents = function () {
    var self = this, P = this.tentProto();
    // [x, z, yaw]: doors face the nearest road
    var list = [];
    [-6.5, -11, -15.5].forEach(function (x) { list.push([x, 17.5, Math.PI / 2], [x, 13, Math.PI / 2]); list.push([-x, 17.5, -Math.PI / 2], [-x, 13, -Math.PI / 2]); });
    [-11, -15.5, 11, 15.5].forEach(function (x) { list.push([x, -15.5, 0]); });
    list.push([-9, 1, Math.PI / 2], [6.5, .5, -Math.PI / 2], [11, .5, -Math.PI / 2], [-19.4, 17.5, Math.PI / 2], [19.4, 17.5, -Math.PI / 2], [19.4, 13, -Math.PI / 2]);
    list.forEach(function (t) { var g = P.clone(); g.position.set(t[0], 0, t[1]); g.rotation.y = t[2]; self.S.add(g); self.boxes.push([t[0] - 1.9, t[0] + 1.9, t[1] - 1.9, t[1] + 1.9]); });
  };
  /* the praetorium: the general's great tent, crimson and cream, with a porch, standards and guards */
  Game.prototype.praetorium = function () {
    var self = this, M = this.mats, g = new THREE.Group(); g.position.set(0, 0, -17.5); this.S.add(g);
    var Wd = 10, D = 7, Hw = 3.0, Hr = 5.6;
    // low stone platform
    this.mesh(new THREE.BoxGeometry(Wd + 3, .35, D + 5), M.stone, 0, .17, 1.2, g);
    // walls: alternating crimson and cream panels
    for (var i = 0; i < 10; i++) {
      var mat = i % 2 ? M.cream : M.crimson, x = -Wd / 2 + Wd / 10 * (i + .5);
      this.mesh(new THREE.BoxGeometry(Wd / 10, Hw, .06), mat, x, .35 + Hw / 2, D / 2, g);
      this.mesh(new THREE.BoxGeometry(Wd / 10, Hw, .06), mat, x, .35 + Hw / 2, -D / 2, g);
    }
    [-1, 1].forEach(function (sx) { self.mesh(new THREE.BoxGeometry(.06, Hw, D), M.crimson, sx * Wd / 2, .35 + Hw / 2, 0, g); });
    // gold band at the top of the walls
    this.mesh(new THREE.BoxGeometry(Wd + .1, .22, .1), M.gold, 0, .35 + Hw - .1, D / 2 + .03, g);
    // the roof: a hipped tent roof
    var rg = new THREE.ConeGeometry(1, 1, 4, 1); rg.rotateY(Math.PI / 4); rg.scale(Wd * .74, Hr - Hw, D * .74);
    var roof = this.mesh(rg, M.cream, 0, .35 + Hw + (Hr - Hw) / 2, 0, g);
    // a finial and the general's flag
    this.mesh(new THREE.SphereGeometry(.22, 16, 12), M.gold, 0, .35 + Hr + .15, 0, g);
    this.mesh(new THREE.CylinderGeometry(.05, .05, 2.6, 8), M.darkwood, 0, .35 + Hr + 1.4, 0, g);
    var fl = this.mesh(new THREE.PlaneGeometry(1.8, 1.0, 12, 1), new THREE.MeshStandardMaterial({ color: 0xb3261b, side: THREE.DoubleSide, roughness: .8 }), .95, .35 + Hr + 2.1, 0, g); this.waving(fl, 1.8);
    // the entrance: a dark doorway with curtains drawn back, a porch canopy on gilded poles
    this.mesh(new THREE.BoxGeometry(2.4, 2.6, .05), new THREE.MeshBasicMaterial({ color: 0x1e120a }), 0, .35 + 1.3, D / 2 + .04, g);
    [-1, 1].forEach(function (sx) { var c = self.mesh(new THREE.BoxGeometry(.5, 2.7, .08), M.crimson, sx * 1.4, .35 + 1.35, D / 2 + .1, g); });
    var cp = this.mesh(new THREE.BoxGeometry(6.4, .1, 3.2), M.crimson, 0, .35 + 3.1, D / 2 + 1.6, g); cp.rotation.x = .12;
    this.mesh(new THREE.BoxGeometry(6.5, .2, .08), M.gold, 0, .35 + 2.95, D / 2 + 3.2, g);
    [-3.1, 3.1].forEach(function (x) { self.mesh(new THREE.CylinderGeometry(.08, .1, 3.0, 10), M.gold, x, .35 + 1.5, D / 2 + 3.15, g); });
    // vexilla on each side of the porch
    [-4.4, 4.4].forEach(function (x) {
      self.mesh(new THREE.CylinderGeometry(.04, .045, 4.2, 8), M.darkwood, x, 2.1, D / 2 + 3.4, g);
      self.mesh(new THREE.CylinderGeometry(.03, .03, 1.1, 8), M.gold, x, 4.0, D / 2 + 3.4, g).rotation.z = Math.PI / 2;
      var v = self.mesh(new THREE.PlaneGeometry(1.0, 1.0, 1, 8), new THREE.MeshStandardMaterial({ color: 0xa8231a, side: THREE.DoubleSide, roughness: .8 }), x, 3.45, D / 2 + 3.4, g);
      self.mesh(new THREE.SphereGeometry(.07, 10, 8), M.gold, x, 4.25, D / 2 + 3.4, g);
      for (var f = 0; f < 5; f++) self.mesh(new THREE.CylinderGeometry(.012, .012, .14, 5), M.gold, x - .4 + f * .2, 2.88, D / 2 + 3.4, g);
    });
    this.boxes.push([-Wd / 2 - .3, Wd / 2 + .3, -17.5 - D / 2 - .3, -17.5 + D / 2 + .3]);
    [-3.1, 3.1].forEach(function (x) { self.obst.push([x, -17.5 + D / 2 + 3.15, .3]); });
  };

  /* ================================================================== stations */
  Game.prototype.station = function (s) {
    var self = this, M = this.mats, g = new THREE.Group(); g.position.set(s.x, 0, s.z); this.S.add(g);
    var S = { cfg: s, g: g, headY: 2.6, react: function () {}, reset: function () {} };
    function table(w, d) { self.mesh(new THREE.BoxGeometry(w, .1, d), M.wood, 0, .95, 0, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { self.mesh(new THREE.BoxGeometry(.1, .95, .1), M.wood, q[0] * (w / 2 - .1), .47, q[1] * (d / 2 - .1), g); }); }
    function flame(x, y, z, size) {
      var f = new THREE.Group(); f.position.set(x, y, z); g.add(f);
      var cone = new THREE.Mesh(new THREE.ConeGeometry(.22 * size, .7 * size, 8), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: .9 })); cone.position.y = .3 * size; f.add(cone);
      var inner = new THREE.Mesh(new THREE.ConeGeometry(.12 * size, .45 * size, 8), new THREE.MeshBasicMaterial({ color: 0xfff0a0 })); inner.position.y = .22 * size; f.add(inner);
      var L = new THREE.PointLight(0xff9a40, 0, 10 * size, 1.6); L.position.y = .5 * size; f.add(L);
      var F = { g: f, L: L, on: 0, goal: 0, size: size }; self.fires.push(F); f.scale.setScalar(.001); return F;
    }
    if (s.kind === 'aquila') {
      // the shrine of the standards: a stepped stone base; the eagle stands on it and rises into the sky
      this.mesh(new THREE.BoxGeometry(2.6, .3, 2.6), M.stone, 0, .15, 0, g); this.mesh(new THREE.BoxGeometry(1.8, .3, 1.8), M.stone, 0, .45, 0, g); this.mesh(new THREE.BoxGeometry(1.0, .5, 1.0), M.stone, 0, .85, 0, g);
      var A = this.aquila = makeAquila(M.gold, M.darkwood, M.red); g.add(A);
      var glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glow.scale.set(4, 4, 1); A.add(glow);
      var rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: raysTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); rays.scale.set(7, 7, 1); A.add(rays);
      var L = new THREE.PointLight(0xffe2a0, 0, 14, 1.1); L.position.set(.4, .5, 1.6); A.add(L);
      var low = 1.1 + 3.88, high = 10.5, pT = A.userData.poleTop, pL = A.userData.poleLen;
      S.reset = function () { A.position.y = low; A.scale.setScalar(1); A.rotation.y = 0; glow.material.opacity = rays.material.opacity = 0; L.intensity = 0; A.userData.pole.scale.y = 1; A.userData.pole.position.y = -(pT + pL / 2); S.headY = low + 1.4; S.risen = false; };
      S.react = function (quiet) {
        var dur = quiet ? .01 : 4.5;
        self.tween(dur, function (k) {
          var e = ease(k); A.position.y = low + (high - low) * e; A.scale.setScalar(1 + 1.4 * e); A.rotation.y = (quiet ? 0 : Math.PI * 2 * e);
          // the pole grows with it so the eagle still stands on its standard
          var need = (A.position.y - 1.1) / A.scale.x; A.userData.pole.scale.y = (need - pT) / pL; A.userData.pole.position.y = -pT - (need - pT) / 2;
          glow.material.opacity = .6 * e; rays.material.opacity = .45 * e; L.intensity = 9 * e;
        });
        S.headY = high + 2.2; S.risen = true;
      };
      this.anims.push(function (t) { if (S.risen) { rays.material.rotation = t * .15; glow.material.opacity = .5 + Math.sin(t * 2) * .1; A.userData.eagle.position.y = Math.sin(t * 1.2) * .04; } });
      this.obst.push([s.x, s.z, 1.5]); S.headY = low + 1.4;
    } else if (s.kind === 'scroll') {
      table(1.8, 1.0);
      var paper = new THREE.MeshStandardMaterial({ color: 0xeadcb4, roughness: .9, side: THREE.DoubleSide });
      var roll = this.mesh(new THREE.CylinderGeometry(.07, .07, .7, 12), paper, 0, 1.08, 0, g); roll.rotation.z = Math.PI / 2;
      var tx = canvasTex(512, 256, function (c2) { c2.fillStyle = '#eadcb4'; c2.fillRect(0, 0, 512, 256); c2.fillStyle = '#7a2e1c'; c2.font = 'bold 110px Georgia'; c2.textAlign = 'center'; c2.fillText('S P Q R', 256, 168); });
      var sheet = this.mesh(new THREE.PlaneGeometry(.7, .35), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 }), 0, 1.011, 0, g); sheet.rotation.x = -Math.PI / 2;
      [[-.6, .2], [.55, -.25]].forEach(function (q) { self.mesh(new THREE.CylinderGeometry(.03, .03, .12, 8), M.bronze, q[0], 1.06, q[1], g); });   // inkwell, lamp
      S.reset = function () { sheet.scale.set(1, .001, 1); roll.position.z = 0; };
      S.react = function () { self.tween(1.2, function (k) { sheet.scale.set(1, Math.max(.001, k), 1); roll.position.z = .175 * k; }); };
      this.obst.push([s.x, s.z, 1.1]); S.headY = 1.9;
    } else if (s.kind === 'cornu') {
      this.mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 8), M.darkwood, 0, .8, 0, g);
      var horn = new THREE.Group(); horn.position.y = 1.85; g.add(horn);
      this.mesh(new THREE.TorusGeometry(.48, .03, 10, 48, Math.PI * 1.75), M.bronze, 0, 0, 0, horn);
      var bell = this.mesh(new THREE.LatheGeometry([new THREE.Vector2(.03, 0), new THREE.Vector2(.05, .12), new THREE.Vector2(.1, .22), new THREE.Vector2(.18, .28)], 20), M.bronze, .48, .02, 0, horn); bell.rotation.z = -.15;
      this.mesh(new THREE.CylinderGeometry(.02, .02, .95, 8), M.darkwood, 0, 0, 0, horn).rotation.z = Math.PI / 2;
      S.react = function (quiet) { if (!quiet) self.sfx('cornu', .9); self.tween(2.4, function (k) { horn.rotation.z = Math.sin(k * Math.PI * 6) * .06 * (1 - k); horn.scale.setScalar(1 + Math.sin(k * Math.PI) * .12); }); };
      this.obst.push([s.x, s.z, .6]); S.headY = 2.7;
    } else if (s.kind === 'bows') {
      // an A-frame rack: bows stand upright in a row, strings out; a quiver of arrows; a straw target 8 m away
      [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sz) { var leg = self.mesh(new THREE.BoxGeometry(.08, 1.6, .08), M.wood, sx * 1.0, .78, sz * .22, g); leg.rotation.x = sz * -.14; }); });
      this.mesh(new THREE.BoxGeometry(2.2, .08, .08), M.wood, 0, 1.52, 0, g);
      this.mesh(new THREE.BoxGeometry(2.2, .06, .5), M.wood, 0, .12, 0, g);
      var bowMat = new THREE.MeshStandardMaterial({ color: 0x6a4220, roughness: .6 }), strMat = new THREE.MeshBasicMaterial({ color: 0xeee6cc });
      for (var b = 0; b < 5; b++) {
        var bow = new THREE.Group(); bow.position.set(-.8 + b * .4, .16, -.08); bow.rotation.x = .1; g.add(bow);
        var curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -.04), new THREE.Vector3(0, .25, .06), new THREE.Vector3(0, .7, .14), new THREE.Vector3(0, 1.15, .06), new THREE.Vector3(0, 1.4, -.04)]);
        var bm = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, .018, 6), bowMat); bm.castShadow = true; bow.add(bm);
        var sm = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, 1.4, 4), strMat); sm.position.set(0, .7, -.04); bow.add(sm);
        this.mesh(new THREE.BoxGeometry(.04, .16, .04), M.leatherDk, 0, .7, .14, bow);   // grip
      }
      var quiver = this.mesh(new THREE.CylinderGeometry(.14, .12, .7, 12), M.leatherDk, 1.45, .35, .1, g);
      for (var a = 0; a < 9; a++) { var ar = this.mesh(new THREE.CylinderGeometry(.008, .008, .9, 4), M.darkwood, 1.45 + (a % 3 - 1) * .05, .85, .1 + (Math.floor(a / 3) - 1) * .05, g); ar.rotation.z = (a % 3 - 1) * .06; }
      var tg = new THREE.Group(); tg.position.set(0, 0, -8); g.add(tg);
      [-1, 1].forEach(function (sx) { var l = self.mesh(new THREE.BoxGeometry(.07, 1.8, .07), M.wood, sx * .45, .85, -.2, tg); l.rotation.z = sx * .2; });
      var face = this.mesh(new THREE.CylinderGeometry(.75, .75, .35, 28), new THREE.MeshStandardMaterial({ color: 0xc9a85a, roughness: 1 }), 0, 1.35, 0, tg); face.rotation.x = Math.PI / 2;
      [[.55, 0x9e1b1b], [.36, 0xf3efe2], [.16, 0x9e1b1b]].forEach(function (rr, i) { self.mesh(new THREE.CircleGeometry(rr[0], 28), new THREE.MeshStandardMaterial({ color: rr[1] }), 0, 1.35, .18 + i * .002, tg); });
      var arrows = [];
      for (var q = 0; q < 3; q++) {
        var arrow = new THREE.Group(); g.add(arrow);
        var shaft = this.mesh(new THREE.CylinderGeometry(.012, .012, .85, 6), M.darkwood, 0, 0, 0, arrow); shaft.rotation.x = Math.PI / 2;
        this.mesh(new THREE.ConeGeometry(.03, .1, 6), M.iron, 0, 0, -.47, arrow).rotation.x = -Math.PI / 2;
        this.mesh(new THREE.BoxGeometry(.004, .06, .12), new THREE.MeshStandardMaterial({ color: 0xf2f2f2 }), 0, 0, .38, arrow);
        arrows.push(arrow);
      }
      var hitsAt = [[0, 1.37], [.12, 1.45], [-.1, 1.28]];
      S.reset = function () { arrows.forEach(function (a) { a.visible = false; }); };
      S.react = function (quiet) {
        arrows.forEach(function (a, i) {
          if (quiet) { a.visible = true; a.position.set(hitsAt[i][0], hitsAt[i][1], -7.62); return; }
          setTimeout(function () { a.visible = true; self.tween(.6, function (k) { a.position.set(hitsAt[i][0] * k, 1.4 + Math.sin(k * Math.PI) * .4 + (hitsAt[i][1] - 1.4) * k, 1 - 8.62 * k); }, function () { tone(140, 0, .12, 'square', .1); }); }, i * 450);
        });
      };
      this.boxes.push([s.x - 1.3, s.x + 1.8, s.z - .5, s.z + .5]); this.obst.push([s.x, s.z - 8, .9]); S.headY = 2.0;
    } else if (s.kind === 'steps') {
      // earth-and-timber steps up to the rampart walk on the east wall, with torches
      for (var k2 = 0; k2 < 6; k2++) this.mesh(new THREE.BoxGeometry(.55, .36 * (k2 + 1), 1.8), M.earth1, 1.4 + k2 * .55, .18 * (k2 + 1), 0, g);
      this.mesh(new THREE.BoxGeometry(2.0, 2.2, 9), M.earth1, 5.2, 1.1, 0, g);
      for (k2 = 0; k2 < 6; k2++) this.mesh(new THREE.BoxGeometry(.55, .05, 1.8), M.plank, 1.4 + k2 * .55, .36 * (k2 + 1) + .02, 0, g);
      var t1 = flame(4.6, 2.9, -3, .8), t2 = flame(4.6, 2.9, 3, .8);
      [[4.6, -3], [4.6, 3]].forEach(function (q) { self.mesh(new THREE.CylinderGeometry(.05, .05, 1.0, 6), M.darkwood, q[0], 2.5, q[1], g); });
      S.reset = function () { t1.goal = t2.goal = 0; };
      S.react = function () { t1.goal = 1; setTimeout(function () { t2.goal = 1; }, 500); };
      this.boxes.push([s.x + 1.1, s.x + 6.3, s.z - 4.5, s.z + 4.5]); S.headY = 2.4;
    } else if (s.kind === 'map') {
      table(2.0, 1.4);
      var mt = canvasTex(512, 360, function (m2) {
        m2.fillStyle = '#d9c79a'; m2.fillRect(0, 0, 512, 360); m2.fillStyle = '#5d86a8'; m2.beginPath(); m2.moveTo(0, 0); m2.lineTo(512, 0); m2.lineTo(512, 120); m2.bezierCurveTo(380, 150, 330, 90, 260, 140); m2.bezierCurveTo(220, 200, 280, 230, 250, 250); m2.bezierCurveTo(200, 240, 150, 120, 0, 140); m2.fill();
        m2.strokeStyle = '#7a2e1c'; m2.lineWidth = 3; m2.setLineDash([10, 8]); m2.beginPath(); m2.moveTo(250, 255); m2.lineTo(300, 340); m2.stroke();
      });
      var map = this.mesh(new THREE.PlaneGeometry(1.8, 1.26), new THREE.MeshStandardMaterial({ map: mt, roughness: .95 }), 0, 1.006, 0, g); map.rotation.x = -Math.PI / 2;
      var ships = [];
      for (var q2 = 0; q2 < 3; q2++) { var sh = new THREE.Group(); g.add(sh); this.mesh(new THREE.BoxGeometry(.16, .05, .06), M.darkwood, 0, .03, 0, sh); this.mesh(new THREE.BoxGeometry(.01, .12, .08), new THREE.MeshStandardMaterial({ color: 0xf3efe2 }), 0, .1, 0, sh); ships.push(sh); }
      var from = [[-.7, -.5], [.6, -.55], [-.1, -.58]], to = [[-.05, .1], [.07, .16], [-.12, .2]];
      S.reset = function () { ships.forEach(function (sh, j) { sh.position.set(from[j][0], 1.03, from[j][1]); }); };
      S.react = function () { self.tween(2.2, function (k) { var e = ease(k); ships.forEach(function (sh, j) { sh.position.set(from[j][0] + (to[j][0] - from[j][0]) * e, 1.03, from[j][1] + (to[j][1] - from[j][1]) * e); }); }); };
      this.obst.push([s.x, s.z, 1.3]); S.headY = 1.9;
    } else if (s.kind === 'tower') {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { self.mesh(new THREE.BoxGeometry(.2, 5, .2), M.wood, q[0], 2.5, q[1], g); });
      this.mesh(new THREE.BoxGeometry(2.4, .15, 2.4), M.plank, 0, 5, 0, g);
      for (var rl = 0; rl < 4; rl++) { var rail = this.mesh(new THREE.BoxGeometry(2.4, .08, .08), M.wood, 0, 5.8, 0, g); rail.rotation.y = rl * Math.PI / 2; rail.position.set([0, 1.2, 0, -1.2][rl], 5.8, [1.2, 0, -1.2, 0][rl]); }
      this.mesh(new THREE.CylinderGeometry(.45, .3, .35, 12), M.bronze, 0, 5.25, 0, g);
      var bf = flame(0, 5.35, 0, 1.8);
      S.reset = function () { bf.goal = 0; };
      S.react = function (quiet) { bf.goal = 1; if (!quiet) tone(98, 0, .5, 'sawtooth', .05); };
      this.obst.push([s.x, s.z, 1.5]); S.headY = 6.4;
    } else if (s.kind === 'fire') {
      for (var a2 = 0; a2 < 10; a2++) this.mesh(new THREE.DodecahedronGeometry(.17), M.stone, Math.cos(a2 / 10 * 6.28) * .6, .1, Math.sin(a2 / 10 * 6.28) * .6, g);
      for (var lg = 0; lg < 3; lg++) { var l2 = this.mesh(new THREE.CylinderGeometry(.06, .06, .8, 6), M.darkwood, 0, .12, 0, g); l2.rotation.z = Math.PI / 2; l2.rotation.y = lg * 1.05; }
      // a cooking pot hanging from a tripod: three legs meet at the top; a chain and hook hold the pot's bail handle
      var apex = new THREE.Vector3(0, 1.5, 0);
      [0, 2.094, 4.189].forEach(function (a) {
        var ft = new THREE.Vector3(Math.cos(a) * .75, 0, Math.sin(a) * .75), leg = self.mesh(new THREE.CylinderGeometry(.022, .028, ft.distanceTo(apex) + .12, 6), M.darkwood, 0, 0, 0, g);
        leg.position.copy(ft.clone().lerp(apex, .5).add(apex.clone().sub(ft).normalize().multiplyScalar(.06))); along(leg, ft, apex);
      });
      this.mesh(new THREE.TorusGeometry(.05, .014, 6, 12), M.darkwood, 0, 1.5, 0, g).rotation.x = Math.PI / 2;   // the lashing
      for (var lk = 0; lk < 7; lk++) { var link = this.mesh(new THREE.TorusGeometry(.018, .005, 6, 10), M.iron, 0, 1.46 - lk * .032, 0, g); link.rotation.y = lk % 2 ? Math.PI / 2 : 0; link.scale.y = 1.5; }
      var hook = this.mesh(new THREE.TorusGeometry(.025, .006, 6, 12, Math.PI * 1.4), M.iron, 0, 1.2, 0, g); hook.rotation.z = Math.PI * .8;
      var bail = this.mesh(new THREE.TorusGeometry(.23, .007, 6, 24, Math.PI), M.iron, 0, .95, 0, g);   // the handle, from rim to rim up to the hook
      bail.scale.y = 1.05;
      var pot = this.mesh(new THREE.SphereGeometry(.24, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.iron, 0, .95, 0, g); pot.material = M.iron.clone(); pot.material.side = THREE.DoubleSide; pot.material.color.set(0x3a3530); pot.material.roughness = .6;
      this.mesh(new THREE.CircleGeometry(.23, 18), new THREE.MeshStandardMaterial({ color: 0x6b4a22, roughness: .5 }), 0, .9, 0, g).rotation.x = -Math.PI / 2;   // stew
      var cf = flame(0, .06, 0, .85);   // kept low so the flames lick the pot's underside instead of passing through it
      S.reset = function () { cf.goal = .15; };
      S.react = function () { cf.goal = 1; };
      this.obst.push([s.x, s.z, .9]); S.headY = 1.7;
    }
    var hit = new THREE.Mesh(new THREE.BoxGeometry(2.4, Math.min(S.headY, 7) + .2, 2.4), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = (Math.min(S.headY, 7) + .2) / 2; hit.userData.hit = s.id; g.add(hit); this.hitMeshes.push(hit);
    if (s.kind === 'bows') { var hit2 = hit.clone(); hit2.position.z = -8; g.add(hit2); this.hitMeshes.push(hit2); }
    this.stations[s.id] = S;
  };
  Game.prototype.resetScene = function (keepDone) {
    var self = this;
    Object.keys(this.stations || {}).forEach(function (k) { var S = self.stations[k]; S.reset(); if (keepDone && self.state.done[k]) S.react(true); });
    if (this.closeChoose) this.closeChoose();
  };
  Game.prototype.tween = function (dur, fn, end) { this.tweens = this.tweens || []; this.tweens.push({ t: 0, dur: dur, fn: fn, end: end }); };
  Game.prototype.startAmb = function () {
    if (muted || !this.cfg.audio) return;
    if (!this.amb) { this.amb = new Audio(this.base + this.cfg.audio.amb); this.amb.loop = true; this.amb.volume = .4; }
    if (this.parade) return;
    var p = this.amb.play(); if (p && p.catch) p.catch(function () {});
  };
  Game.prototype.sfx = function (k, vol) { if (muted || !this.cfg.audio[k]) return null; var src = this.cfg.audio[k];
    if (Array.isArray(src)) { var last = this._last = this._last || {}, i; do { i = Math.floor(Math.random() * src.length); } while (src.length > 1 && i === last[k]); last[k] = i; src = src[i]; }   // a different take each time, never the same twice in a row
    var a = new Audio(this.base + src); a.volume = vol == null ? .85 : vol; var p = a.play(); if (p && p.catch) p.catch(function () {}); return a; };

  /* ================================================================== the legion: Rocketbox men dressed as legionaries */
  var MEN = ['m06-pedro', 'm06-joaquin', 'm06-manuel', 'm06-ramon'];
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
  // repaint the clothes: shirt and thighs become a red tunic, forearms bare; the face, hands and boots stay as they are
  function repaint(mesh) {
    var mat = mesh.material, img = mat.map && mat.map.image; if (!img) return;
    var Wd = Math.min(1024, img.width), Hd = Math.min(1024, img.height);
    var cv = document.createElement('canvas'); cv.width = Wd; cv.height = Hd; var g = cv.getContext('2d'); g.drawImage(img, 0, 0, Wd, Hd);
    var mk = document.createElement('canvas'); mk.width = Wd; mk.height = Hd; var mg = mk.getContext('2d'); mg.lineJoin = 'round';
    var geo = mesh.geometry, uv = geo.attributes.uv, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight, idx = geo.index, bones = mesh.skeleton.bones;
    function cat(v) { var best = 0, bw = -1; for (var k = 0; k < 4; k++) { var w = sw.getComponent(v, k); if (w > bw) { bw = w; best = si.getComponent(v, k); } } var n = bones[best].name;
      if (/Spine|Clavicle|UpperArm|Pelvis|Thigh/.test(n)) return 1; if (/Forearm/.test(n)) return 2; if (/Hand|Finger/.test(n)) return 3; return 0; }
    var COL = ['', '#f00', '#0f0', '#00f'], n = idx ? idx.count : uv.count;
    for (var t = 0; t < n; t += 3) {
      var a = idx ? idx.getX(t) : t, b = idx ? idx.getX(t + 1) : t + 1, c = idx ? idx.getX(t + 2) : t + 2;
      var ca = cat(a), cb = cat(b), cc = cat(c), cm = ca === cb || ca === cc ? ca : (cb === cc ? cb : ca); if (!cm) continue;
      mg.fillStyle = mg.strokeStyle = COL[cm]; mg.lineWidth = 3; mg.beginPath();
      mg.moveTo(uv.getX(a) * Wd, uv.getY(a) * Hd); mg.lineTo(uv.getX(b) * Wd, uv.getY(b) * Hd); mg.lineTo(uv.getX(c) * Wd, uv.getY(c) * Hd); mg.closePath(); mg.fill(); mg.stroke();
    }
    var D = g.getImageData(0, 0, Wd, Hd), P = D.data, K = mg.getImageData(0, 0, Wd, Hd).data, sum = [0, 0, 0, 0], cnt = [0, 0, 0, 0], skin = [0, 0, 0];
    for (var p = 0; p < P.length; p += 4) { var kk = K[p] > 128 ? 1 : K[p + 1] > 128 ? 2 : K[p + 2] > 128 ? 3 : 0; if (!kk) continue; var L = .3 * P[p] + .59 * P[p + 1] + .11 * P[p + 2]; sum[kk] += L; cnt[kk]++; if (kk === 3) { skin[0] += P[p]; skin[1] += P[p + 1]; skin[2] += P[p + 2]; } }
    var m1 = sum[1] / (cnt[1] || 1), m2 = sum[2] / (cnt[2] || 1); if (cnt[3]) { skin = skin.map(function (x) { return x / cnt[3]; }); } else skin = [196, 150, 120];
    for (p = 0; p < P.length; p += 4) {
      var k2 = K[p] > 128 ? 1 : K[p + 1] > 128 ? 2 : 0; if (!k2) continue;
      var L2 = .3 * P[p] + .59 * P[p + 1] + .11 * P[p + 2];
      if (k2 === 1) { var f = clamp(.78 + (L2 - m1) / 160, .45, 1.15); P[p] = clamp(178 * f, 0, 255); P[p + 1] = clamp(34 * f, 0, 255); P[p + 2] = clamp(26 * f, 0, 255); }
      else { var f2 = clamp(1 + (L2 - m2) / 300, .85, 1.1); P[p] = clamp(skin[0] * f2, 0, 255); P[p + 1] = clamp(skin[1] * f2, 0, 255); P[p + 2] = clamp(skin[2] * f2, 0, 255); }
    }
    g.putImageData(D, 0, 0);
    var nt = new THREE.CanvasTexture(cv); nt.flipY = false; nt.colorSpace = THREE.SRGBColorSpace; nt.anisotropy = 4;
    mesh.material = mat.clone(); mesh.material.map = nt; mesh.material.needsUpdate = true;
  }
  function bone(m, n) { return m.getObjectByName('Bip01_' + n); }
  function wpos(o) { return o.getWorldPosition(new THREE.Vector3()); }
  function along(mesh, a, b) { var d = b.clone().sub(a); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }

  // armor built at the idle pose in model space, then hung on the bones (Object3D.attach keeps it where it is)
  Game.prototype.armor = function (m, centurion) {
    var M = this.mats; m.updateMatrixWorld(true);
    var head = bone(m, 'Head'), sp2 = bone(m, 'Spine2'), sp1 = bone(m, 'Spine1') || sp2, sp = bone(m, 'Spine') || sp1, pel = bone(m, 'Pelvis');
    var hm = null; m.traverse(function (o) { if (o.isSkinnedMesh && /head/i.test(o.material.name || '')) hm = o; });
    var hb = new THREE.Box3(); if (hm) hb.setFromObject(hm, true); else hb.setFromCenterAndSize(wpos(head).add(new THREE.Vector3(0, .1, 0)), new THREE.Vector3(.17, .24, .2));
    var hc = hb.getCenter(new THREE.Vector3()), hs = hb.getSize(new THREE.Vector3());
    // Montefortino helmet, the bronze helmet of Republican legions (Caesar's day): a tall rounded bowl with a crest knob,
    // a cabled rim, a short neck flange at the back, hinged scalloped cheek guards. Centurions: silvered, with a
    // transverse crest of horsehair (crista transversa) in a holder running ear to ear; legionaries: a horsehair plume on the knob.
    var R = Math.max(hs.x, hs.z) * .55, hel = new THREE.Group(); hel.position.set(hc.x, hb.max.y - R * .95, hc.z - .006);
    var metal = centurion ? M.iron : M.bronze, hm2 = metal.clone(); hm2.side = THREE.DoubleSide;
    var prof = [[1.1, -.06], [1.0, 0], [1.0, .3], [.94, .6], [.78, .88], [.5, 1.06], [.2, 1.15], [0, 1.17]].map(function (q) { return new THREE.Vector2(q[0] * R, q[1] * R); });
    var bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 36), hm2); bowl.scale.z = 1.08; hel.add(bowl);
    var rim = new THREE.Mesh(new THREE.TorusGeometry(R * 1.02, .006, 6, 40), metal); rim.rotation.x = Math.PI / 2; rim.scale.y = 1.08; rim.position.y = R * .02; hel.add(rim);
    for (var cb = 0; cb < 30; cb++) { var a = cb / 30 * Math.PI * 2, bead = new THREE.Mesh(new THREE.SphereGeometry(.0065, 5, 4), metal); bead.position.set(Math.sin(a) * R * 1.03, R * .06, Math.cos(a) * R * 1.03 * 1.08); hel.add(bead); }
    var nf = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(R * 1.0, 0), new THREE.Vector2(R * 1.18, -R * .1), new THREE.Vector2(R * 1.32, -R * .14)], 20, Math.PI - 1.15, 2.3), hm2); nf.scale.z = 1.08; hel.add(nf);
    var kn = new THREE.Mesh(new THREE.CylinderGeometry(R * .1, R * .16, R * .2, 12), metal); kn.position.y = R * 1.22; hel.add(kn);
    var kb = new THREE.Mesh(new THREE.SphereGeometry(R * .12, 12, 8), metal); kb.position.y = R * 1.33; hel.add(kb);
    var cs = new THREE.Shape(); cs.moveTo(-.035, 0); cs.lineTo(.035, 0); cs.quadraticCurveTo(.045, -.05, .03, -.09); cs.quadraticCurveTo(.02, -.115, .0, -.12); cs.quadraticCurveTo(-.03, -.11, -.035, -.07); cs.lineTo(-.035, 0);
    [-1, 1].forEach(function (sx) {
      var ch = new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: .004, bevelEnabled: true, bevelThickness: .002, bevelSize: .002, bevelSegments: 1 }), hm2);
      ch.rotation.y = sx * Math.PI / 2; ch.position.set(sx * R * 1.0, -R * .02, R * .32); ch.rotation.z = 0; hel.add(ch);
      [[-.02, -.03], [.015, -.03], [0, -.07]].forEach(function (q) { var bs = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), metal); bs.position.set(sx * (R * 1.0 + .006), -R * .02 + q[1], R * .32 + q[0] * -sx * -1); hel.add(bs); });
    });
    var hair = new THREE.MeshStandardMaterial({ color: 0x9a1a14, roughness: .95 }), hairDk = new THREE.MeshStandardMaterial({ color: 0x5e0f0b, roughness: .95 });
    var strand = new THREE.CylinderGeometry(.0025, .007, 1, 5); strand.translate(0, .5, 0);
    if (centurion) {
      // the crest holder: a silvered strip over the top from ear to ear, holding a fan of horsehair tufts
      var holder = new THREE.Mesh(new THREE.TorusGeometry(R * 1.12, .008, 6, 30, Math.PI * .8), M.iron); holder.rotation.z = Math.PI * .1; holder.position.y = R * .05; hel.add(holder);
      for (var t = 0; t < 46; t++) {
        var ang = Math.PI * .1 + Math.PI * .8 * (t / 45), dir = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0);
        for (var lay = -1; lay <= 1; lay++) {
          var st = new THREE.Mesh(strand, (t + lay) % 3 ? hair : hairDk); st.scale.set(1, .1 + Math.sin(t / 45 * Math.PI) * .07 + Math.random() * .015, 1);
          st.position.copy(dir.clone().multiplyScalar(R * 1.12)).add(new THREE.Vector3(0, R * .05, lay * .009));
          st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().add(new THREE.Vector3((Math.random() - .5) * .15, 0, lay * .12)).normalize()); hel.add(st);
        }
      }
    } else {
      // a horsehair plume set in the crest knob, rising and falling back
      for (var t2 = 0; t2 < 28; t2++) {
        var a2 = Math.random() * Math.PI * 2, tilt = .25 + Math.random() * .55, d2 = new THREE.Vector3(Math.sin(a2) * Math.sin(tilt) * .5, Math.cos(tilt), -Math.abs(Math.cos(a2)) * Math.sin(tilt) - .25).normalize();
        var st2 = new THREE.Mesh(strand, t2 % 4 ? hair : hairDk); st2.scale.set(1, .13 + Math.random() * .07, 1); st2.position.set(0, R * 1.36, 0); st2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d2); hel.add(st2);
      }
    }
    hel.traverse(function (o) { o.castShadow = true; }); m.add(hel); head.attach(hel);
    // mail shirt (lorica hamata), the armor of Caesar's legions: to the upper thigh, with doubled mail capes on the shoulders
    if (!this._mail) {
      var mt = canvasTex(256, 256, function (g, w) { g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, w, w); g.lineWidth = 3.2;
        for (var yy = 0; yy < 18; yy++) for (var xx = 0; xx < 18; xx++) { var cx = xx * 15 + (yy % 2) * 7.5, cy = yy * 15; g.strokeStyle = 'rgb(' + (170 + (xx * 7 + yy * 3) % 40) + ',' + (172 + (xx * 7 + yy * 3) % 40) + ',' + (176 + (xx * 7 + yy * 3) % 40) + ')'; g.beginPath(); g.ellipse(cx, cy, 6.5, 7.5, 0, 0, Math.PI * 2); g.stroke(); } });
      mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(10, 5); mt.colorSpace = THREE.SRGBColorSpace;
      var bm = mt.clone(); bm.colorSpace = THREE.NoColorSpace; bm.needsUpdate = true;
      this._mail = new THREE.MeshStandardMaterial({ map: mt, bumpMap: bm, bumpScale: 2, color: 0xd8d8d8, metalness: .8, roughness: .5, envMapIntensity: 1.1, side: THREE.DoubleSide });
    }
    var la = bone(m, 'L_UpperArm'), ra = bone(m, 'R_UpperArm'), lf = bone(m, 'L_Forearm'), rf = bone(m, 'R_Forearm');
    var span = wpos(la).distanceTo(wpos(ra)), rx = span * .44, rz = rx * .78, top = wpos(sp2).y + .16, c2 = wpos(sp2), pc = wpos(pel), waist = pc.y + .1, bot = pc.y - .2;
    var chest = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(rx * .62, top - waist + .02), new THREE.Vector2(rx * 1.0, top - waist - .08), new THREE.Vector2(rx * 1.02, (top - waist) * .5), new THREE.Vector2(rx * .94, 0)], 30), this._mail);
    chest.scale.z = rz / rx; chest.position.set(c2.x, waist, c2.z + .012); chest.castShadow = true; m.add(chest); sp2.attach(chest);
    var skirt = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(rx * .95, .02), new THREE.Vector2(rx * 1.04, -(waist - bot) * .5), new THREE.Vector2(rx * 1.13, -(waist - bot))], 30), this._mail);
    skirt.scale.z = rz / rx * 1.05; skirt.position.set(pc.x, waist, pc.z + .012); skirt.castShadow = true; m.add(skirt); pel.attach(skirt);
    var cape = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(rx * .55, .03), new THREE.Vector2(rx * .95, -.02), new THREE.Vector2(rx * 1.2, -.13)], 30), this._mail);
    cape.scale.z = rz / rx * 1.05; cape.position.set(c2.x, top - .01, c2.z + .01); cape.castShadow = true; m.add(cape); sp2.attach(cape);
    [[la, lf], [ra, rf]].forEach(function (pr) { var a = wpos(pr[0]), b = wpos(pr[1]);
      var sl = new THREE.Mesh(new THREE.CylinderGeometry(.068, .078, .15, 16, 1, true), this._mail); sl.position.copy(a.clone().lerp(b, .2)); along(sl, a, b); m.add(sl); pr[0].attach(sl); }, this);
    // a plain belt and the red tunic hem below the mail
    var belt = new THREE.Mesh(new THREE.TorusGeometry(rx * .97, .02, 8, 32), M.leatherDk); belt.rotation.x = Math.PI / 2; belt.scale.y = rz / rx; belt.position.set(pc.x, waist + .01, pc.z + .012); m.add(belt); pel.attach(belt);
    var hem = new THREE.Mesh(new THREE.CylinderGeometry(rx * 1.1, rx * 1.18, .1, 28, 1, true), M.red); hem.material = M.red.clone(); hem.material.side = THREE.DoubleSide; hem.scale.z = rz / rx * 1.08; hem.position.set(pc.x, bot - .045, pc.z + .01); hem.castShadow = true; m.add(hem); pel.attach(hem);
    // a scarf at the neck
    var nk = wpos(bone(m, 'Neck')), sc = new THREE.Mesh(new THREE.TorusGeometry(.075, .03, 8, 20), new THREE.MeshStandardMaterial({ color: 0xe9dfc8, roughness: .9 })); sc.rotation.x = Math.PI / 2 - .2; sc.position.set(nk.x, nk.y - .02, nk.z + .01); m.add(sc); sp2.attach(sc);
    if (centurion) {   // silver medals on the chest and a red cloak
      [[-.07, .06], [.07, .06], [0, -.02], [-.07, -.1], [.07, -.1]].forEach(function (q) { var ph = new THREE.Mesh(new THREE.SphereGeometry(.034, 18, 8, 0, Math.PI * 2, 0, Math.PI * .4), M.gold); ph.rotation.x = Math.PI / 2; ph.position.set(c2.x + q[0], c2.y + q[1], c2.z + rz + .012); m.add(ph); sp2.attach(ph); });
      var cloak = new THREE.Mesh(new THREE.CylinderGeometry(rx * 1.1, rx * 1.5, 1.05, 20, 1, true, Math.PI - 1.2, 2.4), M.red); cloak.material = M.red.clone(); cloak.material.side = THREE.DoubleSide;
      cloak.scale.z = .8; cloak.position.set(c2.x, top - .55, c2.z - .04); cloak.castShadow = true; m.add(cloak); sp2.attach(cloak);
    }
  };
  // what each soldier carries: a pilum and a curved red scutum; the centurion a vine staff; the aquilifer the eagle
  Game.prototype.gear = function (m, role) {
    var M = this.mats; m.updateMatrixWorld(true);
    var rh = bone(m, 'R_Hand'), lh = bone(m, 'L_Hand'), lf = bone(m, 'L_Forearm'), rp = wpos(rh), lp = wpos(lh);
    if (role === 'legionary' || role === 'guard') {
      var pil = new THREE.Group(); pil.position.set(rp.x - .02, rp.y, rp.z + .05);
      var sh = new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, 1.45, 8), M.darkwood); sh.position.y = .1; pil.add(sh);
      var sk = new THREE.Mesh(new THREE.CylinderGeometry(.007, .009, .6, 6), M.iron); sk.position.y = 1.12; pil.add(sk);
      var tp = new THREE.Mesh(new THREE.ConeGeometry(.018, .07, 4), M.iron); tp.position.y = 1.45; pil.add(tp);
      var wb = new THREE.Mesh(new THREE.BoxGeometry(.04, .07, .04), M.iron); wb.position.y = .84; pil.add(wb);
      pil.traverse(function (o) { o.castShadow = true; }); m.add(pil); rh.attach(pil);
      if (!this._shieldMat) { this._shieldMat = new THREE.MeshStandardMaterial({ map: shieldTex(), roughness: .6, side: THREE.DoubleSide, alphaTest: .5, transparent: false }); }
      var sg = new THREE.Group(); sg.position.set(lp.x + .14, .7, lp.z + .12); sg.rotation.y = -.85;
      var curv = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 1.2, 28, 8, true, Math.PI / 2 - .48, .96), this._shieldMat); curv.position.x = -.7; sg.add(curv);
      var spina = new THREE.Mesh(new THREE.BoxGeometry(.03, .95, .04), M.darkwood); spina.position.x = .012; sg.add(spina);
      var boss = new THREE.Mesh(new THREE.SphereGeometry(.06, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.iron); boss.rotation.z = -Math.PI / 2; boss.scale.set(1, 1.5, 1); boss.position.x = .02; sg.add(boss);
      sg.traverse(function (o) { o.castShadow = true; }); m.add(sg); (lf || lh).attach(sg);
    } else if (role === 'centurion') {
      var v = new THREE.Mesh(new THREE.CylinderGeometry(.014, .016, .95, 6), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: .7 })); v.position.set(rp.x - .02, rp.y + .05, rp.z + .08); v.rotation.x = .25; m.add(v); rh.attach(v);
    } else if (role === 'aquilifer') {
      var A = makeAquila(M.gold, M.darkwood, M.red); A.scale.setScalar(.8); A.position.set(rp.x - .03, rp.y + 3.88 * .8 - .9, rp.z + .06); m.add(A); rh.attach(A); this.paradeEagle = A;
      // the aquilifer's lion-skin over helmet and shoulders
      var pelt = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * .6), new THREE.MeshStandardMaterial({ color: 0xa8803e, roughness: 1 }));
      var hd = wpos(bone(m, 'Head')); pelt.position.set(hd.x, hd.y + .1, hd.z - .03); pelt.scale.set(1, 1.1, 1.2); m.add(pelt); bone(m, 'Head').attach(pelt);
    } else if (role === 'cornicen') {
      var cg = new THREE.Group(), sp = wpos(bone(m, 'Spine2')); cg.position.set(sp.x, sp.y + .05, sp.z + .05);
      var t = new THREE.Mesh(new THREE.TorusGeometry(.42, .022, 8, 40, Math.PI * 1.75), M.bronze); t.rotation.y = .3; cg.add(t);
      m.add(cg); bone(m, 'Spine2').attach(cg);
    }
  };
  Game.prototype.loadPeople = function () {
    var self = this, loader = new THREE.GLTFLoader(), left = MEN.length + 1, base = {}, clips = {};
    function done() {
      if (--left) { self.ldp.textContent = 'The legion is arriving… ' + (MEN.length + 1 - left) + ' / ' + (MEN.length + 1); return; }
      self.ldp.remove();
      // dress each man once; every soldier in the camp is a copy of one of these four
      MEN.forEach(function (k, i) {
        var g = base[k]; if (!g) return; var m = g.scene;
        m.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; if (/hat|poncho|shawl/i.test(o.name + ' ' + (o.material && o.material.name))) o.visible = false; if (/_body$/.test(o.material && o.material.name || '') && o.isSkinnedMesh) repaint(o); } });
        var mx = new THREE.AnimationMixer(m), idle = g.animations.filter(function (c) { return c.name === 'idle'; })[0];
        if (idle) { mx.clipAction(idle).play(); mx.update(0); }
        self.armor(m, k === 'm06-ramon');
        g.clips = { idle: idle, talk: g.animations.filter(function (c) { return c.name === 'talk'; })[0] };
      });
      self.people = { base: base, clips: clips };
      self.populate();
    }
    MEN.concat(['lucas']).forEach(function (k) {
      loader.load(DIR + 'people/' + k + '.glb', function (g) {
        if (k === 'lucas') { g.animations.forEach(function (c) { if (/^(walk|wave)$/.test(c.name)) clips[c.name] = retarget(c); }); }
        else base[k] = g;
        done();
      }, undefined, function () { done(); });
    });
  };
  // one soldier: a copy of a dressed man, his gear, a mixer with idle / talk / walk / wave
  Game.prototype.soldier = function (k, role, x, z, yaw, mode) {
    var P = this.people, g = P.base[k]; if (!g) { k = Object.keys(P.base)[0]; g = P.base[k]; } if (!g) return null;
    var m = cloneSkinned(g.scene); this.gear(m, role);
    var root = new THREE.Group(); root.add(m); root.position.set(x, 0, z); root.rotation.y = yaw || 0; this.S.add(root);
    var mx = new THREE.AnimationMixer(m), A = {};
    if (g.clips.idle) A.idle = mx.clipAction(g.clips.idle); if (g.clips.talk) A.talk = mx.clipAction(g.clips.talk);
    if (P.clips.walk) A.walk = mx.clipAction(P.clips.walk); if (P.clips.wave) A.wave = mx.clipAction(P.clips.wave);
    var sol = { root: root, m: m, mx: mx, A: A, cur: null, role: role };
    // walking speed that matches the clip's stride (Lucas's in-place walk), in meters per second
    var pl = bone(m, 'Pelvis'), ps = pl && pl.parent ? pl.parent.getWorldScale(new THREE.Vector3()).x : .01;
    sol.speed = P.clips.walk && P.clips.walk.drift ? P.clips.walk.drift * ps / P.clips.walk.duration : 1.0;
    this.play(sol, mode || 'idle'); mx.update(Math.random() * 5);
    (this.soldiers = this.soldiers || []).push(sol);
    return sol;
  };
  Game.prototype.play = function (sol, name, once) {
    var a = sol.A[name] || sol.A.idle; if (!a || sol.cur === a) return;
    a.reset(); a.enabled = true; a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity); a.clampWhenFinished = !!once; a.play();
    if (sol.cur) sol.cur.crossFadeTo(a, .35, false); sol.cur = a; sol.curName = name;
    if (once) sol.onceLeft = a.getClip().duration - .3;
  };
  Game.prototype.hail = function (sol) { if (!sol || sol.walking || !sol.A.wave) return; sol.back = sol.curName === 'wave' ? sol.back : sol.curName; this.play(sol, 'wave', true); };
  Game.prototype.populate = function () {
    var self = this, P = Math.PI;
    // [man, role, x, z, yaw, clip]
    [['m06-pedro', 'guard', -4.2, W + 1.5, 0], ['m06-joaquin', 'guard', 4.2, W + 1.5, 0],
     ['m06-manuel', 'guard', -2.6, -12.4, 0], ['m06-pedro', 'guard', 2.6, -12.4, 0],
     ['m06-joaquin', 'legionary', -5.8, 7.4, 2.2], ['m06-manuel', 'legionary', -2.3, 7.6, -2.0, 'talk'],
     ['m06-pedro', 'legionary', -13.4, .2, -1.5], ['m06-ramon', 'centurion', 14.4, 5.2, -2.2, 'talk'],
     ['m06-manuel', 'legionary', 13.2, 3.6, .9], ['m06-joaquin', 'legionary', 8.6, -7.2, -1.2],
     ['m06-pedro', 'legionary', -6, -9.6, 1.6]].forEach(function (q) { var s = self.soldier(q[0], q[1], q[2], q[3], q[4], q[5]); if (s) { s.home = [q[2], q[3], q[4], q[5] || 'idle']; self.obst.push([q[2], q[3], .45]); } });
    // a patrol of two walking the via principalis
    var pat = [[-14, -3.6], [14, -3.6]];
    [['m06-manuel', 0], ['m06-joaquin', .9]].forEach(function (q) { var s = self.soldier(q[0], 'legionary', -14, -3.6 + q[1] - .45, P / 2, 'walk'); if (s) { s.walking = true; s.path = pat.map(function (p) { return [p[0], p[1] + q[1] - .45]; }); s.leg = 1; s.patrol = true; } });
  };
  Game.prototype.walkTo = function (sol, dt, tx, tz) {
    var r = sol.root, dx = tx - r.position.x, dz = tz - r.position.z, d = Math.hypot(dx, dz);
    var want = Math.atan2(dx, dz), dy = want - r.rotation.y; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; r.rotation.y += dy * Math.min(1, dt * 4);
    var step = Math.min(d, sol.speed * dt); r.position.x += dx / (d || 1) * step; r.position.z += dz / (d || 1) * step; return d - step;
  };
  Game.prototype.tickSoldiers = function (dt) {
    var self = this;
    (this.soldiers || []).forEach(function (s) {
      if (s.patrol && !self.parade) { var p = s.path[s.leg]; if (self.walkTo(s, dt, p[0], p[1]) < .05) s.leg = 1 - s.leg; }
      if (s.onceLeft != null) { s.onceLeft -= dt; if (s.onceLeft <= 0) { s.onceLeft = null; self.play(s, s.walking ? 'walk' : (s.back || 'idle')); } }
      s.mx.update(dt);
    });
  };

  /* ================================================================== controls */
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
  Game.prototype.blocked = function (nx, nz) {
    var inside = Math.abs(nx) < W - .8 && nz > -W + .8 && nz < W - .8, gate = Math.abs(nx) < 2.6 && nz > W - 1.5, outside = nz > W + 1.6;
    if (!(inside || outside || gate)) return true;
    if (this.obst.some(function (o) { return Math.hypot(o[0] - nx, o[1] - nz) < o[2]; })) return true;
    return this.boxes.some(function (b) { return nx > b[0] && nx < b[1] && nz > b[2] && nz < b[3]; });
  };

  /* ================================================================== the sentences */
  Game.prototype.say = function (img, html) {
    this.luca.querySelector('img').src = this.base + this.cfg.luca + img; this.luca.querySelector('.b').innerHTML = html; this.luca.style.display = html ? '' : 'none';
  };
  Game.prototype.open = function (id) {
    if (!id || this.cardOn || this.parade) return;
    var self = this, S = this.stations[id], s = S.cfg, st = this.state;
    var d = Math.hypot(this.pos.x - s.x, this.pos.z - s.z);
    if (d > 11) { this.say('luca-muestra.png', 'Walk closer to <b>' + esc(s.label) + '</b> first. Use <b>W</b> or the up arrow.'); return; }
    var done = !!st.done[id], c = this.choose; this.cur = id;
    var opts = shuffle([s.ans].concat(Object.keys(s.opts)));
    var gap = done ? '<span class="gap ok">' + esc(s.ans) + '</span>' : '<span class="gap">?</span>';
    var rows = s.forms.rows.map(function (r) { return '<tr><td>' + r[0] + '</td>' + r.slice(1).map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
    c.innerHTML = '<div class="k">' + esc(s.label) + ' · ' + esc(s.noun) + ' (' + esc(s.mean) + ')</div>'
      + '<div class="s" lang="la">' + esc(s.la).replace('___', gap) + '</div><div class="en">' + esc(s.en) + '</div>'
      + '<div class="opts">' + (done ? '' : opts.map(function (o) { return '<button lang="la">' + esc(o) + '</button>'; }).join('')) + '</div>'
      + '<div class="fb' + (done ? ' ok' : '') + '">' + (done ? '✓ ' + esc(s.why) : 'Pick the Latin form that fits the gap.') + '</div>'
      + '<div class="row"><button class="fm">📖 ' + esc(s.forms.btn || 'See all the forms of ' + s.noun) + '</button><button class="cl">Close</button></div>'
      + '<div class="ca-forms"><h4 lang="la">' + esc(s.forms.head) + (s.forms.cols ? '' : ' ' + esc(s.mean)) + '</h4><table><tr>' + (s.forms.cols ? s.forms.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') : '<th></th><th>singular</th><th>plural</th>') + '</tr>' + rows + '</table>' + (s.forms.note ? '<p style="font-size:15px;margin:6px 0 0">' + esc(s.forms.note) + '</p>' : '') + '</div>';
    c.classList.add('on');
    c.querySelector('.fm').onclick = function () { c.querySelector('.ca-forms').classList.toggle('on'); };
    c.querySelector('.cl').onclick = function () { self.closeChoose(); };
    [].forEach.call(c.querySelectorAll('.opts button'), function (b) {
      b.onclick = function () {
        if (b.classList.contains('no') || st.done[id]) return;
        var v = b.textContent, fb = c.querySelector('.fb');
        if (v === s.ans) {
          b.classList.add('yes'); st.done[id] = true; if (!st.tried[id]) st.first[id] = true; self.save();
          self.sfx('fanfare', .9);
          c.querySelector('.gap').outerHTML = '<span class="gap ok">' + esc(s.ans) + '</span>';
          fb.className = 'fb ok'; fb.innerHTML = '✓ ' + esc(s.why) + '<br>' + esc(s.react);
          [].forEach.call(c.querySelectorAll('.opts button'), function (x) { if (x !== b) x.classList.add('no'); });
          self.refresh();
          self.say('luca-bien.png', '<b>Well done!</b> ' + esc(s.react));
          // the soldiers nearby salute
          (self.soldiers || []).forEach(function (sol) { if (Math.hypot(sol.root.position.x - s.x, sol.root.position.z - s.z) < 14) setTimeout(function () { self.hail(sol); }, 300 + Math.random() * 500); });
          var all = self.count() === self.cfg.stations.length;
          setTimeout(function () { if (self.cur !== id) return; self.closeChoose(); self.face(s); S.react(); if (all) setTimeout(function () { self.finale(); }, id === 'aquila' ? 5200 : 3000); }, 1500);
        } else {
          b.classList.add('no'); st.tried[id] = true; self.save(); no();
          fb.className = 'fb'; fb.textContent = s.opts[v] + ' Try again.';
          self.say('luca-piensa.png', (self.cfg.text && s.tip) || 'Look at the job the word does in the sentence. The <b>📖 forms</b> button shows every ending.');
        }
      };
    });
  };
  Game.prototype.face = function (s) {
    var self = this, y0 = this.yaw, dx = s.x - this.pos.x, dz = s.z - this.pos.z, y1 = Math.atan2(-dx, -dz), p0 = this.pitch, d = Math.hypot(dx, dz);
    var aimY = s.id === 'aquila' ? 7.5 : this.stations[s.id].headY * .75, p1 = clamp(Math.atan2(aimY - 1.65, Math.max(d, 4)), -.3, .55);
    while (y1 - y0 > Math.PI) y1 -= 2 * Math.PI; while (y1 - y0 < -Math.PI) y1 += 2 * Math.PI;
    this.tween(.8, function (k) { var e = ease(k); self.yaw = y0 + (y1 - y0) * e; self.pitch = p0 + (p1 - p0) * e; });
  };
  Game.prototype.closeChoose = function () { this.choose.classList.remove('on'); this.cur = null; if (this.st) this.st.focus({ preventScroll: true }); };
  Game.prototype.count = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return st.done[s.id]; }).length; };
  Game.prototype.next = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return !st.done[s.id]; })[0]; };
  Game.prototype.refresh = function () {
    var n = this.count(), N = this.cfg.stations.length, nx = this.next();
    this.progEl.textContent = '🦅 ' + n + ' / ' + N;
    this.objEl.innerHTML = nx ? this.T('obj', 'Walk through <b lang="la">castra</b> (the camp). Click a label to fill its sentence. ') + (n ? 'Next: <b>' + esc(nx.label) + '</b>.' : 'Start with <b>' + esc(nx.label) + '</b>, straight up the road.')
      : '<b>The camp is ready!</b> Every station is done.';
  };
  Game.prototype.intro = function () {
    var self = this, n = this.count();
    this.card('luca-hola.png', this.T('intro', '<h3>Castra Caesaris</h3><p>You stand outside the gate of a Roman camp in Gaul. Eight places in the camp each hold a Latin sentence with a missing <b>4th-declension</b> word.</p>'
      + '<ol><li>Walk with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or the arrow keys. Drag the picture to look around.</li><li>Click a label. Pick the form that fits the gap.</li><li>Get it right and the camp answers: the horn sounds, fires blaze, the golden eagle rises.</li></ol>'
      + '<p>Stuck? Every sentence has a <b>📖 See all the forms</b> button. Wrong picks are fine: you can try again.</p><p><b>Get all eight right on the first try and the legion marches in a triumph for you.</b></p>'),
      n ? 'Keep going (' + n + ' of 8 done)' : 'Enter the camp', function () {
      self.say('luca-hola.png', 'Hello! I am Luca. Walk in through the gate, straight ahead, into the <b lang="la">castra</b>.'); self.startAmb(); ctx();
    });
  };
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
  Game.prototype.finale = function () {
    var self = this, st = this.state, first = Object.keys(st.first).length;
    st.finished = true; this.save();
    try { this.root.dispatchEvent(new CustomEvent('mw-game', { bubbles: true, detail: { game: 'castra', first: first, of: 8 } })); } catch (e) {}
    if (first === 8) { this.triumph(false); return; }
    this.sfx('victory', .9); this.confetti(80, ['#9e1b1b', '#d9a930', '#f3efe2', '#2f6f73']);
    (this.soldiers || []).forEach(function (s, i) { setTimeout(function () { self.hail(s); }, i * 120); });
    this.card('luca-eureka.png', this.T('done', '<h3>The camp is ready!</h3><p>You chose all eight 4th-declension forms, <b>' + first + ' of 8</b> on the first try. The legion salutes you!</p>'
      + '<p><b>Want a Roman triumph?</b> Get all eight right on the first try and the whole legion marches through the camp behind the golden eagle. Press <b>Start over</b> to try for 8 of 8.</p>').replace('{first}', first),
      'Start over for the triumph', function () { self.bReset.onclick(); }, 'Keep exploring the camp');
  };

  /* ================================================================== the triumph: the legion marches in behind the eagle */
  Game.prototype.triumph = function (preview) {
    if (this.parade || !this.people) return;
    var self = this; this.closeChoose();
    [].forEach.call(this.st.querySelectorAll('.ca-card'), function (e) { e.remove(); }); this.cardOn = false;
    if (this.amb) this.amb.pause();
    this.music = this.sfx('triumph', .95); this.marchA = this.sfx('march', .35); if (this.marchA) this.marchA.loop = true;
    this.say('luca-eureka.png', '<b>Eight of eight on the first try!</b> The legion marches in your honor.');
    this.objEl.style.display = this.helpEl.style.display = 'none';
    var ban = h('div', 'ca-banner', 'A Roman Triumph<small>8 of 8 on the first try</small>', this.st);
    var skip = h('button', 'ca-skip', 'Skip ▶', this.st);
    // if the eagle at the shrine has not risen yet (teacher preview), raise it now
    var aq = this.stations.aquila; if (aq && !aq.risen) aq.react(true);
    // the column: the centurion, the eagle-bearer, the horn-player, then 4 ranks of 4 legionaries; they start outside the gate
    var col = [], z0 = W + 9, men = ['m06-pedro', 'm06-joaquin', 'm06-manuel'];
    function add(k, role, x, z) { var s = self.soldier(k, role, x, z, Math.PI, 'walk'); if (s) { s.walking = true; s.parade = true; col.push(s); } return s; }
    add('m06-ramon', 'centurion', 0, z0);
    add('m06-pedro', 'aquilifer', 0, z0 + 2.2);
    add('m06-joaquin', 'cornicen', 0, z0 + 4.0);
    for (var r = 0; r < 4; r++) for (var f = 0; f < 4; f++) add(men[(r + f) % 3], 'legionary', -1.65 + f * 1.1, z0 + 6.2 + r * 1.5);
    col.forEach(function (s) { s.target = s.root.position.z - (z0 + 5.5); });   // where each one halts: the leader just short of the eagle's shrine
    // the camp's own soldiers line the road and hail the eagle as it passes
    var lineUp = [[-3.4, 15], [3.4, 15], [-3.4, 9], [3.4, 9], [-3.4, 3], [3.4, 3], [-3.4, -1], [3.4, -1], [-3.4, -8], [3.4, -8], [-4.5, 11], [4.5, 11], [-4.5, 5]];
    (this.soldiers || []).filter(function (s) { return !s.parade; }).forEach(function (s, i) {
      var p = lineUp[i % lineUp.length]; s.saved = { x: s.root.position.x, z: s.root.position.z, y: s.root.rotation.y, walking: s.walking, patrol: s.patrol };
      s.patrol = false; s.walking = false; s.root.position.set(p[0], 0, p[1]); s.root.rotation.y = p[0] < 0 ? Math.PI / 2 : -Math.PI / 2; s.liner = true; self.play(s, 'idle');
    });
    // rose petals
    var N = 700, pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3), pc = new Float32Array(N * 3), palette = [[.85, .12, .15], [.95, .45, .55], [1, .85, .35], [.98, .7, .75]];
    for (var i = 0; i < N; i++) { pp[i * 3] = (Math.random() - .5) * 12; pp[i * 3 + 1] = Math.random() * 14; pp[i * 3 + 2] = W + 6 - Math.random() * 40; var c = palette[i % 4]; pc[i * 3] = c[0]; pc[i * 3 + 1] = c[1]; pc[i * 3 + 2] = c[2]; }
    pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('color', new THREE.BufferAttribute(pc, 3));
    var petals = new THREE.Points(pg, new THREE.PointsMaterial({ size: .09, vertexColors: true, transparent: true, opacity: .95 })); this.S.add(petals);
    this.parade = { t: 0, col: col, petals: petals, ban: ban, skip: skip, preview: preview, saved: { pos: this.pos.clone(), yaw: this.yaw, pitch: this.pitch } };
    skip.onclick = function () { self.endTriumph(); };
  };
  Game.prototype.tickParade = function (dt) {
    var P = this.parade, self = this; P.t += dt; var t = P.t, halted = 0;
    P.col.forEach(function (s) {
      if (s.walking) { var z = s.root.position.z - s.speed * dt; if (z <= s.target) { z = s.target; s.walking = false; self.play(s, 'idle'); } s.root.position.z = z; s.root.rotation.y = Math.PI; }
      else halted++;
    });
    // the soldiers lining the road hail the eagle as it comes level with them
    var eagleZ = P.col[1] ? P.col[1].root.position.z : 0;
    (this.soldiers || []).forEach(function (s) { if (s.liner && !s.hailed && Math.abs(s.root.position.z - eagleZ) < 2.5) { s.hailed = true; self.hail(s); } });
    // petals drift down
    var pa = P.petals.geometry.attributes.position;
    for (var i = 0; i < pa.count; i++) { var y = pa.getY(i) - dt * (.7 + (i % 5) * .12); if (y < 0) y += 14; pa.setY(i, y); pa.setX(i, pa.getX(i) + Math.sin(t * 1.3 + i) * dt * .3); }
    pa.needsUpdate = true;
    // camera: 1) at the gate as the column enters; 2) beside the road tracking the eagle; 3) high above, looking down the road at the halted legion
    var cam = this.cam, lead = P.col[1] ? P.col[1].root.position : new THREE.Vector3(0, 0, 0);
    if (t < 9) { cam.position.set(1.2, 3.4, 9.5); cam.lookAt(lead.x, 1.9, Math.min(lead.z, W + 6)); }   // up the road, looking back through the open gate
    else if (t < 26) { cam.position.set(4.6, 2.3, lead.z - 4.5 + (t - 9) * .05); cam.lookAt(lead.x - .5, 2.6, lead.z + 1.2); }
    else if (!P.halt || t < P.halt + 1.5) { var k = ease(clamp((t - 26) / 4, 0, 1)); cam.position.set(4.6 - 11.6 * k, 2.3 + 1.5 * k, lead.z - 4.3 + (-12.5 - lead.z + 4.3) * k); cam.lookAt(0, 1.8, lead.z + 1.2 + (1 - lead.z - 1.2) * k); }
    else { var k2 = ease(clamp((t - P.halt - 1.5) / 4.5, 0, 1)); cam.position.set(-7 + 7 * k2, 3.8 - 1.4 * k2, -12.5 + 21 * k2); cam.lookAt(0, 2 + 7.5 * k2, 1 - 10 * k2); }
    if (halted === P.col.length && !P.halt) {
      P.halt = t; this.sfx('victory', .9); this.confetti(120, ['#9e1b1b', '#d9a930', '#f3efe2', '#ffd76a']);
      P.col.forEach(function (s, j) { if (s.role !== 'aquilifer') setTimeout(function () { self.hail(s); }, j * 60); });
      P.ban.innerHTML = 'Glory to the Legion!<small>The eagle stands before the general\'s tent</small>';
    }
    if (P.halt && t > P.halt + 8) this.endTriumph();
  };
  Game.prototype.endTriumph = function () {
    var P = this.parade, self = this; if (!P) return; this.parade = null;
    if (this.music) this.music.pause(); if (this.marchA) this.marchA.pause();
    P.ban.remove(); P.skip.remove(); this.S.remove(P.petals);
    // the column stays in front of the praetorium (halted, at ease); the camp's soldiers go back to their places
    P.col.forEach(function (s) { if (s.walking) { s.root.position.z = s.target; s.walking = false; } self.play(s, 'idle'); });
    (this.soldiers || []).forEach(function (s) { if (s.saved) { s.root.position.set(s.saved.x, 0, s.saved.z); s.root.rotation.y = s.saved.y; s.walking = s.saved.walking; s.patrol = s.saved.patrol; s.saved = null; s.liner = s.hailed = false; self.play(s, s.walking ? 'walk' : (s.home ? s.home[3] : 'idle')); } });
    this.pos.set(0, 1.65, -2); this.yaw = 0; this.pitch = .08;
    this.objEl.style.display = this.helpEl.style.display = ''; this.startAmb();
    var first = Object.keys(this.state.first).length;
    this.card('luca-eureka.png', this.T('parade', '<h3>A Roman triumph!</h3><p>' + (P.preview ? 'This is the triumph students earn with 8 of 8 on the first try.' : 'All eight 4th-declension forms right on the first try: <b>8 of 8</b>. The legion marched behind the golden eagle in your honor.') + '</p>'
      + '<p>The legion is drawn up before the general\'s tent. Walk around the camp as long as you like.</p>'), 'Back to the camp', null, 'See the triumph again', function () { self.clearColumn(); self.triumph(P.preview); });
  };
  Game.prototype.clearColumn = function () {
    var self = this; this.soldiers = (this.soldiers || []).filter(function (s) { if (s.parade) { self.S.remove(s.root); return false; } return true; });
  };

  /* ================================================================== every frame */
  Game.prototype.frame = function () {
    var dt = Math.min(this.clock.getDelta(), .05), K = this.keys, self = this; this.t += dt;
    if (!this.parade) {
      var turn = (K.a || K.arrowleft ? 1 : 0) - (K.d || K.arrowright ? 1 : 0), go = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0);
      if (this.choose.classList.contains('on') || this.cardOn) { turn = go = 0; }
      this.yaw += turn * 1.6 * dt;
      if (go) {
        var nx = this.pos.x - Math.sin(this.yaw) * go * 3.4 * dt, nz = this.pos.z - Math.cos(this.yaw) * go * 3.4 * dt;
        if (!this.blocked(nx, nz)) { this.pos.x = clamp(nx, -60, 60); this.pos.z = clamp(nz, -W + .8, 60); }
        else if (!this.blocked(nx, this.pos.z)) this.pos.x = nx; else if (!this.blocked(this.pos.x, nz)) this.pos.z = nz;
      }
      this.cam.position.copy(this.pos); this.cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    } else this.tickParade(dt);
    (this.tweens || []).forEach(function (tw) { tw.t += dt; var k = Math.min(1, tw.t / tw.dur); tw.fn(k); if (k >= 1) { tw.done = true; if (tw.end) tw.end(); } });
    this.tweens = (this.tweens || []).filter(function (tw) { return !tw.done; });
    this.anims.forEach(function (f) { f(self.t); });
    this.tickSoldiers(dt);
    this.fires.forEach(function (F, i) {
      F.on += (F.goal - F.on) * Math.min(1, dt * 2.5);
      var fl = 1 + Math.sin(self.t * 13 + i) * .08 + Math.sin(self.t * 7.3 + i * 2) * .06;
      F.g.scale.set(Math.max(.001, F.on), Math.max(.001, F.on * fl), Math.max(.001, F.on)); F.L.intensity = F.on * 6 * F.size * fl;
    });
    var hv = this.parade ? null : this.pick(this.mouse); this.cv.classList.toggle('hot', !!hv);
    var w = this.st.clientWidth, hh = this.st.clientHeight, st = this.state, nxt = this.next(), pos = this.cam.position;
    Object.keys(this.stations).forEach(function (k) {
      var S = self.stations[k], L = S.label, v = S.g.position.clone().setY(Math.min(S.headY, 12) + .3).project(self.cam);
      var d = Math.hypot(pos.x - S.cfg.x, pos.z - S.cfg.z), isNext = !!(nxt && nxt.id === k);
      if (self.parade || v.z > 1 || Math.abs(v.x) > 1.2 || (d > 16 && !isNext)) { L.style.display = 'none'; return; }
      L.style.display = ''; L.style.left = ((v.x + 1) / 2 * w) + 'px'; L.style.top = ((1 - v.y) / 2 * hh) + 'px';
      var html = (st.done[k] ? '✓ ' : '') + '<span lang="la">' + esc(S.cfg.noun) + '</span><i>' + esc(S.cfg.label) + '</i>';
      if (L._h !== html) { L.innerHTML = html; L._h = html; }
      L.classList.toggle('ok', !!st.done[k]); L.classList.toggle('hover', hv === k); L.classList.toggle('next', isNext);
    });
    this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt;
    if (this.fpsT > 4) { var fps = this.fpsN / this.fpsT; this.fps = fps; this.fpsN = this.fpsT = 0; if (fps < 35 && !this.lowQ) { this.lowQ = true; this.r.setPixelRatio(1); this.resize(); } }
    this.r.render(this.S, this.cam);
  };

  /* three.js + the glTF loader, once per page */
  var waiting = null;
  function script(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function load(cb) {
    if (THREE && THREE.GLTFLoader && AQ) { cb(true); return; }
    if (waiting) { waiting.push(cb); return; } waiting = [cb];
    (window.THREE ? Promise.resolve() : script(DIR + 'three.min.js')).then(function () { THREE = window.THREE; return THREE.GLTFLoader ? null : script(DIR + 'gltf-loader.js'); })
      .then(function () { return new Promise(function (res) { new THREE.GLTFLoader().load(DIR + 'castra/aquila.glb', function (g) { AQ = g.scene; AQ.traverse(function (o) { var c = o.isMesh && o.geometry.attributes.color; if (c) { for (var i = 0; i < c.array.length; i++) if (c.itemSize === 3 || i % c.itemSize < 3) { var v = c.array[i] / (c.normalized ? (c.array instanceof Uint16Array ? 65535 : 255) : 1); v = .42 + .58 * v; c.array[i] = c.normalized ? v * (c.array instanceof Uint16Array ? 65535 : 255) : v; } c.needsUpdate = true; } }); res(); }, undefined, function () { res(); }); }); })
      .then(function () { var w = waiting; waiting = null; w.forEach(function (f) { try { f(!!(THREE && THREE.GLTFLoader)); } catch (e) { if (window.console) console.error('castra', e); } }); })
      .catch(function () { var w = waiting || []; waiting = null; w.forEach(function (f) { f(false); }); });
  }
  function init() {
    [].forEach.call(document.querySelectorAll('.castra'), function (el) {
      if (el._ca) return;
      var base = el.getAttribute('data-base') || ''; if (base && !/\/$/.test(base)) base += '/';
      el._ca = new Game(el, el.getAttribute('data-cfg') || 'games/castra-m01.json', base);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
