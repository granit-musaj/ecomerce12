const https = require('https');

const CANDIDATES = {
  'ASUS ROG Strix G16': [
    'https://dlcdnwebimgs.asus.com/gain/3ACD2E5F-8B5A-4B5A-9B5A-5A5A5A5A5A5A/w692/h436/crop/w692-fnd25-00000000-gaming-rog-strix-g16-2024.png',
    'https://store.storeimages.cdn-apple.com/4982/as/images.iphone_15_pro_max_deep_purple_hero/iphone_15_pro_max_deep_purple_hero.jpg',
  ],
  'Logitech G502 X': [
    'https://resource.logitechg.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g502x-corded/gallery/g502x-corded-gallery-1-white.png',
  ],
  'Razer DeathAdder V3': [
    'https://assets.razerzone.com/eeimages/razer-products/deathadder-v3/deathadder-v3-500x500.png',
    'https://hybrismediaprd.blob.core.windows.net/sys-master-prod/hc1/h0f/9953611038750/deathadder-v3.png',
  ],
  'Corsair K70 RGB': [
    'https://cwsmgmt.corsair.com/media/catalog/product/c/o/corsair-k70-rgb-pro-mechanical-gaming-keyboard-gallery-01.png',
    'https://cwsmgmt.corsair.com/media/catalog/product/k/7/0/k70_rgb_pro_01.png',
  ],
  'SteelSeries Rival 5': [
    'https://media.steelseriescdn.com/thumbnails/638/500/rival-5-gallery-01.png',
    'https://media.steelseriescdn.com/thumbnails/638/500/rival-5-gallery-01.png',
  ],
  'Dell XPS 13': [
    'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9340/media-gallery/notebook-xps-13-9340-nt-blue-gallery-4.psd?fmt=png-alpha&wid=1200',
  ],
  'Samsung Odyssey G5 32': [
    'https://image-us.samsung.com/SamsungUS/home/monitors/gaming-monitors/g50/g50-32-lc32g50tqnnxza-001-720x480.jpg',
    'https://images.samsung.com/is/image/samsung/p6pcommon/global/galaxy-watch/galaxy-watch6-classic/galaxy-watch6-classic-47mm-silver-1.png',
  ],
};

function head(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
      resolve({ url, ok: r.statusCode >= 200 && r.statusCode < 400, code: r.statusCode });
    });
    req.on('error', (e) => resolve({ url, ok: false, code: e.message }));
    req.setTimeout(12000, () => {
      req.destroy();
      resolve({ url, ok: false, code: 'timeout' });
    });
    req.end();
  });
}

function get(url) {
  return new Promise((resolve) => {
    https
      .get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
        if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
          get(r.headers.location).then(resolve);
          return;
        }
        let d = '';
        r.on('data', (c) => (d += c));
        r.on('end', () => resolve({ ok: r.statusCode === 200, len: d.length, url }));
      })
      .on('error', () => resolve({ ok: false, url }));
  });
}

(async () => {
  for (const [name, urls] of Object.entries(CANDIDATES)) {
    for (const u of urls) {
      const h = await head(u);
      if (!h.ok) {
        const g = await get(u);
        console.log(name, g.ok ? 'GET-OK' : 'FAIL', u.slice(0, 90));
      } else console.log(name, 'HEAD-OK', u.slice(0, 90));
    }
  }
})();
