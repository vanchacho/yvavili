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

/* ბინადრები: ცალკე პატარა ელემენტებია და მოძრაობს მხოლოდ ის, რაც ეკრანზე ჩანს */
const pic = (w, h, body, cls = '') => `<svg width="${w}" height="${h}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}" style="left:${-w / 2}px;top:${-h / 2}px" class="${cls}">${body}</svg>`;
const butterfly = (a, b) => pic(34, 30, `<g class="flap"><path d="M0-2C-4-16-18-15-16-5-15 1-6 2 0 0-8 2-13 6-10 11-6 15-1 8 0 2ZM0-2C4-16 18-15 16-5 15 1 6 2 0 0 8 2 13 6 10 11 6 15 1 8 0 2Z" fill="${a}"/><circle cx="-10" cy="-6" r="3" fill="${b}"/><circle cx="10" cy="-6" r="3" fill="${b}"/></g><path d="M0-7V8" stroke="#3b2a2a" stroke-width="3" stroke-linecap="round"/><path d="M0-7q-1-5-5-6M0-7q1-5 5-6" fill="none" stroke="#3b2a2a" stroke-width="1.3"/>`);
const FLY = {
  b1: butterfly('#ff8a3d', '#fff2c9'), b2: butterfly('#4f8df5', '#d6ecff'), b3: butterfly('#ef5fa7', '#ffe1f0'), b4: butterfly('#ffffff', '#ffd04d'), b5: butterfly('#8d62e8', '#ffd76b'),
  bee: pic(32, 28, '<g class="buzz" style="transform-origin:0 -6px"><ellipse cx="-4" cy="-9" rx="5" ry="7.5" fill="#fff" opacity=".85" transform="rotate(-18 -4 -9)"/><ellipse cx="4" cy="-9" rx="5" ry="7.5" fill="#fff" opacity=".85" transform="rotate(18 4 -9)"/></g><ellipse rx="11.5" ry="8" fill="#ffc928"/><path d="M-4-7.300V7.300M2-7.800V7.800" stroke="#3a2a1e" stroke-width="3.6"/><circle cx="8" cy="-1.500" r="1.7" fill="#3a2a1e"/><path d="M-11 0l-4-1.500 4 3Z" fill="#3a2a1e"/>'),
  dragon: pic(44, 36, '<g class="buzz"><ellipse cx="-11" cy="-5" rx="11" ry="3.6" fill="#d9f6ff" transform="rotate(14 -11 -5)"/><ellipse cx="11" cy="-5" rx="11" ry="3.6" fill="#d9f6ff" transform="rotate(-14 11 -5)"/><ellipse cx="-10" cy="1" rx="10" ry="3.2" fill="#bdeaf9" transform="rotate(-10 -10 1)"/><ellipse cx="10" cy="1" rx="10" ry="3.2" fill="#bdeaf9" transform="rotate(10 10 1)"/></g><path d="M0-7V17" stroke="#167c9c" stroke-width="3.6" stroke-linecap="round"/><circle cy="-9" r="4.5" fill="#1f9cc2"/>'),
};
const WALK = { // ყველა მარჯვნივ იყურება
  ladybug: pic(28, 22, '<g class="step"><path d="M-7 7v3M0 7v3M6 7v3" stroke="#2b2020" stroke-width="2.4" stroke-linecap="round"/><circle cx="9" cy="2" r="5" fill="#2b2020"/><circle cx="10.500" cy=".5" r="1.4" fill="#fff"/><path d="M-12 8A11 11 0 0 1 10 8Z" fill="#e8372f"/><circle cx="-6" cy="3" r="2" fill="#2b2020"/><circle cx="1" cy="1" r="2" fill="#2b2020"/><circle cx="4" cy="6" r="1.6" fill="#2b2020"/></g>'),
  snail: pic(40, 30, '<g class="inch"><path d="M-17 13Q-10 7 4 8Q9 8 10 0Q11-5 15-4T18 2Q18 13 8 13Z" fill="#f2c48d"/><path d="M13-4l-1-7M16-4l3-6" stroke="#f2c48d" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="-11" r="1.8" fill="#3b2a2a"/><circle cx="19" cy="-10" r="1.8" fill="#3b2a2a"/></g><circle cx="-4" cy="0" r="11" fill="#c9703d"/><path d="M-4 0a3 3 0 1 1 3 3a6.500 6.500 0 1 1 3-8" fill="none" stroke="#8d4722" stroke-width="2.6" stroke-linecap="round"/>'),
  caterpillar: pic(46, 24, '<g class="inch"><circle cx="-16" cy="4" r="6" fill="#6fbf3f"/><circle cx="-8" cy="2" r="6.500" fill="#8bd552"/><circle cy="3" r="6.500" fill="#6fbf3f"/><circle cx="8" cy="2" r="6.500" fill="#8bd552"/><circle cx="16" cy="-1" r="7.500" fill="#ffb13d"/><circle cx="18.500" cy="-2.500" r="1.7" fill="#3b2a2a"/><path d="M14-8l-2-4M18-8l2-4" stroke="#3b2a2a" stroke-width="1.6" stroke-linecap="round"/></g>'),
  bunny: pic(44, 44, '<ellipse cy="19" rx="15" ry="3" fill="#1d5a35" opacity=".22"/><g class="hop"><path d="M5-6Q-1-22 5-21T10-7ZM11-6Q10-22 16-20T14-6Z" fill="#fffaf4"/><path d="M7-9Q4-18 6-18T9-9Z" fill="#ffb7c5"/><ellipse cx="-4" cy="8" rx="14" ry="10" fill="#fffaf4"/><circle cx="-17" cy="5" r="5" fill="#fff"/><circle cx="10" cy="-1" r="9" fill="#fffaf4"/><circle cx="13" cy="-2.500" r="1.7" fill="#3b2a2a"/><circle cx="18.500" cy="0" r="1.6" fill="#ff8fa6"/><ellipse cx="-8" cy="17" rx="7" ry="3" fill="#ece2d8"/><ellipse cx="7" cy="17" rx="5" ry="2.6" fill="#ece2d8"/></g>'),
  hedgehog: pic(46, 32, '<ellipse cy="13" rx="17" ry="3" fill="#1d5a35" opacity=".22"/><g class="step"><path d="M-9 9v4M3 9v4" stroke="#c99768" stroke-width="4" stroke-linecap="round"/><path d="M-19 9l-3-6 5-1-2-7 6 1 0-7 6 3 3-6 4 5 5-4 1 7 5 0-2 15Z" fill="#7b5436"/><path d="M6 10Q3-4 12-4Q18-2 22 5Q20 10 6 10Z" fill="#f0c797"/><circle cx="22" cy="4.500" r="2.2" fill="#3b2a2a"/><circle cx="14" cy="1.500" r="1.6" fill="#3b2a2a"/></g>'),
  frog: pic(42, 40, '<ellipse cy="17" rx="15" ry="3" fill="#1d5a35" opacity=".22"/><g class="hop"><ellipse cy="7" rx="14" ry="9" fill="#58bd4b"/><ellipse cy="10" rx="9" ry="5" fill="#d8f2b8"/><path d="M-13 14h-6M13 14h6" stroke="#3f9d38" stroke-width="5" stroke-linecap="round"/><circle cx="-7" cy="-4" r="5" fill="#58bd4b"/><circle cx="7" cy="-4" r="5" fill="#58bd4b"/><circle cx="-7" cy="-5" r="3" fill="#fff"/><circle cx="7" cy="-5" r="3" fill="#fff"/><circle cx="-6" cy="-5" r="1.6" fill="#22301f"/><circle cx="8" cy="-5" r="1.6" fill="#22301f"/><path d="M-6 4q6 4 12 0" fill="none" stroke="#2c6b2a" stroke-width="1.8" stroke-linecap="round"/></g>'),
};
const BIRD = pic(44, 34, '<path d="M-20 3l9-2 0 6Z" fill="#2f78c4"/><ellipse rx="13" ry="8" cy="3" fill="#4a9be8"/><ellipse cx="2" cy="6" rx="8" ry="4.500" fill="#e4f3ff"/><circle cx="11" cy="-2" r="6.500" fill="#4a9be8"/><path d="M17-3l6 2-6 2Z" fill="#ffb02e"/><circle cx="13" cy="-3" r="1.5" fill="#22303a"/><path class="wing" d="M-6 1Q-10-15 2-15Q5-6 4 1Z" fill="#2f78c4"/>');
const WALKERS = ['ladybug bunny snail caterpillar hedgehog', 'hedgehog snail bunny ladybug', 'caterpillar frog ladybug snail', 'bunny ladybug hedgehog caterpillar', 'frog snail frog ladybug', 'ladybug hedgehog caterpillar bunny'].map(x => x.split(' '));
const FLYERS = ['b1 bee b2 b3 bee', 'b4 b2 bee b5', 'b2 dragon b1 bee', 'b3 b4 bee b5', 'dragon b2 dragon b4', 'bee b1 b5 bee'].map(x => x.split(' '));
const glade = (i, H) => { const x = roadX(i + .3) > CX ? 78 : 312, y = H - FOOT - (i + .3) * STEP; return gap(x, y, 30, H) > 84 ? { x, y, w: 56 } : null; }; // მინდორი, სადაც ცხოველი დადის

function critters(H, top, night) {
  const out = [], add = (cls, x, y, k, s, body, z = 1) => { out.push(`<i class="bug${cls}" data-y="${y.toFixed(0)}" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px"><span class="go" style="--k:${k};--s:${s.toFixed(1)}s;--o:${(-rnd() * s).toFixed(1)}s"><span style="display:block;transform:scale(${z})">${body}</span></span></i>`); };
  for (let i = -1; i <= top + 2; i++) {
    seed = 104729 * (i + 5) % 2147483647; rnd(); rnd(); const b = floor(max(0, i) / 10) % LANDS.length, y = H - FOOT - i * STEP;
    const q = glade(i, H), w = WALKERS[b], animal = w[(i + 10) % w.length];
    if (q && i % 2 === 0) add('', q.x, q.y, 'walk', { snail: 34, caterpillar: 26, ladybug: 16, hedgehog: 13 }[animal] || 8, WALK[animal]);
    if (night) { for (let k = 0; k < 3; k++) add(' lit', 40 + rnd() * 310, y + rnd() * 90, k % 2 ? 'roam1' : 'roam2', 13 + rnd() * 8, '<span class="glow" style="display:block"></span>', .7 + rnd() * .4); continue; }
    const f = FLYERS[b], n = i % 2; for (let k = 0; k < n; k++) { const id = f[floor(rnd() * f.length)]; add('', 70 + rnd() * 250, y + rnd() * 80, id === 'bee' ? 'bee' : id === 'dragon' ? 'dash' : k + i & 1 ? 'roam1' : 'roam2', id === 'bee' ? 7 + rnd() * 3 : 10 + rnd() * 6, FLY[id]); }
    if (i % 5 === 2) add('', -20, y, 'cross', 17 + rnd() * 6, BIRD);
  }
  return out.join('');
}

function garden(H, side, cur) {
  const glades = []; for (let i = -1; i <= (H - FOOT) / STEP; i++) { const q = glade(i, H); if (q) glades.push(q); }
  const out = [], put = (k, x, y, s) => { const [w, h] = P[k]; if (k !== 'tuft') for (const q of glades) if (abs(q.x - x) < q.w + w * s * .8 && y > q.y - 22 && y - h * s < q.y + 16) return false; if (gap(x, y, h * s, H) < w * s + 36) return false; for (const q of out) if (abs(q.y - y) < 24 && abs(q.x - x) < (q.w + w * s) * .72) return false; out.push({ k, x, y, s, w: w * s }); return true; };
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

export const present = `<svg class="gb" viewBox="0 0 88 96" aria-hidden="true"><rect x="10" y="40" width="68" height="50" rx="8" fill="#f0457a"/><rect x="10" y="40" width="68" height="10" fill="#c92c5e"/><rect x="4" y="26" width="80" height="20" rx="7" fill="#ff6b97"/><path d="M36 26h16v64H36Z" fill="#ffd23f"/><path d="M44 26C30 28 14 22 20 11S40 10 44 26ZM44 26C58 28 74 22 68 11S48 10 44 26Z" fill="#ffd23f" stroke="#e7a80f" stroke-width="3" stroke-linejoin="round"/></svg>`;

// რუკის ფერები უფრო მშვიდია: გაჯერება იკლებს
const soft = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255], g = c[0] * .3 + c[1] * .59 + c[2] * .11; return '#' + c.map(v => Math.round((g + (v - g) * .56) * .95).toString(16).padStart(2, '0')).join(''); };
/* el: გადასახვევი ეკრანი; hero: მცენარის ნახატი; onPick(ლეველი) */
export function createMap(el, { onPick, calm }) {
  let raf = 0; const eye = new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { root: el, rootMargin: '160px' });
  return {
    stop() { cancelAnimationFrame(raf); eye.disconnect(); },
    // best: ლეველების შედეგები, cur: შემდეგი ლეველი, from: საიდან გადავიდეს მცენარე
    show({ best, cur, from = cur, hero, pass, night, gifts = [] }) {
      cancelAnimationFrame(raf);
      const top = min(TOTAL - 1, cur + AHEAD), H = FOOT + top * STEP + 330, y = t => H - FOOT - t * STEP, side = max(70, (el.clientWidth - 390) / 2 + 40);
      const last = top + 3; let d = ''; for (let t = -3; t <= last; t += .125) d += `${d ? 'L' : 'M'}${roadX(t).toFixed(1)} ${y(t).toFixed(1)}`;
      let g = ''; const N = floor((H + 200) / STEP) + 1; for (let i = -2; i <= N; i += 10) { const b = i < 0 ? 0 : floor(i / 10) * 10; g += `<stop offset="${min(1, max(0, 1 - (FOOT + (b + 1.5) * STEP) / H)).toFixed(4)}" stop-color="${land(b)[0]}"/><stop offset="${min(1, max(0, 1 - (FOOT + (b + 8) * STEP) / H)).toFixed(4)}" stop-color="${land(b)[0]}"/>`; }
      const stops = g.match(/<stop[^>]*>/g).reverse().join('');
      const paint = (c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
      let nodes = '', petals = '';
      for (let i = 0; i <= top; i++) {
        const b = best[i] || 0, s = b < pass(i) ? 0 : b >= 5 ? 3 : b === 4 ? 2 : 1, state = i === cur ? 'cur' : s ? 'done' : 'lock';
        if (i % 10 === 9) petals += `<g transform="translate(${roadX(i).toFixed(1)} ${y(i)})">${ring(9, a => `<circle cy="-33" r="15" fill="${state === 'lock' ? '#dfe8dc' : '#ff9fc0'}" transform="rotate(${a})"/>`)}</g>`;
        nodes += `<button class="node ${state}" data-l="${i}" style="left:${roadX(i).toFixed(1)}px;top:${y(i)}px" aria-label="ლეველი ${i + 1}${state === 'lock' ? ', დაკეტილია' : s ? `, ${s} ვარსკვლავი` : ''}"${state === 'lock' ? ' aria-disabled="true"' : ''}><b>${i + 1}</b>${s ? `<span>${star(1)}${star(s > 1)}${star(s > 2)}</span>` : ''}</button>`;
        if (gifts.includes(i + 1) && !s) { const left = roadX(i) > CX; nodes += `<span class="present" style="left:${(roadX(i) + (left ? -78 : 36)).toFixed(0)}px;top:${y(i) - 34}px">${present}</span>`; }
      }
      const calmDown = s => s.replace(/#[0-9a-f]{6}\b/gi, soft);
      el.innerHTML = `<div class="land" style="height:${H}px"><svg class="ground" width="390" height="${H}" viewBox="0 0 390 ${H}" aria-hidden="true">${calmDown(defs)}<defs><linearGradient id="mg" x2="0" y2="1">${calmDown(stops)}</linearGradient></defs><rect x="${-side - 40}" y="-700" width="${470 + side * 2}" height="${H + 1400}" fill="url(#mg)"/>
${paint('#2b4a35', 62, 'opacity=".18" transform="translate(0 7)"')}${paint('#9c8562', 58)}${paint('#e3d3b1', 50)}${paint('#fff3d6', 5, 'stroke-dasharray="1 17" opacity=".9"')}${petals}${garden(H, side, cur)}</svg>${nodes}${calmDown(critters(H, top, night))}<svg class="me" viewBox="40 60 240 310" aria-hidden="true">${hero}</svg><svg class="fog" width="390" height="240" viewBox="0 0 390 240" aria-hidden="true">${clouds(side)}</svg></div>`;
      eye.disconnect(); el.querySelectorAll('.bug').forEach(b => eye.observe(b));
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
