// დაყენების ვიდეო. ფაილებს src/video/render.mjs წერს
export function createTour(el, { ios }) {
  const ua = navigator.userAgent, v = Number(/Version\/(\d+)/.exec(ua)?.[1] || 0);
  const file = { ios: /CriOS/.test(ua) ? 'chromeios' : ios && v && v < 26 ? 'safari' : 'safari26', droid: /SamsungBrowser/.test(ua) ? 'samsung' : 'android' };
  el.innerHTML = `<div class="t-tabs" role="group" aria-label="ტელეფონი"><button type="button" data-os="ios">iPhone</button><button type="button" data-os="droid">Android</button></div><video controls muted loop playsinline preload="auto" disablepictureinpicture controlslist="nodownload noremoteplayback" aria-label="ვიდეო: როგორ დავამატო აპი მთავარ ეკრანზე"></video>`;
  const video = el.querySelector('video'); video.muted = true;
  const set = os => {
    el.querySelectorAll('[data-os]').forEach(b => b.setAttribute('aria-pressed', b.dataset.os === os));
    video.poster = `video/${file[os]}.webp?v=20`; video.src = `video/${file[os]}.mp4?v=20`; video.play().catch(() => {}); // თუ ტელეფონი ავტომატურ ჩართვას კრძალავს, ღილაკი ჩანს
  };
  el.querySelectorAll('[data-os]').forEach(b => { b.onclick = () => set(b.dataset.os); });
  return { start() { set(ios ? 'ios' : 'droid'); }, stop() { video.pause(); } };
}
