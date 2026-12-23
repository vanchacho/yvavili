// პატარა მელოდია, რომელსაც ტელეფონი თვითონ უკრავს (ფაილი არ სჭირდება)
const DAY = { bpm: 116, wave: 'triangle', len: .28, mel: [72, 0, 76, 79, 0, 76, 74, 0, 72, 0, 69, 72, 74, 0, 67, 0, 72, 0, 76, 79, 0, 81, 79, 0, 76, 74, 72, 74, 72, 0, 0, 0], bass: [48, 53, 45, 43, 48, 53, 55, 48] };
const NIGHT = { bpm: 66, wave: 'sine', len: .9, mel: [76, 0, 79, 0, 76, 0, 72, 0, 74, 0, 76, 0, 67, 0, 0, 0, 69, 0, 72, 0, 74, 0, 72, 0, 67, 0, 69, 0, 72, 0, 0, 0], bass: [48, 48, 43, 43, 53, 53, 43, 48] };
let ctx, timer, out;
const hz = n => 440 * 2 ** ((n - 69) / 12);
function note(t, n, len, vol, wave) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = wave; o.frequency.value = hz(n);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + .05);
}
// აბრუნებს ფუნქციას, რომელიც ამბობს, მერამდენე დარტყმაზეა მელოდია
export async function play(night) {
  stop(); ctx ||= new (window.AudioContext || window.webkitAudioContext)(); await ctx.resume();
  const s = night ? NIGHT : DAY, step = 30 / s.bpm, t0 = ctx.currentTime + .08; let i = 0;
  out = ctx.createGain(); out.gain.value = .5; out.connect(ctx.destination);
  const fill = () => { while (t0 + i * step < ctx.currentTime + .5) { const t = t0 + i * step, k = i % 32; if (s.mel[k]) { note(t, s.mel[k], s.len, .3, s.wave); note(t, s.mel[k] + 12, s.len * .5, .06, 'sine'); } if (k % 4 === 0) note(t, s.bass[k / 4], step * 3, .32, 'sine'); if (!night && k % 4 === 2) note(t, 96, .04, .05, 'square'); i++; } };
  fill(); timer = setInterval(fill, 120);
  return () => Math.max(0, (ctx.currentTime - t0) / (step * 2));
}
export function stop() { clearInterval(timer); if (out) { const o = out; o.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => o.disconnect(), 400); out = null; } }
