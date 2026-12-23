// ლეველების რუკა: გზა ქვემოდან ზემოთ, ირგვლივ მცენარეები, ზემოთ ღრუბლები
const { sin, cos, abs, max, min, PI, floor } = Math;
const STEP = 98, FOOT = 190, AHEAD = 5, CX = 195, TOTAL = 100;
const roadX = t => CX + 100 * sin(t * .95) + 20 * sin(t * .37 + 1);

const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)).join('');
const sh = (rx, ry = rx * .28) => `<ellipse rx="${rx}" ry="${ry}" fill="#1d5a35" opacity=".22"/>`;
const ball = (x, y, r, a, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><circle cx="${x - r * .22}" cy="${y - r * .25}" r="${r * .66}" fill="${b}"/>`;
const stalk = (x, h, lean = 0) => `<path d="M${x} 0Q${x} ${-h / 2} ${x + lean} ${-h}" fill="none" stroke="#2f8a4b" stroke-width="3.5" stroke-linecap="round"/>`;
const blade = (a, l, w, c) => `<path d="M0 0Q${-w} ${-l * .55} 0 ${-l}Q${w} ${-l * .55} 0 0Z" fill="${c}" transform="rotate(${a})"/>`;
const tulip = (x, h, c, d) => `${stalk(x, h)}<g transform="translate(${x} 0)">${blade(-28, h * .7, 5, '#3c9c57')}</g><path d="M${x - 9} ${-h - 14}l4.5 5 4.5-7 4.5 7 4.5-5V${-h}q-1 8-9 8t-9-8Z" fill="${c}"/><path d="M${x} ${-h - 16}l4.5 7 4.5-5V${-h}q-1 8-9 8Z" fill="${d}"/>`;
const daisy = (x, h, s, pet, mid) => `${stalk(x, h)}<g transform="translate(${x} ${-h}) scale(${s})">${ring(9, a => `<ellipse cy="-10" rx="4.8" ry="8" fill="${pet}" transform="rotate(${a})"/>`)}<circle r="6" fill="${mid}"/></g>`;
const rose = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e5406a"/><path d="M${x - r * .5} ${y}a${r * .5} ${r * .5} 0 1 1 ${r * .6} ${r * .45}" fill="none" stroke="#ff9db5" stroke-width="2" stroke-linecap="round"/>`;

// [კოდი: ნახევარი სიგანე, სიმაღლე, ნახატი ძირიდან ზემოთ]
const P = {
  tree: [34, 98, sh(30) + '<path d="M-6 0L-4-45H4L6 0Z" fill="#9a6238"/>' + ball(-15, -48, 20, '#2f9150', '#43ad62') + ball(16, -50, 20, '#2f9150', '#43ad62') + ball(0, -70, 25, '#36a05a', '#5cc476')],
  apple: [32, 90, sh(28) + '<path d="M-5 0L-4-40H4L5 0Z" fill="#8a5a36"/>' + ball(-13, -45, 19, '#4aa345', '#67bf55') + ball(14, -46, 18, '#4aa345', '#67bf55') + ball(0, -63, 23, '#55b04c', '#7bcf62') + [[-17, -42], [3, -50], [18, -44], [-6, -70], [11, -68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#e8413c"/>`).join('')],
  sakura: [36, 94, sh(30) + '<path d="M-5 0Q-1-24-13-44M5 0Q3-24 14-46M0-20V-56" fill="none" stroke="#7d5140" stroke-width="7" stroke-linecap="round"/>' + ball(-18, -52, 19, '#f08fb0', '#ffb7cd') + ball(18, -54, 18, '#f08fb0', '#ffb7cd') + ball(0, -69, 23, '#f7a3bf', '#ffcfde')],
  pine: [25, 100, sh(22) + '<path d="M-4 0V-16H4V0Z" fill="#7b4f33"/>' + [[24, -10, 40], [20, -34, 36], [14, -58, 36]].map(([w, y, h]) => `<path d="M${-w} ${y}Q0 ${y + 9} ${w} ${y}L0 ${y - h}Z" fill="#1f7a4c"/><path d="M${-w} ${y}Q${-w / 3} ${y + 6} 0 ${y + 4}L0 ${y - h}Z" fill="#2c9560"/>`).join('')],
  cypress: [13, 92, sh(12) + '<path d="M-3 0V-10H3V0Z" fill="#7b4f33"/><path d="M0-92C16-60 17-8 0-6C-17-8-16-60 0-92Z" fill="#26824f"/><path d="M0-92C-16-60-17-8 0-6C-5-30-5-60 0-92Z" fill="#38a265"/>'],
  palm: [38, 96, sh(17) + '<path d="M-6 0Q4-34-2-66H5Q12-32 6 0Z" fill="#b98249"/><path d="M-3-14H5M-1-28H7M0-42H8" stroke="#93622f" stroke-width="2.5"/><g transform="translate(1 -66)">' + [-100, -62, -22, 24, 64, 102].map((a, i) => `<path d="M0 0Q-13-19 0-39Q8-19 0 0Z" fill="${i % 2 ? '#2f9d58' : '#4bbd6b'}" transform="rotate(${a})"/>`).join('') + '<circle cx="-4" cy="4" r="4.5" fill="#7a4a2b"/><circle cx="5" cy="5" r="4.5" fill="#8f5a35"/></g>'],
  willow: [36, 84, sh(28) + '<path d="M-5 0Q-2-30-6-50H6Q3-30 5 0Z" fill="#86603f"/>' + ball(0, -58, 26, '#5fae4c', '#83c962') + [-30, -20, -10, 10, 20, 30].map((x, i) => `<path d="M${x * .8} -58Q${x * 1.25} -40 ${x} ${-14 - i % 2 * 8}" fill="none" stroke="${i % 2 ? '#7cc45c' : '#62ad4a'}" stroke-width="7" stroke-linecap="round"/>`).join('')],
  berry: [25, 36, sh(24) + ball(-11, -12, 14, '#2c8a4d', '#3fa662') + ball(12, -12, 13, '#2c8a4d', '#3fa662') + ball(0, -21, 15, '#339a56', '#4cb56c') + [[-13, -9], [-3, -17], [8, -10], [15, -16], [2, -28], [-8, -24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#5a55c8"/>`).join('')],
  rosebush: [26, 40, sh(24) + ball(-12, -12, 14, '#237a45', '#33955a') + ball(12, -13, 14, '#237a45', '#33955a') + ball(0, -23, 16, '#2b8a4f', '#3ca566') + rose(-13, -14) + rose(9, -10) + rose(1, -27, 8) + rose(17, -22, 6)],
  hydrangea: [28, 42, sh(25) + [-60, -25, 25, 60].map(a => blade(a, 34, 11, '#35995a')).join('') + ball(-13, -20, 12, '#6f8cf0', '#a4b6ff') + ball(13, -19, 12, '#a578ea', '#cbabff') + ball(0, -31, 12, '#5fa5f2', '#9ccbff')],
  tulips: [20, 52, sh(19) + tulip(-12, 26, '#ffb52e', '#f29a14') + tulip(11, 24, '#ff6b81', '#e94f69') + tulip(0, 36, '#e8453c', '#c9322b')],
  tulips2: [20, 52, sh(19) + tulip(-12, 28, '#b57bee', '#9a5fdb') + tulip(11, 25, '#fff3f6', '#ffd5e0') + tulip(0, 35, '#ff8fb2', '#f0709a')],
  daisies: [22, 46, sh(19) + daisy(-13, 22, .8, '#fff', '#ffc233') + daisy(13, 19, .75, '#fff', '#ffc233') + daisy(0, 34, .95, '#fff', '#ffc233')],
  sunflower: [22, 84, sh(14) + stalk(0, 62) + '<path d="M0-22Q-22-30-23-46Q-3-42 0-22ZM0-14Q20-22 23-38Q3-34 0-14Z" fill="#3fa259"/><g transform="translate(0 -64)">' + ring(14, a => `<ellipse cy="-15" rx="4.5" ry="8" fill="#ffc629" transform="rotate(${a})"/>`) + '<circle r="10.5" fill="#7a4526"/><circle r="6" fill="#96592f"/></g>'],
  poppies: [20, 42, sh(17) + [[-11, 23], [11, 20], [0, 33]].map(([x, h]) => `${stalk(x, h)}<circle cx="${x - 4}" cy="${-h}" r="6.5" fill="#ef4836"/><circle cx="${x + 4}" cy="${-h}" r="6.5" fill="#d93525"/><circle cx="${x}" cy="${-h - 4}" r="6.5" fill="#ff6249"/><circle cx="${x}" cy="${-h}" r="3" fill="#33211f"/>`).join('')],
  lavender: [18, 46, sh(17) + [-24, -11, 0, 11, 24].map((a, i) => `<g transform="rotate(${a})"><path d="M0 0V-26" stroke="#5aa35c" stroke-width="2.5"/>${[0, 1, 2, 3].map(k => `<ellipse cy="${-25 - k * 5}" rx="${4.4 - k * .6}" ry="3.8" fill="${(i + k) % 2 ? '#8f6fe0' : '#ab8df2'}"/>`).join('')}</g>`).join('')],
  bells: [18, 46, sh(14) + '<path d="M0 0Q-4-34 14-40" fill="none" stroke="#2f8a4b" stroke-width="3" stroke-linecap="round"/>' + blade(-26, 34, 8, '#3a9f5b') + blade(28, 24, 7, '#4ab56b') + [[0, -26], [4, -34], [14, -36]].map(([x, y]) => `<path d="M${x - 6} ${y + 12}q0-12 6-12t6 12q-3-3-6 0q-3-3-6 0Z" fill="#6f8cf5"/>`).join('')],
  fern: [30, 42, sh(20) + [-72, -48, -24, 0, 24, 48, 72].map((a, i) => blade(a, 40 - abs(a) * .12, 7, i % 2 ? '#2f9a58' : '#48b86d')).join('')],
  monstera: [32, 54, sh(20) + [[-46, 40, '#23854b'], [44, 40, '#23854b'], [-12, 50, '#33a05f'], [20, 34, '#46b872']].map(([a, l, c]) => `<g transform="rotate(${a})"><path d="M0 0V${-l + 18}" stroke="#2b7d4c" stroke-width="3"/><path transform="translate(0 ${-l + 22})" d="M0 0C-20 1-20-20 0-29C20-20 20 1 0 0Z" fill="${c}"/><path transform="translate(0 ${-l + 22})" d="M0-2V-22M0-7L-9-13M0-7L9-13" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></g>`).join('')],
  cactus: [22, 66, sh(17) + '<path d="M-14-22V-36M14-30V-46M-14-22Q-14-16-4-16M14-30Q14-24 4-24" fill="none" stroke="#3aa564" stroke-width="10" stroke-linecap="round"/><rect x="-10" y="-60" width="20" height="60" rx="10" fill="#45b872"/><path d="M-3-54V-5M4-54V-5" stroke="#2c8d54" stroke-width="2"/><circle cy="-61" r="6" fill="#ff7fa6"/><circle cy="-61" r="2.5" fill="#ffd54a"/>'],
  agave: [28, 34, sh(22) + [-76, -52, -28, 0, 28, 52, 76].map((a, i) => blade(a, 33, 7, i % 2 ? '#4fa79a' : '#74c6b4')).join('')],
  bamboo: [20, 100, sh(15) + [[-10, 80, '#5fae48'], [0, 100, '#79c358'], [11, 72, '#5fae48']].map(([x, h, c]) => `<path d="M${x} 0V${-h}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>${[.28, .55, .8].map(k => `<path d="M${x - 4} ${-h * k}h8" stroke="#3d8234" stroke-width="2"/>`).join('')}<path d="M${x} ${-h * .8}q12-12 20-6q-8 9-20 6ZM${x} ${-h * .55}q-12-12-20-6q8 9 20 6Z" fill="#4ba24a"/>`).join('')],
  mushrooms: [19, 32, sh(17) + '<path d="M-9 0Q-6-10-8-18H4Q2-10 5 0Z" fill="#fff0dc"/><path d="M-20-16Q-18-34-2-34T16-16Q-2-11-20-16Z" fill="#e8453c"/><circle cx="-9" cy="-24" r="3" fill="#fff"/><circle cx="2" cy="-28" r="2.5" fill="#fff"/><circle cx="8" cy="-20" r="2.5" fill="#fff"/><path d="M9 0Q11-5 10-8H16Q15-5 17 0Z" fill="#fff0dc"/><path d="M4-7Q5-17 13-17T22-7Q13-4 4-7Z" fill="#f0803c"/>'],
  pumpkin: [24, 26, sh(23) + '<ellipse cx="-9" cy="-10" rx="11" ry="10" fill="#ea7d24"/><ellipse cx="9" cy="-10" rx="11" ry="10" fill="#ea7d24"/><ellipse cy="-10" rx="9" ry="11" fill="#ff9a3b"/><path d="M0-20q0-6 5-7" stroke="#4c8a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M3-19q14-9 20 1q-11 5-20-1Z" fill="#46a552"/>'],
  reeds: [16, 62, sh(13) + [[-8, 40], [0, 56], [8, 46]].map(([x, h]) => `<path d="M${x} 0V${-h}" stroke="#4f9b4d" stroke-width="2.5"/><rect x="${x - 3.5}" y="${-h}" width="7" height="17" rx="3.5" fill="#8a5630"/>`).join('') + blade(-20, 40, 4, '#57b05d') + blade(22, 44, 4, '#6cc46b')],
  pond: [50, 34, '<ellipse cy="-14" rx="50" ry="21" fill="#4f9e63"/><ellipse cy="-14" rx="45" ry="17" fill="#59bfe0"/><ellipse cx="-8" cy="-17" rx="30" ry="9" fill="#82d5ee"/><path d="M-22-12a13 6 0 1 0 5-5l-1 5Z" fill="#37a05a"/><path d="M12-6a12 5 0 1 0 4-5l-1 4Z" fill="#46b36a"/><g transform="translate(-14 -14)"><ellipse cx="-5" cy="-3" rx="4" ry="6" fill="#ff9dc0" transform="rotate(-40 -5 -3)"/><ellipse cx="5" cy="-3" rx="4" ry="6" fill="#ff9dc0" transform="rotate(40 5 -3)"/><ellipse cy="-5" rx="4" ry="7" fill="#ffc7db"/></g>'],
  tuft: [9, 14, blade(-28, 12, 3, '#3f9c4f') + blade(0, 15, 3, '#4fae5c') + blade(28, 12, 3, '#3f9c4f')],
};
// ყოველ 10 ლეველზე გარემო იცვლება
const LANDS = [
  ['#a4da72', 'tree apple tulips daisies sunflower berry poppies rosebush tulips2'],
  ['#74bd62', 'pine tree mushrooms fern berry bells pine cypress daisies'],
  ['#62c787', 'palm monstera bamboo fern hydrangea palm agave bells'],
  ['#a9d88a', 'sakura tulips2 lavender hydrangea rosebush willow sakura daisies'],
  ['#7fcb95', 'pond reeds willow bells fern pond tree hydrangea mushrooms'],
  ['#bfdc7c', 'cactus agave sunflower poppies cypress pumpkin lavender apple'],
].map(([c, p]) => [c, p.split(' ')]);
const land = i => LANDS[floor(max(0, i) / 10) % LANDS.length];

let seed = 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// მცენარე გზას და ლეველს არ უნდა ფარავდეს
const gap = (x, base, h, H) => { let m = 1e9; for (let y = base - h - 26; y <= base + 34; y += 12) m = min(m, abs(x - roadX((H - FOOT - y) / STEP))); return m; };
const defs = `<defs>${Object.entries(P).map(([k, v]) => `<g id="mp-${k}">${v[2]}</g>`).join('')}</defs>`;

function garden(H, side, cur) {
  const out = [], put = (k, x, y, s) => { const [w, h] = P[k]; if (gap(x, y, h * s, H) < w * s + 36) return false; for (const q of out) if (abs(q.y - y) < 24 && abs(q.x - x) < (q.w + w * s) * .72) return false; out.push({ k, x, y, s, w: w * s }); return true; };
  const rows = floor((H + 60) / 26);
  for (let r = 0; r < rows; r++) { // ქვემოდან ზემოთ: როცა რუკა იზრდება, ძველი მცენარეები ადგილზე რჩება
    seed = 7919 * (r + 3) % 2147483647; for (let i = 0; i < 4; i++) rnd();
    const up = r * 26 - 30, set = land((up - FOOT) / STEP + .5)[1], n = 10 + floor(side / 25);
    for (let i = 0; i < n; i++) { const k = set[floor(rnd() * set.length)], x = -side + rnd() * (390 + side * 2), y = H - up - rnd() * 24, s = .82 + rnd() * .36; put(k, x, y, s); }
    for (let i = 0; i < 2; i++) put('tuft', -side + rnd() * (390 + side * 2), H - up - rnd() * 24, .9 + rnd() * .5);
  }
  return out.sort((a, b) => a.y - b.y).map(q => { const near = abs((H - FOOT - q.y) / STEP - cur) < 5 && q.k !== 'pond'; return `<g transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s.toFixed(2)})"><use href="#mp-${q.k}"${near ? ` class="wave" style="animation-delay:${(-q.x * .05 - q.y * .01).toFixed(1)}s"` : ''}/></g>`; }).join('');
}

function clouds(side) {
  const W = 390 + side * 2, puff = (y, r, c, n, k) => { let s = ''; for (let i = 0; i <= n; i++) s += `<circle cx="${(i / n * W - side).toFixed(0)}" cy="${(y + sin(i * 2.3 + k) * 13).toFixed(0)}" r="${(r + cos(i * 1.7 + k) * r * .24).toFixed(0)}" fill="${c}"/>`; return s; };
  const n = floor(W / 52);
  return `<g class="drift">${puff(172, 46, '#c9deea', n, 0)}</g><g class="drift back">${puff(140, 50, '#e1eef6', n, 2)}</g><rect x="${-side - 40}" y="-700" width="${W + 80}" height="815" fill="#f7fbfe"/><g class="drift">${puff(108, 52, '#f7fbfe', n, 4)}</g>`;
}

const star = on => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l2.7 5.9 6.3.7-4.7 4.3 1.3 6.300L10 15l-5.6 3.2 1.3-6.300L1 7.600l6.3-.7Z" fill="${on ? '#ffd23f' : '#ffffff'}" stroke="${on ? '#b36b00' : '#8aa08e'}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;

/* el: გადასახვევი ეკრანი; hero: მცენარის ნახატი; onPick(ლეველი) */
export function createMap(el, { onPick, calm }) {
  let raf = 0;
  return {
    stop() { cancelAnimationFrame(raf); },
    // best: ლეველების შედეგები, cur: შემდეგი ლეველი, from: საიდან გადავიდეს მცენარე
    show({ best, cur, from = cur, hero, pass }) {
      cancelAnimationFrame(raf);
      const top = min(TOTAL - 1, cur + AHEAD), H = FOOT + top * STEP + 330, y = t => H - FOOT - t * STEP, side = max(70, (el.clientWidth - 390) / 2 + 40);
      const last = top + 3; let d = ''; for (let t = -3; t <= last; t += .125) d += `${d ? 'L' : 'M'}${roadX(t).toFixed(1)} ${y(t).toFixed(1)}`;
      let g = ''; const N = floor((H + 200) / STEP) + 1; for (let i = -2; i <= N; i += 10) { const b = i < 0 ? 0 : floor(i / 10) * 10; g += `<stop offset="${min(1, max(0, 1 - (FOOT + (b + 1.5) * STEP) / H)).toFixed(4)}" stop-color="${land(b)[0]}"/><stop offset="${min(1, max(0, 1 - (FOOT + (b + 8) * STEP) / H)).toFixed(4)}" stop-color="${land(b)[0]}"/>`; }
      const stops = g.match(/<stop[^>]*>/g).reverse().join('');
      const paint = (c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
      let nodes = '', petals = '';
      for (let i = 0; i <= top; i++) {
        const b = best[i] || 0, s = b >= 5 ? 3 : b === 4 ? 2 : b >= pass ? 1 : 0, state = i === cur ? 'cur' : s ? 'done' : 'lock';
        if (i % 10 === 9) petals += `<g transform="translate(${roadX(i).toFixed(1)} ${y(i)})">${ring(9, a => `<circle cy="-33" r="15" fill="${state === 'lock' ? '#dfe8dc' : '#ff9fc0'}" transform="rotate(${a})"/>`)}</g>`;
        nodes += `<button class="node ${state}" data-l="${i}" style="left:${roadX(i).toFixed(1)}px;top:${y(i)}px" aria-label="ლეველი ${i + 1}${state === 'lock' ? ', დაკეტილია' : s ? `, ${s} ვარსკვლავი` : ''}"${state === 'lock' ? ' aria-disabled="true"' : ''}><b>${i + 1}</b>${s ? `<span>${star(1)}${star(s > 1)}${star(s > 2)}</span>` : ''}</button>`;
      }
      el.innerHTML = `<div class="land" style="height:${H}px"><svg class="ground" width="390" height="${H}" viewBox="0 0 390 ${H}" aria-hidden="true">${defs}<defs><linearGradient id="mg" x2="0" y2="1">${stops}</linearGradient></defs><rect x="${-side - 40}" y="-700" width="${470 + side * 2}" height="${H + 1400}" fill="url(#mg)"/>
${paint('#1d5a35', 62, 'opacity=".18" transform="translate(0 7)"')}${paint('#c98f55', 58)}${paint('#f3d199', 48)}${paint('#fff3d6', 5, 'stroke-dasharray="1 17" opacity=".9"')}${petals}${garden(H, side, cur)}</svg>${nodes}<svg class="me" viewBox="40 60 240 310" aria-hidden="true">${hero}</svg><svg class="fog" width="390" height="240" viewBox="0 0 390 240" aria-hidden="true">${clouds(side)}</svg></div>`;
      const me = el.querySelector('.me'), stand = (t, hop = 0) => { me.style.transform = `translate(${(roadX(t) - 34).toFixed(1)}px,${(y(t) - 112 - hop).toFixed(1)}px)`; }, look = t => { el.scrollTop = y(t) - el.clientHeight * .6; };
      el.querySelectorAll('.node').forEach(b => { b.onclick = () => { if (b.classList.contains('lock')) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; } onPick(Number(b.dataset.l)); }; });
      stand(from); look(from);
      if (from !== cur && !calm) {
        let t0; const D = min(2200, 900 + 250 * abs(cur - from));
        const step = ms => { t0 ??= ms + 450; const u = min(1, max(0, (ms - t0) / D)), e = u * u * (3 - 2 * u), t = from + (cur - from) * e; stand(t, abs(sin(u * PI * 4)) * 16 * (u < 1)); look(t); if (u < 1) raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step);
      } else { stand(cur); look(cur); }
      el.querySelector('.cur')?.focus({ preventScroll: true });
    },
  };
}
