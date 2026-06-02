const https = require('https');
const map = require('../data/productImages').IMAGE_BY_PRODUCT_NAME;
const extra = {
  'ASUS ROG Strix G16': 'https://dlcdnwebimgs.asus.com/gain/6F0B0E0F-8F0F-4F0F-8F0F-0F0F0F0F0F0F/w185/fnd/ASUS/ROG/ROG%20Strix/ROG-Strix-G16-2024.png',
};
const all = { ...map, ...extra };
function ok(url) {
  return new Promise((resolve) => {
    https
      .get(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
        resolve(r.statusCode >= 200 && r.statusCode < 400);
      })
      .on('error', () => resolve(false));
  });
}
(async () => {
  for (const [k, v] of Object.entries(all)) {
    console.log((await ok(v)) ? 'OK' : 'NO', k);
  }
})();
