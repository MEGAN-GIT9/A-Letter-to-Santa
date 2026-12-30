const $ = id => document.getElementById(id);
const colors = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f472b6'];
for (let i = 0; i < 18; i++) { const b = document.createElement('span'); b.className = 'bulb'; b.style.cssText = `background:${colors[i % 5]};box-shadow:0 0 12px ${colors[i % 5]};animation-delay:${i % 5 * .25}s`; $('lights').append(b) }

$('form').onsubmit = e => {
  e.preventDefault();
  const name = $('name').value.trim(), wish = $('wish').value.trim(), deed = $('deed').value.trim();
  if (!name || !wish) { $('form').reportValidity(); return }
  $('rName').textContent = name;
  $('rWish').textContent = '“' + wish + '”';
  lastDeed = deed; sender = name;
  version = (version + 1 + Math.floor(Math.random() * 2)) % 3; // never the same twice in a row
  setLang(lang);
  $('btn').disabled = true;
  $('form').classList.add('send');
  setTimeout(() => { $('form').classList.add('hidden'); $('status').classList.remove('hidden'); $('status').scrollIntoView({ behavior: 'smooth', block: 'center' }) }, 1300);
  setTimeout(() => { $('status').classList.add('hidden'); $('reply').classList.remove('hidden'); $('reply').scrollIntoView({ behavior: 'smooth' }) }, 8000);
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
// The little girl who chases the reindeer. Change her name here
const girlName = { ka: 'Megan', other: 'Megan' };
const hi = { en: 'Hi', ka: 'გამარჯობა', ru: 'Привет', es: 'Hola', de: 'Hallo', fr: 'Salut' };
function girl(x, y, k, t) {
  const run = Math.sin(t * 8), p = (t % 8 % 1.33) / 1.33; // p: one snowball throw
  g.save(); g.translate(x, y - Math.abs(run) * 3 * k); g.scale(k, k);
  oval(0, 1, 16, 3, 0, '#0003');
  for (const s of [1, -1]) { line([[s * 4, -22], [s * 4 + run * s * 9, -3]], 5, '#f3c3a0'); oval(s * 4 + run * s * 9 + 2, -2, 6, 3.5, 0, '#7f1d1d') }
  poly([[-7, -48], [7, -48], [16, -18], [-16, -18]], '#dc2626'); line([[-15, -19], [15, -19]], 4, '#fff');
  // 8 seconds: wave (0-1.5), throw gifts (1.5-4), turn to the reindeer and throw snowballs (4-8)
  const c = t % 8, wave = c < 1.5, toss = c >= 1.5 && c < 4, side = c >= 4;
  const q = ((c - 1.5) % 1.25) / 1.25;
  // back arm
  if (wave) { const hx = -23 + Math.sin(t * 9) * 7; line([[-6, -44], [-18, -54], [hx, -68]], 5, '#dc2626'); oval(hx, -70, 4.5, 4.5, 0, '#16a34a') }
  else { line([[-6, -44], [-15, -32 + run * 4]], 5, '#dc2626'); oval(-15, -32 + run * 4, 4.5, 4.5, 0, '#16a34a') }
  // front arm
  let tx = 15, ty = -32 - run * 4;
  if (toss) { tx = 18; ty = q < .25 ? -30 - q * 150 : -66 }
  if (side) { tx = p < .2 ? -2 + p * 110 : 18; ty = p < .2 ? -68 + p * 90 : -44 }
  line([[6, -44], [tx, ty]], 5, '#dc2626'); oval(tx, ty, 4.5, 4.5, 0, '#16a34a');
  if (side && p < .2) { oval(tx, ty - 6, 7, 7, 0, '#2563eb'); oval(tx, ty - 6, 5.5, 5.5, 0, '#fff') }
  // head: looks at the visitors, or turns towards the reindeer
  oval(-10, -54, 5, 10, .5, '#7c3f1d'); if (!side) oval(10, -54, 5, 10, -.5, '#7c3f1d');
  oval(0, -60, 13, 13, 0, '#f3c3a0');
  if (side) {
    oval(-6, -61, 8, 11, 0, '#7c3f1d'); oval(13, -59, 3, 2.5, 0, '#f3c3a0'); oval(7, -62, 1.7, 1.7, 0, '#241712');
    oval(5, -56, 2.5, 1.5, 0, '#f472b680'); line([[7, -53], [11, -54]], 1.5, '#9f1239');
  } else {
    oval(-4, -61, 1.7, 1.7, 0, '#241712'); oval(5, -61, 1.7, 1.7, 0, '#241712'); oval(-7, -56, 2.5, 1.5, 0, '#f472b680'); oval(8, -56, 2.5, 1.5, 0, '#f472b680');
    line([[-3, -54], [0, -52], [4, -54]], 1.5, '#9f1239');
  }
  poly([[-13, -67], [13, -67], [side ? -9 : 3, -86]], '#dc2626'); line([[-12, -68], [12, -68]], 5, '#fff'); oval(side ? -9 : 3, -87, 4.5, 4.5, 0, '#fff');
  // gifts fly up and fall to the snow
  if (toss) {
    if (q < .25) gift(tx, ty - 3, 14, gc[0]);
    else { const u = (q - .25) / .75; gift(18 + u * 55, -69 - Math.sin(u * 3.14) * 55 + u * 70, 14 + u * 6, gc[Math.floor((c - 1.5) / 1.25)]) }
  }
  // snowball flies to the last reindeer and bursts
  if (side && p >= .2 && p < .65) { const u = (p - .2) / .45, bx = 20 + u * 65, by = -44 - Math.sin(u * 3.14) * 34 + u * 6; oval(bx, by, 8, 8, 0, '#2563eb'); oval(bx, by, 6, 6, 0, '#fff') }
  else if (side && p >= .65 && p < .8) { const d = (p - .65) * 90; for (let n = 0; n < 6; n++) oval(85 + Math.cos(n) * d, -38 + Math.sin(n) * d, 3.5, 3.5, 0, '#60a5fa') }
  g.restore();
  // name and greeting above her head
  const l = document.documentElement.lang, who = $('rName').textContent;
  const text = who ? `${hi[l] || hi.en}, ${who}!` : girlName[l] || girlName.other;
  g.font = '700 14px Nunito, "Noto Sans Georgian", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 18, ly = y - 108 * k;
  g.fillStyle = '#fffbeb'; g.beginPath(); g.rect(x - w / 2, ly - 12, w, 24); g.fill();
  g.fillStyle = '#b91c1c'; g.fillText(text, x, ly);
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
  const span = W + 400;
  girl(((t * 28 - 100 * k) % span + span) % span - 200, H * .95, k, t);
}
function loop(ms) { frame(ms); requestAnimationFrame(loop) }
addEventListener('resize', () => { fit(); frame(0) }); fit();
if (matchMedia('(prefers-reduced-motion:reduce)').matches) frame(0); else requestAnimationFrame(loop);

// Music: starts when the visitor presses the welcome button
const song = new Audio('music.mp3');
song.loop = true;
song.volume = 0.3;
song.preload = 'auto';

const welcome = document.createElement('div');
welcome.style.cssText = 'position:fixed;inset:0;z-index:60;display:flex;align-items:center;flex-direction:column;gap:18px;text-align:center;padding:16px;background:rgba(3,10,36,.85)';
const enter = document.createElement('button');
enter.dataset.i18n = 'enter';
enter.textContent = '🎅 Welcome to Lapland 🎶';
enter.style.cssText = 'background:#dc2626;color:#fff;font-weight:700;font-size:1.3rem;padding:18px 30px;border-radius:999px;margin:0 16px';
enter.onclick = () => { welcome.remove(); song.play(); };
const hello = document.createElement('p');
hello.className = 'greet hidden';
hello.dataset.greet = '';
const langTop = document.createElement('button');
langTop.type = 'button';
langTop.className = 'lang-btn';
welcome.append(langTop, hello, enter);
document.body.append(welcome);

// Languages: English is read from the page itself, Georgian is listed here
const ka = {
  title: 'წერილი სანტას',
  hero: 'ნახვამდის, 2026, გამარჯობა, 2027!',
  from: 'გილოცავთ ახალ წელს ლაპლანდიიდან 🎆',
  cta: 'მისწერე წერილი სანტას ✉️',
  h1: 'წერილი სანტას',
  sub: 'პირდაპირ სანტას ქოხში, ლაპლანდიაში, ჩრდილოეთის ციალის ქვეშ.',
  dearSanta: 'ძვირფასო სანტა,',
  lName: 'მე მქვია',
  lWish: 'ჩემი სურვილი 2027 წელს',
  lDeed: 'ერთი კეთილი საქმე, რომელიც წელს გავაკეთე',
  pName: 'შენი სახელი',
  pWish: 'ვისურვებდი…',
  pDeed: 'მე დავეხმარე…',
  send: 'გაუგზავნე სანტას ✉️',
  flying: 'შენი წერილი ლაპლანდიისკენ მიფრინავს…',
  wait: 'დაელოდე სანტას პასუხს ⏳',
  dear: 'ძვირფასო',
  r1: 'ჰო, ჰო, ჰო! შენი წერილი მშვიდობით ჩამოვიდა ლაპლანდიაში, ჩემს ქოხში. ბუხართან წავიკითხე, სანამ გარეთ ჩრდილოეთის ციალი ცეკვავდა.',
  r2: 'შენი სურვილი:',
  r3: 'შენი სურვილი 2027 წელს აგიხდება. გპირდები! ✨',
  r4: 'ის ჩემს სურვილების ოქროს წიგნში ჩავწერე, ყველაზე თბილი ფურცლის გვერდით. შეიძლება ჩუმად მოვიდეს ან დიდ სიურპრიზად იქცეს, ზუსტად საჭირო დროს, ამიტომ გული ღია გქონდეს მისთვის.',
  r5: 'დაიმახსოვრე ლაპლანდიის პატარა საიდუმლო: როცა სამყაროს სთხოვ და შენი ოცნებების გულწრფელად გჯერა, სამყარო გისმენს. 🌌',
  r6: 'წარმოიდგინე, რომ შენი სურვილი უკვე ახდა. იყავი მადლიერი, ყოველდღე გადადგი მისკენ ერთი პატარა, გაბედული ნაბიჯი და არასდროს შეგეპაროს ეჭვი, რომ ამას იმსახურებ. მაშინაც კი, როცა ჯერ ვერ ხედავ, რაღაც საოცარი უკვე შენკენ მოდის.',
  r7: 'გილოცავ ახალ წელს! 🎄🎆',
  r8: 'დაე, 2027 წელმა მოგიტანოს ჯანმრთელობა, სიყვარული, სიხარული და წარმატება. დაე, შენი სახლი თბილი იყოს, საყვარელი ადამიანები გვერდით გყავდეს, ხოლო დღეები პატარა სასწაულებით იყოს სავსე.',
  r9: 'გჯეროდეს, იოცნებე და დარჩი კეთილი. ჯადოსნობა უკვე შენთანაა. 💫',
  sign: 'სიყვარულით, სანტა 🎅',
  again: 'დაწერე კიდევ ერთი წერილი',
  by: 'ავტორი: Megan',
  enter: '🎅 კეთილი იყოს შენი მობრძანება ლაპლანდიაში 🎶'
};
// Country names in Georgian (from Unicode CLDR): many browsers cannot translate them
const kaCountries = { "AC": "ამაღლების კუნძული", "AD": "ანდორა", "AE": "არაბთა გაერთიანებული საამიროები", "AF": "ავღანეთი", "AG": "ანტიგუა და ბარბუდა", "AI": "ანგილია", "AL": "ალბანეთი", "AM": "სომხეთი", "AO": "ანგოლა", "AQ": "ანტარქტიკა", "AR": "არგენტინა", "AS": "ამერიკის სამოა", "AT": "ავსტრია", "AU": "ავსტრალია", "AW": "არუბა", "AX": "ალანდის კუნძულები", "AZ": "აზერბაიჯანი", "BA": "ბოსნია და ჰერცეგოვინა", "BB": "ბარბადოსი", "BD": "ბანგლადეში", "BE": "ბელგია", "BF": "ბურკინა-ფასო", "BG": "ბულგარეთი", "BH": "ბაჰრეინი", "BI": "ბურუნდი", "BJ": "ბენინი", "BL": "სენ-ბართელმი", "BM": "ბერმუდა", "BN": "ბრუნეი", "BO": "ბოლივია", "BQ": "კარიბის ნიდერლანდები", "BR": "ბრაზილია", "BS": "ბაჰამის კუნძულები", "BT": "ბუტანი", "BV": "ბუვე", "BW": "ბოტსვანა", "BY": "ბელარუსი", "BZ": "ბელიზი", "CA": "კანადა", "CC": "ქოქოსის (კილინგის) კუნძულები", "CD": "კონგო - კინშასა", "CF": "ცენტრალური აფრიკის რესპუბლიკა", "CG": "კონგო - ბრაზავილი", "CH": "შვეიცარია", "CI": "კოტ-დივუარი", "CK": "კუკის კუნძულები", "CL": "ჩილე", "CM": "კამერუნი", "CN": "ჩინეთი", "CO": "კოლუმბია", "CP": "კლიპერტონის კუნძული", "CR": "კოსტა-რიკა", "CU": "კუბა", "CV": "კაბო-ვერდე", "CW": "კიურასაო", "CX": "შობის კუნძული", "CY": "კვიპროსი", "CZ": "ჩეხეთი", "DE": "გერმანია", "DG": "დიეგო-გარსია", "DJ": "ჯიბუტი", "DK": "დანია", "DM": "დომინიკა", "DO": "დომინიკელთა რესპუბლიკა", "DZ": "ალჟირი", "EA": "სეუტა და მელილა", "EC": "ეკვადორი", "EE": "ესტონეთი", "EG": "ეგვიპტე", "EH": "დასავლეთ საჰარა", "ER": "ერიტრეა", "ES": "ესპანეთი", "ET": "ეთიოპია", "FI": "ფინეთი", "FJ": "ფიჯი", "FK": "ფოლკლენდის კუნძულები", "FM": "მიკრონეზია", "FO": "ფარერის კუნძულები", "FR": "საფრანგეთი", "GA": "გაბონი", "GB": "გაერთიანებული სამეფო", "GD": "გრენადა", "GE": "საქართველო", "GF": "საფრანგეთის გვიანა", "GG": "გერნსი", "GH": "განა", "GI": "გიბრალტარი", "GL": "გრენლანდია", "GM": "გამბია", "GN": "გვინეა", "GP": "გვადელუპა", "GQ": "ეკვატორული გვინეა", "GR": "საბერძნეთი", "GS": "სამხრეთ ჯორჯია და სამხრეთ სენდვიჩის კუნძულები", "GT": "გვატემალა", "GU": "გუამი", "GW": "გვინეა-ბისაუ", "GY": "გაიანა", "HK": "ჰონკონგის სპეციალური ადმინისტრაციული რეგიონი, ჩინეთი", "HM": "ჰერდი და მაკდონალდის კუნძულები", "HN": "ჰონდურასი", "HR": "ხორვატია", "HT": "ჰაიტი", "HU": "უნგრეთი", "IC": "კანარის კუნძულები", "ID": "ინდონეზია", "IE": "ირლანდია", "IL": "ისრაელი", "IM": "მენის კუნძული", "IN": "ინდოეთი", "IO": "ბრიტანეთის ტერიტორია ინდოეთის ოკეანეში", "IQ": "ერაყი", "IR": "ირანი", "IS": "ისლანდია", "IT": "იტალია", "JE": "ჯერსი", "JM": "იამაიკა", "JO": "იორდანია", "JP": "იაპონია", "KE": "კენია", "KG": "ყირგიზეთი", "KH": "კამბოჯა", "KI": "კირიბატი", "KM": "კომორის კუნძულები", "KN": "სენტ-კიტსი და ნევისი", "KP": "ჩრდილოეთ კორეა", "KR": "სამხრეთ კორეა", "KW": "ქუვეითი", "KY": "კაიმანის კუნძულები", "KZ": "ყაზახეთი", "LA": "ლაოსი", "LB": "ლიბანი", "LC": "სენტ-ლუსია", "LI": "ლიხტენშტაინი", "LK": "შრი-ლანკა", "LR": "ლიბერია", "LS": "ლესოთო", "LT": "ლიეტუვა", "LU": "ლუქსემბურგი", "LV": "ლატვია", "LY": "ლიბია", "MA": "მაროკო", "MC": "მონაკო", "MD": "მოლდოვა", "ME": "მონტენეგრო", "MF": "სენ-მარტენი", "MG": "მადაგასკარი", "MH": "მარშალის კუნძულები", "MK": "ჩრდილოეთ მაკედონია", "ML": "მალი", "MM": "მიანმარი (ბირმა)", "MN": "მონღოლეთი", "MO": "მაკაოს სპეციალური ადმინისტრაციული რეგიონი, ჩინეთი", "MP": "ჩრდილოეთ მარიანას კუნძულები", "MQ": "მარტინიკა", "MR": "მავრიტანია", "MS": "მონსერატი", "MT": "მალტა", "MU": "მავრიკი", "MV": "მალდივები", "MW": "მალავი", "MX": "მექსიკა", "MY": "მალაიზია", "MZ": "მოზამბიკი", "NA": "ნამიბია", "NC": "ახალი კალედონია", "NE": "ნიგერი", "NF": "ნორფოლკის კუნძული", "NG": "ნიგერია", "NI": "ნიკარაგუა", "NL": "ნიდერლანდები", "NO": "ნორვეგია", "NP": "ნეპალი", "NR": "ნაურუ", "NU": "ნიუე", "NZ": "ახალი ზელანდია", "OM": "ომანი", "PA": "პანამა", "PE": "პერუ", "PF": "საფრანგეთის პოლინეზია", "PG": "პაპუა-ახალი გვინეა", "PH": "ფილიპინები", "PK": "პაკისტანი", "PL": "პოლონეთი", "PM": "სენ-პიერი და მიკელონი", "PN": "პიტკერნის კუნძულები", "PR": "პუერტო-რიკო", "PS": "პალესტინის ტერიტორიები", "PT": "პორტუგალია", "PW": "პალაუ", "PY": "პარაგვაი", "QA": "კატარი", "RE": "რეუნიონი", "RO": "რუმინეთი", "RS": "სერბეთი", "RU": "რუსეთი", "RW": "რუანდა", "SA": "საუდის არაბეთი", "SB": "სოლომონის კუნძულები", "SC": "სეიშელის კუნძულები", "SD": "სუდანი", "SE": "შვედეთი", "SG": "სინგაპური", "SH": "წმინდა ელენეს კუნძული", "SI": "სლოვენია", "SJ": "შპიცბერგენი და იან-მაიენი", "SK": "სლოვაკეთი", "SL": "სიერა-ლეონე", "SM": "სან-მარინო", "SN": "სენეგალი", "SO": "სომალი", "SR": "სურინამი", "SS": "სამხრეთ სუდანი", "ST": "სან-ტომე და პრინსიპი", "SV": "სალვადორი", "SX": "სინტ-მარტენი", "SY": "სირია", "SZ": "სვაზილენდი", "TA": "ტრისტან-და-კუნია", "TC": "თერქს-ქაიქოსის კუნძულები", "TD": "ჩადი", "TF": "ფრანგული სამხრეთის ტერიტორიები", "TG": "ტოგო", "TH": "ტაილანდი", "TJ": "ტაჯიკეთი", "TK": "ტოკელაუ", "TL": "ტიმორ-ლესტე", "TM": "თურქმენეთი", "TN": "ტუნისი", "TO": "ტონგა", "TR": "თურქეთი", "TT": "ტრინიდადი და ტობაგო", "TV": "ტუვალუ", "TW": "ტაივანი", "TZ": "ტანზანია", "UA": "უკრაინა", "UG": "უგანდა", "UM": "აშშ-ის შორეული კუნძულები", "US": "ამერიკის შეერთებული შტატები", "UY": "ურუგვაი", "UZ": "უზბეკეთი", "VA": "ქალაქი ვატიკანი", "VC": "სენტ-ვინსენტი და გრენადინები", "VE": "ვენესუელა", "VG": "ბრიტანეთის ვირჯინის კუნძულები", "VI": "აშშ-ის ვირჯინის კუნძულები", "VN": "ვიეტნამი", "VU": "ვანუატუ", "WF": "უოლისი და ფუტუნა", "WS": "სამოა", "XK": "კოსოვო", "YE": "იემენი", "YT": "მაიოტა", "ZA": "სამხრეთ აფრიკის რესპუბლიკა", "ZM": "ზამბია", "ZW": "ზიმბაბვე" };
const en = { title: document.title };
document.querySelectorAll('[data-i18n]').forEach(el => en[el.dataset.i18n] = el.textContent.trim());
document.querySelectorAll('[data-i18n-ph]').forEach(el => en[el.dataset.i18nPh] = el.placeholder);

// localStorage can be blocked (private mode), so never let it break the page
const saved = () => { try { return localStorage.getItem('lang') } catch { return null } };
const remember = v => { try { localStorage.setItem('lang', v) } catch { } };
let lang = saved() || (navigator.language.startsWith('ka') ? 'ka' : 'en');
let country = '', lastDeed = '';

Object.assign(ka, { deed: 'შენი კეთილი საქმის შესახებაც გავიგე: „{d}“. ძალიან ვამაყობ შენით!', hny: '{n}, გილოცავთ ახალ წელს ლაპლანდიიდან! 🎆', hnyMe: '{n}, გილოცავ ახალ წელს ლაპლანდიიდან! 🎆' });
Object.assign(en, { deed: 'I also heard about your kindness: “{d}”. That made me very proud!', hny: 'Happy New Year from Lapland, {n}! 🎆', hnyMe: 'Happy New Year from Lapland, {n}! 🎆' });
const dict = { en, ka, ...more };
if (!dict[lang]) lang = 'en';
let version = 0, sender = '';
// The visitor's own language, used by the language button
let local = dict[navigator.language.slice(0, 2)] ? navigator.language.slice(0, 2) : 'en';
const names = { en: 'English', ka: 'ქართული', ru: 'Русский', es: 'Español', de: 'Deutsch', fr: 'Français' };
const other = () => lang !== 'en' ? 'en' : local !== 'en' ? local : 'ka';

function showDeed() {
  $('rDeed').textContent = lastDeed ? dict[lang].deed.replace('{d}', () => lastDeed) : '';
}

function showVersion() {
  if (!version) return;
  ['r1', 'r3', 'r6'].forEach((key, i) => document.querySelector(`[data-i18n="${key}"]`).textContent = variants[lang][version - 1][i]);
}

// Flag images are used because Windows does not draw flag emoji
function showGreeting() {
  if (!country) return;
  let place = lang === 'ka' ? kaCountries[country] || country : country;
  if (lang !== 'ka') try { place = new Intl.DisplayNames([lang], { type: 'region' }).of(country) } catch { }
  document.querySelectorAll('[data-greet]').forEach(el => {
    const mine = el.classList.contains('greet-card') && sender;
    const flag = new Image(32);
    flag.src = `https://flagcdn.com/w80/${country.toLowerCase()}.png`;
    flag.alt = place;
    flag.onerror = () => flag.remove();
    el.replaceChildren(flag, dict[lang][mine ? 'hnyMe' : 'hny'].replace('{n}', () => mine ? sender : place));
    el.classList.remove('hidden');
  });
  document.querySelectorAll('[data-plain]').forEach(el => el.classList.add('hidden'));
}

function setLang(next) {
  lang = next;
  const words = dict[lang];
  document.documentElement.lang = lang;
  document.title = words.title;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = words[el.dataset.i18n]);
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = words[el.dataset.i18nPh]);
  document.querySelectorAll('.lang-btn').forEach(b => { b.textContent = names[other()]; b.lang = other() });
  showVersion();
  showDeed();
  showGreeting();
}
document.querySelectorAll('.lang-btn').forEach(b => b.onclick = () => { const next = other(); remember(next); setLang(next) });
setLang(lang);

// Country by IP address. To preview another flag, add ?country=JP to the page address
async function findCountry() {
  const preview = new URLSearchParams(location.search).get('country');
  if (preview) return preview;
  for (const [url, key] of [['https://api.country.is/', 'country'], ['https://ipwho.is/', 'country_code']]) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
      const code = (await res.json())[key];
      if (code) return code;
    } catch { }
  }
  return ''; 
}
findCountry().then(code => {
  code = code.toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || code === 'XX' || code === 'ZZ') return;
  country = code;
  // The country decides the language, unless the visitor chose one
  const byCountry = { GE: 'ka', RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru', ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', DE: 'de', AT: 'de', FR: 'fr' };
  local = byCountry[country] || local;
  setLang(saved() ? lang : local);
});
