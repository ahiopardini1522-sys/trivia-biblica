/* Trivia Bíblica · núcleo 3D (Three.js r160, local en vendor/: funciona sin internet).
   Una sola escena que se reutiliza: ruleta, tarjeta de pregunta y tablero.
   La lógica de preguntas y puntajes no vive acá: esto solo dibuja. */
import * as THREE from './vendor/three.module.js';

const NAVY = 0x0b1548, GOLD = 0xf2b01e;
const cssHex = (h) => '#' + h.toString(16).padStart(6, '0');
const disposeTree = (root) => root.traverse((o) => {
  if (o.geometry) o.geometry.dispose();
  const ms = Array.isArray(o.material) ? o.material : [o.material];
  ms.forEach((m) => { if (!m) return; if (m.map) m.map.dispose(); m.dispose(); });
});
function textCanvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function wrapLines(ctx, text, maxW, maxLines) {
  const words = String(text).split(/\s+/), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line);
  if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] += '…'; }
  return lines;
}

export class TriviaScene3D {
  constructor(container) {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0b1020, 0.035);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene.add(new THREE.AmbientLight(0xdbeafe, 0.65));
    const dir = new THREE.DirectionalLight(0xfff3c4, 1.6); dir.position.set(5, 9, 6); this.scene.add(dir);
    const rim = new THREE.DirectionalLight(0x6f8cff, 0.6); rim.position.set(-6, 3, -4); this.scene.add(rim);
    this.clock = new THREE.Clock();
    this.wheelGroup = this.cardGroup = this.boardGroup = null;
    this.spinning = false; this.anims = new Set(); this.rafId = 0; this.lost = false;
    this._onResize = () => this.resize();
    this._onContextLost = (ev) => { ev.preventDefault(); this.lost = true; this.pause(); if (this.onContextLost) this.onContextLost(); };
    window.addEventListener('resize', this._onResize);
    this.renderer.domElement.addEventListener('webglcontextlost', this._onContextLost, false);
    if (container) this.attach(container);
  }
  /* mueve el lienzo a otro contenedor (la escena es una sola para toda la app) */
  attach(container) {
    this.container = container;
    if (this.renderer.domElement.parentNode !== container) { container.innerHTML = ''; container.appendChild(this.renderer.domElement); }
    if (this._ro) this._ro.disconnect();
    if (window.ResizeObserver) { this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(container); }
    this.resize(); this.resume();
  }
  resize() {
    if (!this.container) return;
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    if (this._fit) this._fit();
    /* la niebla se ajusta a la distancia de la cámara, así no tapa los objetos lejanos */
    this.scene.fog.density = 0.035 * Math.min(1, 9 / Math.max(1, this.camera.position.length()));
  }
  pause() { cancelAnimationFrame(this.rafId); this.rafId = 0; }
  resume() { if (!this.rafId && !this.lost) { this.clock.getDelta(); this._loop(); } }
  _anim(dur, step, done) { /* animación con easing cúbico */
    const a = { t0: performance.now(), dur, step, done }; this.anims.add(a); return a;
  }
  _loop() {
    this.rafId = requestAnimationFrame(() => this._loop());
    const dt = Math.min(0.05, this.clock.getDelta()), now = performance.now();
    for (const a of [...this.anims]) {
      const t = Math.min(1, (now - a.t0) / a.dur); a.step(1 - Math.pow(1 - t, 3), t);
      if (t >= 1) { this.anims.delete(a); if (a.done) a.done(); }
    }
    if (this.wheelGroup && !this.spinning) this.wheelGroup.rotation.y += dt * 0.12;
    if (this.boardGroup && this.boardMode !== 'tower') this.boardGroup.children.forEach((c, i) => { if (!c.userData.matched) c.children[1].position.y = 0.24 + Math.sin(now / 600 + i) * 0.015; });
    this.renderer.render(this.scene, this.camera);
  }

  /* ---------- ruleta ---------- segments: [{e:'🪙', lb:'50', c:'#hex'}] o un número */
  createWheel3D(segments = 6) {
    if (this.wheelGroup) { this.scene.remove(this.wheelGroup); disposeTree(this.wheelGroup); }
    const segs = typeof segments === 'number' ? Array.from({ length: segments }, (_, i) => ({ e: String(i + 1) })) : segments;
    const n = segs.length, A = (Math.PI * 2) / n, S = 1024;
    const tex = textCanvas(S, S, (g) => {
      const R = S / 2;
      for (let i = 0; i < n; i++) {
        const a0 = -Math.PI / 2 + i * A, a1 = a0 + A, s = segs[i];
        const grd = g.createRadialGradient(R, R, 40, R, R, R);
        grd.addColorStop(0, i % 2 ? '#2a4bb0' : '#1c3384'); grd.addColorStop(1, i % 2 ? '#12226a' : '#0a1648');
        g.beginPath(); g.moveTo(R, R); g.arc(R, R, R - 4, a0, a1); g.closePath(); g.fillStyle = grd; g.fill();
        if (s.c) { g.beginPath(); g.arc(R, R, R - 4, a0, a1); g.arc(R, R, R - 90, a1, a0, true); g.closePath(); g.fillStyle = s.c; g.fill(); }
        g.strokeStyle = '#f6cf6a'; g.lineWidth = 8; g.beginPath(); g.moveTo(R, R); g.lineTo(R + (R - 4) * Math.cos(a0), R + (R - 4) * Math.sin(a0)); g.stroke();
        g.save(); g.translate(R, R); g.rotate(a0 + A / 2 + Math.PI / 2);
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.font = `${n > 6 ? 84 : 110}px "Noto Color Emoji","Apple Color Emoji",sans-serif`; g.fillText(s.e || '', 0, -R * 0.68);
        if (s.lb) { g.font = 'bold 46px Poppins, sans-serif'; g.fillStyle = '#ffe7a3'; g.strokeStyle = '#0a1448'; g.lineWidth = 8; g.strokeText(s.lb, 0, -R * 0.42); g.fillText(s.lb, 0, -R * 0.42); }
        g.restore();
      }
    });
    const group = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.32, metalness: 0.45, emissive: 0x6a4300, emissiveIntensity: 0.55 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.4, 0.5, 64), [gold, gold, new THREE.MeshStandardMaterial({ color: NAVY })]);
    const face = new THREE.Mesh(new THREE.CircleGeometry(3.05, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.15 }));
    face.rotation.x = -Math.PI / 2; face.position.y = 0.26;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.35, 40), gold); hub.position.y = 0.4;
    const cross = new THREE.Group();
    const cm = new THREE.MeshStandardMaterial({ color: 0xfff4cf, roughness: 0.3, metalness: 0.3 });
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.6), cm), h = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.12), cm);
    h.position.z = -0.08; cross.add(v, h); cross.position.y = 0.62; cross.rotation.x = 0;
    group.add(body, face, hub, cross);
    for (let i = 0; i < 24; i++) { /* foquitos del borde */
      const a = (i / 24) * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xfff6cc : 0xffd75e }));
      b.position.set(Math.cos(a) * 3.2, 0.3, Math.sin(a) * 3.2); group.add(b);
    }
    this.wheelGroup = group; this.wheelSegs = n; this.scene.add(group);
    if (!this.pointer) { /* flecha fija adelante (hacia la cámara) */
      const p = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.8, 4), gold.clone());
      p.rotation.x = -Math.PI / 2; p.position.set(0, 0.75, 3.55); this.pointer = p;
    }
    this.scene.add(this.pointer);
    this._fit = () => { /* que entre la rueda entera, también en pantallas angostas */
      const t = Math.tan((this.camera.fov * Math.PI) / 360), need = 4.1;
      const d = Math.max(need / t, need / (t * this.camera.aspect)) * 1.05;
      this.camera.position.set(0, d * 0.82, d * 0.57); this.camera.lookAt(0, 0, 0.35); };
    this._fit(); this.resize();
  }
  /* gira hasta que targetIndex quede bajo la flecha; el resultado ya viene decidido de afuera */
  spinWheel(targetIndex, segments, onDone) {
    const n = segments || this.wheelSegs || 6;
    if (!this.wheelGroup) this.createWheel3D(n);
    const A = (Math.PI * 2) / n, g = this.wheelGroup, start = g.rotation.y;
    const want = (targetIndex + 0.5) * A - Math.PI + (Math.random() - 0.5) * A * 0.5;
    const delta = ((want - start) % (Math.PI * 2) + Math.PI * 4) % (Math.PI * 2);
    const end = start + Math.PI * 8 + delta, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.spinning = true; let last = -1;
    this._anim(reduced ? 700 : 4200, (e) => {
      g.rotation.y = start + (end - start) * e;
      const k = Math.floor((g.rotation.y - start) / A);
      if (k !== last) { last = k; if (this.pointer) this.pointer.rotation.z = 0.25; if (this.onTick) this.onTick(); }
      else if (this.pointer) this.pointer.rotation.z *= 0.8;
    }, () => { this.spinning = false; if (this.pointer) this.pointer.rotation.z = 0; if (onDone) onDone(); });
  }
  clearWheel3D() {
    if (this.wheelGroup) { this.scene.remove(this.wheelGroup); disposeTree(this.wheelGroup); this.wheelGroup = null; }
    if (this.pointer) this.scene.remove(this.pointer);
  }
  pulseFeedback(isCorrect) {
    const light = new THREE.PointLight(isCorrect ? 0x22c55e : 0xef4444, 6, 12);
    light.position.set(0, 2.5, 2); this.scene.add(light);
    this._anim(420, (e) => { light.intensity = 6 * (1 - e); }, () => { this.scene.remove(light); light.dispose(); });
    if (this.cardGroup && !isCorrect) { const g = this.cardGroup, x0 = g.position.x; this._anim(380, (e, t) => { g.position.x = x0 + Math.sin(t * Math.PI * 6) * 0.12 * (1 - t); }); }
  }

  /* ---------- tarjeta de pregunta ---------- */
  createQuestionCard3D(title = 'Pregunta', accentHex = GOLD) {
    this.clearCard3D();
    const group = new THREE.Group(), acc = cssHex(accentHex);
    const edge = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.35, metalness: 0.7 });
    const back = new THREE.MeshStandardMaterial({ map: textCanvas(512, 320, (g, w, h) => {
      g.fillStyle = '#0a1548'; g.fillRect(0, 0, w, h); g.strokeStyle = acc; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = acc; g.fillRect(w / 2 - 12, 70, 24, 180); g.fillRect(w / 2 - 60, 120, 120, 24);
    }), roughness: 0.5, metalness: 0.3 });
    const front = new THREE.MeshStandardMaterial({ map: textCanvas(1024, 640, (g, w, h) => {
      const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#1b2e7a'); grd.addColorStop(1, '#0a1548');
      g.fillStyle = grd; g.fillRect(0, 0, w, h); g.strokeStyle = acc; g.lineWidth = 14; g.strokeRect(24, 24, w - 48, h - 48);
      g.fillStyle = '#f8fafc'; g.font = 'bold 66px Lora, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const lines = wrapLines(g, title, 880, 6), y0 = h / 2 - ((lines.length - 1) * 84) / 2;
      lines.forEach((l, i) => g.fillText(l, w / 2, y0 + i * 84));
    }), roughness: 0.4, metalness: 0.1 });
    /* caja con grosor: lados dorados, frente con el texto y dorso con la cruz */
    group.add(new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 0.16), [edge, edge, edge, edge, front, back]));
    group.rotation.y = Math.PI; this.cardGroup = group; this.scene.add(group);
    this._fit = () => { const t = Math.tan((this.camera.fov * Math.PI) / 360), d = Math.max(1.6 / t, 2.45 / (t * this.camera.aspect)); this.camera.position.set(0, 0.3, d); this.camera.lookAt(0, 0, 0); };
    this._fit(); this.resize();
  }
  flipCard3D(toFront = true, onDone) {
    if (!this.cardGroup) { if (onDone) onDone(); return; }
    const g = this.cardGroup, s = g.rotation.y, t = toFront ? 0 : Math.PI;
    this._anim(650, (e, x) => { g.rotation.y = s + (t - s) * e; g.position.y = Math.sin(x * Math.PI) * 0.35; }, onDone);
  }
  clearCard3D() { if (!this.cardGroup) return; this.scene.remove(this.cardGroup); disposeTree(this.cardGroup); this.cardGroup = null; }

  /* ---------- tablero: 'memory' (cuadrícula) o 'timeline' (fila) ---------- items: [{id, label, color}] */
  /* mode: 'memory' (boca abajo hasta revelar), 'timeline' (fila con la cara a la vista) o 'grid' (cuadrícula con la cara a la vista).
     opt.cols fija las columnas; item.y baja o sube una ficha (por ejemplo, un pozo cavado). */
  createBoard3D(items = [], mode = 'memory', opt = {}) {
    this.clearBoard3D();
    const group = new THREE.Group(), count = items.length, faceUp = mode !== 'memory';
    const cols = opt.cols ? opt.cols : mode === 'timeline' ? count : this.camera.aspect < 0.85 ? (count <= 12 ? 3 : 4) : Math.min(5, Math.max(2, Math.ceil(Math.sqrt(count)))), rows = mode === 'timeline' ? 1 : Math.ceil(count / cols);
    const sx = mode === 'timeline' ? 2.4 : 2.15, sz = mode === 'grid' && opt.flat ? 2.15 : 2.45;
    const pedGeo = new THREE.BoxGeometry(1.75, 0.35, 2.05), faceGeo = new THREE.BoxGeometry(1.55, 0.14, 1.85);
    const backTex = textCanvas(256, 300, (g, w, h) => { g.fillStyle = '#14246a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c94c'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#f2c94c'; g.fillRect(w / 2 - 9, 80, 18, 140); g.fillRect(w / 2 - 45, 120, 90, 18); });
    this._backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.4, metalness: 0.2 });
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.3 });
    const sideMat = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.32, metalness: 0.45, emissive: 0x5a3a00, emissiveIntensity: 0.5 });
    items.forEach((item, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const tile = new THREE.Group();
      tile.position.set(col * sx - (cols - 1) * sx * 0.5, item.y || 0, row * sz - (rows - 1) * sz * 0.5);
      const frontTex = textCanvas(256, 300, (g, w, h) => {
        g.fillStyle = item.color || '#fff8e6'; g.fillRect(0, 0, w, h); g.strokeStyle = item.edge || '#a86d07'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
        if (item.num) { g.fillStyle = '#a86d07'; g.font = 'bold 40px Poppins, sans-serif'; g.textAlign = 'left'; g.fillText(item.num, 22, 52); }
        g.fillStyle = item.ink || '#1a1206'; const L = String(item.label || ''); let fs = /^\p{Extended_Pictographic}/u.test(L) && L.length <= 3 ? 120 : L.length > 28 ? 34 : 44; g.font = `bold ${fs}px Poppins, sans-serif`;
        const longest = Math.max(0, ...L.split(/\s+/).map((wd) => g.measureText(wd).width)); /* que ninguna palabra larga se salga de la ficha */
        if (longest > 224) { fs = Math.max(20, Math.floor(fs * 224 / longest)); g.font = `bold ${fs}px Poppins, sans-serif`; } g.textAlign = 'center'; g.textBaseline = 'middle';
        const ls = wrapLines(g, item.label || '', 224, 6), y0 = h / 2 - ((ls.length - 1) * fs * 1.15) / 2; ls.forEach((l, k) => g.fillText(l, w / 2, y0 + k * fs * 1.15));
      });
      const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.45 });
      const ped = new THREE.Mesh(pedGeo, item.ped ? new THREE.MeshStandardMaterial({ color: item.ped, roughness: 0.8 }) : pedMat);
      const top = new THREE.Mesh(faceGeo, [sideMat, sideMat, faceUp ? frontMat : this._backMat, sideMat, sideMat, sideMat]);
      top.position.y = 0.24; tile.add(ped, top);
      tile.userData = { index: i, id: item.id ?? i, matched: false, revealed: faceUp, frontMat };
      group.add(tile);
    });
    this.boardGroup = group; this.boardMode = mode; this.scene.add(group);
    this._fit = () => {
      const W = cols * sx, H = rows * sz, a = this.camera.aspect, fov = (this.camera.fov * Math.PI) / 180;
      const dist = Math.max(H / (2 * Math.tan(fov / 2)), W / (2 * Math.tan(fov / 2) * a)) * 1.02 + 0.6;
      this.camera.position.set(0, dist * 0.94, dist * 0.34); this.camera.lookAt(0, 0, 0.1);
    };
    this._fit(); this.resize();
  }
  pickBoardTile(clientX, clientY) {
    if (!this.boardGroup) return null;
    const r = this.renderer.domElement.getBoundingClientRect();
    const ptr = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ptr, this.camera);
    for (const hit of ray.intersectObjects(this.boardGroup.children, true)) {
      let c = hit.object; while (c && c.parent !== this.boardGroup) c = c.parent;
      if (c && c.userData) return c;
    }
    return null;
  }
  /* pinta una ficha de verde (bien) o rojo (mal) */
  markTile3D(tile, ok) { if (!tile) return; tile.userData.frontMat.emissive.setHex(ok ? 0x0b5d2b : 0x6d0f16);
    tile.children[0].material = new THREE.MeshStandardMaterial({ color: ok ? 0x22a869 : 0xd23f45, roughness: 0.5, emissive: ok ? 0x0b5d2b : 0x5a0a10, emissiveIntensity: 0.6 }); /* el pedestal se pinta de verde o rojo */ const y0 = tile.position.y; this._anim(420, (e, t) => { tile.position.y = y0 + Math.sin(t * Math.PI) * 0.4; }); }
  /* torre de pisos apilados: items de abajo hacia arriba [{label, color, ink, lock, glow}] */
  createTower3D(items = []) {
    this.clearBoard3D();
    const group = new THREE.Group(), n = items.length, H = 0.78;
    const goldM = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.32, metalness: 0.45, emissive: 0x5a3a00, emissiveIntensity: 0.5 });
    items.forEach((it, i) => {
      const tile = new THREE.Group(), w = 3.4 - i * 0.17, d = 2.2 - i * 0.08;
      const tex = textCanvas(512, 128, (g, W, Hh) => {
        g.fillStyle = it.color || '#14246a'; g.fillRect(0, 0, W, Hh); g.strokeStyle = '#f2c94c'; g.lineWidth = 8; g.strokeRect(6, 6, W - 12, Hh - 12);
        for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(40 + k * 92, 30, 30, 50); }
        g.fillStyle = it.ink || '#fff3c4'; g.font = 'bold 54px Poppins, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 8; g.strokeText(it.label || '', W / 2, Hh / 2 + 4); g.fillText(it.label || '', W / 2, Hh / 2 + 4);
      });
      const front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: it.glow ? 0x5a4200 : 0x000000 });
      const side = new THREE.MeshStandardMaterial({ color: it.lock ? 0x1a2448 : (it.side || 0x2a4bb0), roughness: 0.6 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), [side, side, side, side, front, side]);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.08, d + 0.16), goldM);
      rim.position.y = H / 2; tile.add(body, rim); tile.position.y = i * (H + 0.08);
      tile.userData = { index: i, id: i, matched: false, revealed: true, frontMat: front };
      if (it.glow) this._anim(1e9, () => { front.emissiveIntensity = 0.6 + Math.sin(performance.now() / 300) * 0.4; });
      group.add(tile);
    });
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 4), goldM); top.position.y = n * (H + 0.08) + 0.2; top.rotation.y = Math.PI / 4; group.add(top);
    group.position.y = -(n * (H + 0.08)) / 2; group.rotation.y = -0.35;
    this.boardGroup = group; this.boardMode = 'tower'; this.scene.add(group);
    this._fit = () => { const t = Math.tan((this.camera.fov * Math.PI) / 360), h = n * (H + 0.08) / 2 + 1, d = Math.max(h / t, 2.4 / (t * this.camera.aspect)) * 1.05;
      this.camera.position.set(0, 1.2, d); this.camera.lookAt(0, 0, 0); };
    this._fit(); this.resize();
  }
  tileAt(index) { return this.boardGroup ? this.boardGroup.children[index] || null : null; }
  setTileState3D(tile, { revealed = false, matched = false } = {}) {
    if (!tile) return;
    const was = tile.userData.revealed || tile.userData.matched, now = revealed || matched, top = tile.children[1];
    tile.userData.revealed = revealed; tile.userData.matched = matched;
    const mats = top.material, y1 = matched ? 0.55 : revealed ? 0.35 : 0, y0 = tile.position.y;
    if (was !== now) { /* da vuelta la tarjeta: a mitad del giro cambia la cara */
      let swapped = false;
      this._anim(360, (e, t) => { top.scale.x = Math.max(0.02, Math.abs(Math.cos(Math.PI * t))); tile.position.y = y0 + (y1 - y0) * e;
        if (!swapped && t >= 0.5) { swapped = true; mats[2] = now ? tile.userData.frontMat : this._backMat; } }, () => { top.scale.x = 1; mats[2] = now ? tile.userData.frontMat : this._backMat; });
    } else tile.position.y = y1;
    tile.userData.frontMat.emissive.setHex(matched ? 0x0b3d22 : 0x000000);
  }
  clearBoard3D() {
    if (!this.boardGroup) return;
    this.anims.forEach((a) => { if (a.dur >= 1e9) this.anims.delete(a); }); /* brillos que duraban «para siempre» */
    this.scene.remove(this.boardGroup);
    this.boardGroup.children.forEach((t) => { if (t.userData.frontMat) { t.userData.frontMat.map.dispose(); t.userData.frontMat.dispose(); } });
    disposeTree(this.boardGroup); this.boardGroup = null;
    if (this._backMat) { this._backMat.map.dispose(); this._backMat.dispose(); this._backMat = null; }
  }
  dispose() {
    this.pause(); this.anims.clear();
    window.removeEventListener('resize', this._onResize);
    this.renderer.domElement.removeEventListener('webglcontextlost', this._onContextLost);
    if (this._ro) this._ro.disconnect();
    this.clearCard3D(); this.clearBoard3D(); this.clearWheel3D();
    if (this.pointer) { disposeTree(this.pointer); this.pointer = null; }
    this.renderer.dispose(); this.renderer.domElement.remove();
  }
}
window.Trivia3D = { TriviaScene3D, REVISION: THREE.REVISION };
window.dispatchEvent(new Event('trivia3d-listo'));
