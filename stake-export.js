/* Stake slot list exporter
   1. Open https://stake.com/casino/group/slots (logged in or not) in Brave/Chrome.
   2. Press F12 > Console. If it asks, type:  allow pasting   and press Enter.
   3. Paste this whole file and press Enter. Leave the tab open and visible.
   It clicks "Load more" until every slot is loaded (a few minutes for 3000+),
   then downloads slots.json. Upload that file to your GitHub repo to replace the old one. */
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const tiles = () => document.querySelectorAll('a[href*="/casino/games/"]');
  const moreBtn = () => [...document.querySelectorAll('button')].find(b => /load more|näita rohkem|lae rohkem/i.test(b.textContent) && !b.disabled);
  let last = -1, stuck = 0;
  console.log('%cLoading all slots… keep this tab open', 'font-weight:bold;color:#e9b949');
  while (stuck < 4) {
    const n = tiles().length;
    if (n === last) stuck++; else { stuck = 0; last = n; console.log(n + ' slots loaded'); }
    const b = moreBtn();
    if (b) { b.scrollIntoView({ block: 'center' }); b.click(); }
    else window.scrollTo(0, document.body.scrollHeight);
    await sleep(1500);
  }
  // scroll through once so lazy pictures get their real address
  for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { window.scrollTo(0, y); await sleep(120); }

  const pretty = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const pickSrc = img => {
    if (!img) return '';
    const set = img.getAttribute('srcset') || img.dataset.srcset || '';
    const fromSet = set.split(',').map(x => x.trim().split(' ')[0]).filter(Boolean).pop();
    const u = img.currentSrc || img.src || img.dataset.src || fromSet || '';
    return /^https:\/\//.test(u) ? u : '';
  };
  const seen = new Map();
  for (const a of tiles()) {
    const slug = (a.getAttribute('href').split('/casino/games/')[1] || '').split(/[?#/]/)[0];
    if (!slug || seen.has(slug)) continue;
    const img = a.querySelector('img');
    const name = (img && img.alt && img.alt.trim()) || (a.getAttribute('aria-label') || '').trim() || (a.title || '').trim() || pretty(slug);
    // provider: Stake slugs usually start with it, e.g. "pragmatic-play-gates-of-olympus"; leave empty if unsure
    seen.set(slug, { name, slug, img: pickSrc(img) });
  }
  const list = [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
  const blob = new Blob([JSON.stringify(list, null, 0).replace(/},{/g, '},\n{')], { type: 'application/json' });
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'slots.json' });
  document.body.appendChild(link); link.click(); link.remove();
  console.log('%cDone: ' + list.length + ' slots saved to slots.json (' + list.filter(x => x.img).length + ' with pictures)', 'font-weight:bold;color:#5fd39a');
})();
