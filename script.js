const $ = id => document.getElementById(id);
const colors = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f472b6'];
for (let i = 0; i < 18; i++) { const b = document.createElement('span'); b.className = 'bulb'; b.style.cssText = `background:${colors[i % 5]};box-shadow:0 0 12px ${colors[i % 5]};animation-delay:${i % 5 * .25}s`; $('lights').append(b) }

$('form').onsubmit = e => {
  e.preventDefault();
  const name = $('name').value.trim(), wish = $('wish').value.trim(), deed = $('deed').value.trim();
  if (!name || !wish) { $('form').reportValidity(); return }
  $('rName').textContent = name;
  $('rWish').textContent = '“' + wish + '”';
  $('rDeed').textContent = deed ? 'I also heard about your kindness: “' + deed + '”. That made me very proud!' : '';
  $('btn').disabled = true;
  $('form').classList.add('send');
  setTimeout(() => { $('form').classList.add('hidden'); $('status').classList.remove('hidden'); scrollTo({ top: 0, behavior: 'smooth' }) }, 1300);
  setTimeout(() => { $('status').classList.add('hidden'); $('reply').classList.remove('hidden'); $('reply').scrollIntoView({ behavior: 'smooth' }) }, 4000);
};
$('again').onclick = () => { $('form').reset(); $('form').classList.remove('send', 'hidden'); $('reply').classList.add('hidden'); $('btn').disabled = false };

const c = $('snow'), x = c.getContext('2d');
let flakes = [];
function size() { c.width = innerWidth; c.height = innerHeight; flakes = Array.from({ length: 90 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2.5 + 1 })) }
function draw() { x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; for (const f of flakes) { f.y += f.r * .35; f.x += Math.sin(f.y / 40) * .4; if (f.y > c.height) f.y = -5; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill() } requestAnimationFrame(draw) }
addEventListener('resize', size); size();
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) draw();
const sc = $('scene'), g = sc.getContext('2d'); let W, H, D, stars, trees;
const R = (a, b) => a + Math.random() * (b - a);
function fit() {
  D = Math.min(devicePixelRatio || 1, 2); W = sc.clientWidth; H = sc.clientHeight; sc.width = W * D; sc.height = H * D;
  stars = Array.from({ length: 130 }, () => [R(0, W), R(0, H * .6), R(.4, 1.4), R(0, 6)]);
  trees = Array.from({ length: Math.ceil(W / 22) }, (_, i) => [i * 22 + R(-9, 9), R(30, 80)])
}
function poly(pts, fill) { g.fillStyle = fill; g.beginPath(); pts.forEach(p => g.lineTo(p[0], p[1])); g.fill() }
function ridge(base, amp, f, fill) { const p = [[0, H]]; for (let x = 0; x <= W + 12; x += 12)p.push([x, base - Math.abs(Math.sin(x * f)) * amp - Math.sin(x * f * 3.7) * amp * .18]); p.push([W, H]); poly(p, fill) }
function pine(x, y, h) { for (let i = 0; i < 4; i++) { const t = y - h + i * h * .2, w = h * (.1 + i * .06), b = t + h * .34; poly([[x, t], [x + w, b], [x - w, b]], '#071a26'); poly([[x, t], [x + w * .45, t + h * .15], [x - w * .45, t + h * .15]], '#b9d3ea') } }
function line(a, w, c) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); a.forEach(p => g.lineTo(p[0], p[1])); g.stroke() }
function oval(x, y, a, b, r, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill() }
function deer(x, y, k, t) {
  g.save(); g.translate(x, y); g.scale(k, k);
  oval(0, 1, 36, 4, 0, '#0003');
  [[-20, 0, '#4a3224'], [18, 3.1, '#4a3224'], [-14, 3.1, '#6b4a34'], [24, 0, '#6b4a34']].forEach(([lx, o, c]) => { const a = Math.sin(t * 4 + o), u = Math.max(0, Math.cos(t * 4 + o)) * 6; line([[lx, -34], [lx + a * 5, -18 - u / 2], [lx + a * 11, -u]], 5, c) });
  const n = Math.sin(t * 2) * 2;
  oval(2, -39, 30, 15, 0, '#7b573d'); oval(-25, -41, 8, 11, 0, '#e9e2d6');
  poly([[18, -48], [36, -68 + n], [46, -60 + n], [30, -32]], '#8a6549'); poly([[24, -40], [34, -54 + n], [36, -36]], '#e9e2d6');
  oval(46, -66 + n, 13, 7, .35, '#7b573d'); oval(57, -62 + n, 3, 3, 0, '#241712'); oval(45, -68 + n, 1.5, 1.5, 0, '#000'); oval(36, -73 + n, 3, 7, -.8, '#6b4a34');
  for (const d of [0, 7]) { line([[40 + d, -72 + n], [32 + d, -90 + n], [38 + d, -103 + n], [50 + d, -106 + n]], 2.5, d ? '#d8c3a0' : '#a98f6d'); line([[33 + d, -88 + n], [22 + d, -97 + n]], 2, '#c7ad89'); line([[36 + d, -98 + n], [30 + d, -108 + n]], 2, '#c7ad89') }
  g.restore()
}
function gift(x, y, z, c) { g.fillStyle = c; g.fillRect(x - z / 2, y - z, z, z); g.fillStyle = '#ffe08a'; g.fillRect(x - z * .09, y - z, z * .18, z); g.fillRect(x - z / 2, y - z * .62, z, z * .16); oval(x - z * .17, y - z * 1.08, z * .18, z * .1, .5, '#ffe08a'); oval(x + z * .17, y - z * 1.08, z * .18, z * .1, -.5, '#ffe08a') }
const gc = ['#dc2626', '#16a34a', '#7c3aed', '#0284c7'];
function fireworks(t) {
  for (let i = 0; i < 4; i++) {
    const q = t / 2.6 + i * .27, n = Math.floor(q), u = q - n, r = v => Math.abs(Math.sin(n * 91.7 + i * 37.3 + v) * 4375.5) % 1;
    const x = W * (.1 + .8 * r(1)), y = H * (.24 + .24 * r(2)), h = r(3) * 360;
    if (u < .3) { const v = u / .3; line([[x, H * .75 - (H * .75 - y) * v + 18], [x, H * .75 - (H * .75 - y) * v]], 2, '#ffe9b0') }
    else { const v = (u - .3) / .7, d = (1 - (1 - v) ** 3) * Math.min(W * .22, 110); g.globalAlpha = 1 - v; for (let j = 0; j < 36; j++) { const a = j * .1745, e = d * (j % 2 ? 1 : .6); line([[x + Math.cos(a) * e * .8, y + Math.sin(a) * e * .8 + v * v * 30], [x + Math.cos(a) * e, y + Math.sin(a) * e + v * v * 40]], 2.2, `hsl(${h + (j % 2) * 40},100%,68%)`) } g.globalAlpha = 1 }
  }
}
function santa(t) {
  const k = Math.min(.75, W / 650), x = (t * 70 + W * .6) % (W + 500) - 250, y = H * .38 + Math.sin(t * 1.5) * 14;
  for (let i = 0; i < 4; i++) { const u = (t * .8 + i / 4) % 1; gift(x - 30 * k - u * 30, y + u * u * H * .45, 14 * k + 3, gc[i]) }
  g.save(); g.translate(x, y); g.scale(k, k);
  line([[20, -20], [95, -32], [185, -40]], 1.5, '#e8c67a');
  gift(-52, -28, 30, gc[1]); gift(-30, -32, 24, gc[2]);
  poly([[-75, -32], [-58, 0], [20, 0], [38, -28], [10, -20], [-40, -20]], '#b91c1c');
  line([[-68, 12], [28, 12], [44, -2]], 4, '#f6c65b'); line([[-45, 0], [-45, 12]], 3, '#f6c65b'); line([[5, 0], [5, 12]], 3, '#f6c65b');
  oval(-6, -34, 18, 20, 0, '#dc2626'); oval(-3, -57, 10, 10, 0, '#f3c3a0'); oval(0, -49, 11, 10, 0, '#fff');
  poly([[-14, -61], [8, -64], [-22, -86]], '#dc2626'); line([[-13, -62], [8, -64]], 5, '#fff'); oval(-22, -86, 5, 5, 0, '#fff');
  line([[0, -38], [18, -24 + Math.sin(t * 3) * 3]], 7, '#dc2626'); g.restore();
  deer(x + 90 * k, y + 5, k * .75, t * 2); deer(x + 180 * k, y - 3, k * .75, t * 2 + 1)
}
function frame(ms) {
  const t = ms / 1000; g.setTransform(D, 0, 0, D, 0, 0);
  let G = g.createLinearGradient(0, 0, 0, H); G.addColorStop(0, '#020617'); G.addColorStop(.7, '#12335c'); G.addColorStop(1, '#2a5578'); g.fillStyle = G; g.fillRect(0, 0, W, H);
  for (const [x, y, r, o] of stars) { g.globalAlpha = .55 + .45 * Math.sin(t * 2 + o); oval(x, y, r, r, 0, '#fff') } g.globalAlpha = 1;
  g.globalCompositeOperation = 'lighter';
  [[.34, 150, 0], [.42, 175, 2], [.27, 275, 4]].forEach(([by, hue, o]) => {
    for (let x = 0; x < W; x += 4) {
      const y = H * by + Math.sin(x * .012 + t * .5 + o) * 30 + Math.sin(x * .031 - t * .8 + o) * 12, len = H * (.2 + .08 * Math.sin(x * .05 + t + o)), a = .13 + .09 * Math.sin(x * .09 + t * 1.6 + o) * Math.sin(x * .017 - t);
      const L = g.createLinearGradient(0, y - len, 0, y + 14); L.addColorStop(0, `hsla(${hue + 60},90%,60%,0)`); L.addColorStop(.8, `hsla(${hue},95%,60%,${Math.max(a, 0) * 2})`); L.addColorStop(1, `hsla(${hue},95%,70%,0)`); g.fillStyle = L; g.fillRect(x, y - len, 4, len + 14)
    }
  });
  g.globalCompositeOperation = 'source-over';
  fireworks(t);
  ridge(H * .72, H * .15, .008, '#35577d'); ridge(H * .75, H * .07, .015, '#22405f');
  trees.forEach(([x, h]) => pine(x, H * .78, h));
  ridge(H * .81, 10, .01, '#c8ddf0');
  const cx = W * .76, cy = H * .82; g.fillStyle = '#4a2c1d'; g.fillRect(cx - 34, cy - 38, 68, 40);
  poly([[cx - 44, cy - 36], [cx, cy - 70], [cx + 44, cy - 36]], '#eef6ff'); g.shadowColor = '#ffb341'; g.shadowBlur = 18 + Math.sin(t * 7) * 4; g.fillStyle = '#ffc75a'; g.fillRect(cx - 22, cy - 26, 15, 14); g.fillRect(cx + 8, cy - 26, 15, 14); g.shadowBlur = 0;
  for (let i = 0; i < 5; i++) { const u = (t * .25 + i / 5) % 1; oval(cx + 20 + u * 22 + Math.sin(u * 8) * 4, cy - 62 - u * 55, 4 + u * 9, 4 + u * 9, 0, `rgba(220,230,245,${.35 * (1 - u)})`) }
  ridge(H * .91, 14, .006, '#e8f3fd');
  [.06, .15, .53, .62, .91].forEach((f, i) => gift(W * f, H * .87 + i % 2 * 8, 18 + i % 3 * 6, gc[i % 4]));
  santa(t);
  const k = Math.min(1, W / 700 + .3);
  for (let i = 0; i < 3; i++) { const x = (t * 28 + i * 125 * k) % (W + 400) - 200; deer(x, H * .95 - i % 2 * 7, k, t + i * .7) }
}
function loop(ms) { frame(ms); requestAnimationFrame(loop) }
addEventListener('resize', () => { fit(); frame(0) }); fit();
if (matchMedia('(prefers-reduced-motion:reduce)').matches) frame(0); else requestAnimationFrame(loop);


// Jingle Bells
const notes = { C: 523, D: 587, E: 659, F: 698, G: 784 };
const song = 'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2';
let audio, timer;

function playSong() {
  let time = audio.currentTime + 0.1;
  song.split(' ').forEach(n => {
    const length = Number(n.slice(1)) * 0.28;
    const osc = audio.createOscillator(), vol = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = notes[n[0]];
    vol.gain.setValueAtTime(0.15, time);
    vol.gain.exponentialRampToValueAtTime(0.001, time + length);
    osc.connect(vol).connect(audio.destination);
    osc.start(time);
    osc.stop(time + length);
    time += length;
  });
  timer = setTimeout(playSong, (time - audio.currentTime) * 1000);
}

const music = document.createElement('button');
music.textContent = '🔔 Play music';
music.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:50;background:#047857;color:#fff;font-weight:700;padding:10px 16px;border-radius:999px';
document.body.append(music);

music.onclick = () => {
  if (audio) {
    clearTimeout(timer);
    audio.close();
    audio = null;
    music.textContent = '🔔 Play music';
  } else {
    audio = new AudioContext();
    playSong();
    music.textContent = '🔇 Stop music';
  }
};