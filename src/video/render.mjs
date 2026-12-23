// npm run video: სცენებს კადრ-კადრ იღებს Chrome-ში და ffmpeg-ით mp4-ად ინახავს
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';
const FPS = 25, CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const FF = process.env.FFMPEG || execFileSync('python', ['-c', 'import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())']).toString().trim();
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['safari26', 'safari', 'chromeios', 'android', 'samsung'];
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = createServer(async (q, r) => { try { const p = q.url.split('?')[0]; if (p.includes('..')) throw 0; const b = await readFile('.' + p); r.writeHead(200, { 'content-type': TYPE[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${srv.address().port}/src/video/tutorial.html`;
const dir = await mkdtemp(join(tmpdir(), 'yv-video-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const ws = new WebSocket(await new Promise((ok, no) => { let s = ''; chrome.stderr.on('data', d => { s += d; const m = /ws:\/\/\S+/.exec(s); if (m) ok(m[0]); }); setTimeout(() => no(new Error('chrome: ' + s)), 15e3); }));
await new Promise(r => { ws.onopen = r; });
let n = 0; const wait = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data), w = wait.get(m.id); if (w) { wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } };
const cdp = (method, params = {}, sessionId) => new Promise((a, b) => { wait.set(++n, [a, b]); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
// დრო ხელით მიდის: ტაიმერებიც და ანიმაციებიც, ამიტომ კადრი არ იკარგება
const CLOCK = `{ let now = 0, q = [], k = 0; window.setTimeout = (f, ms = 0) => { q.push([now + ms, ++k, f]); return k; }; window.clearTimeout = i => { q = q.filter(e => e[1] !== i); };
const seen = new WeakSet(); window.tick = async dt => { now += dt; for (;;) { q.sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (!q.length || q[0][0] > now) break; q.shift()[2](); await 0; await 0; await 0; }
for (const a of document.getAnimations()) { if (!seen.has(a)) { seen.add(a); a.pause(); a.currentTime = 0; continue; } const end = a.effect.getComputedTiming().endTime; if (a.currentTime >= end) continue; const t = a.currentTime + dt; if (t >= end) a.finish(); else a.currentTime = t; } return !!document.body.dataset.done; }; }`;
async function shoot(id) {
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' }), { sessionId: s } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  const js = async x => { const r = await cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await cdp('Page.enable', {}, s); await cdp('Emulation.setDeviceMetricsOverride', { width: 360, height: 540, deviceScaleFactor: 2, mobile: false }, s);
  await cdp('Page.navigate', { url: base }, s); for (let i = 0; i < 100 && !await js('!!window.film'); i++) await new Promise(r => setTimeout(r, 100));
  await js(CLOCK); await js(`window.film('${id}').catch(e => { window.bad = e.stack; }); Promise.all([document.fonts.load('700 20px G', 'ა'), ...['/docs/plants.webp', '/docs/icon-192.png'].map(u => { const i = new Image(); i.src = u; return i.decode(); })]).then(() => 1)`);
  const out = `docs/video/${id}.mp4`, ff = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-threads', '2', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  let f = 0; for (; f < FPS * 60; f++) { if (await js(`tick(${f ? 1000 / FPS : 0})`)) break; const { data } = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 95 }, s); if (!ff.stdin.write(Buffer.from(data, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  const bad = await js('window.bad || ""'); ff.stdin.end(); const code = await new Promise(r => ff.on('close', r)); if (bad || code) throw new Error(id + ' ' + bad + code);
  await cdp('Target.closeTarget', { targetId }); console.log(id, (f / FPS).toFixed(1) + 's', Math.round((await stat(out)).size / 1024) + 'KB');
}
try { await Promise.all(ids.map(shoot)); } finally { const gone = new Promise(r => chrome.on('close', r)); cdp('Browser.close').catch(() => {}); const late = setTimeout(() => chrome.kill(), 5000); await gone; clearTimeout(late); srv.close(); await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {}); }
process.exit(0);
