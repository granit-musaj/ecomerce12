const https = require('https');

const PAGES = {
  'ASUS ROG Strix G16': 'https://www.asus.com/laptops/for-gaming/rog-strix/rog-strix-g16-2024/',
  'ASUS Vivobook 15': 'https://www.asus.com/laptops/for-home/vivobook/vivobook-15-x1504/',
  'ASUS Zenbook 14': 'https://www.asus.com/laptops/for-work/zenbook/zenbook-14-ux3405/',
  'Dell XPS 13': 'https://www.dell.com/en-us/shop/dell-laptops/xps-13-laptop/spd/xps-13-9340-laptop',
  'Dell Inspiron 15': 'https://www.dell.com/en-us/shop/dell-laptops/inspiron-15-3520-laptop/spd/inspiron-15-3520-laptop',
  'Dell G15 Gaming': 'https://www.dell.com/en-us/shop/dell-laptops/g15-gaming-laptop/spd/g15-5530-gaming-laptop',
  'HP Pavilion 15': 'https://www.hp.com/us-en/shop/pdp/hp-pavilion-15-eg3000',
  'HP Spectre x360': 'https://www.hp.com/us-en/shop/pdp/hp-spectre-x360-2-in-1-laptop-14-ef2000',
  'HP Victus 16': 'https://www.hp.com/us-en/shop/pdp/victus-gaming-laptop-16-r1000',
  'Lenovo Legion 5': 'https://www.lenovo.com/us/en/p/laptops/legion-laptops/legion-5-series/Legion-5-15IRX9/82XV00ABUS',
  'Lenovo IdeaPad Slim 5': 'https://www.lenovo.com/us/en/p/laptops/ideapad/ideapad-slim-5-series/IdeaPad-Slim-5-14IMH9/83HM0001US',
  'Lenovo ThinkPad X1 Carbon': 'https://www.lenovo.com/us/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-12/21KC0001US',
  'Logitech G502 X': 'https://www.logitechg.com/en-us/products/gaming-mice/g502-x-wired-lightforce.html',
  'Razer DeathAdder V3': 'https://www.razer.com/gaming-mice/razer-deathadder-v3',
  'Corsair K70 RGB': 'https://www.corsair.com/us/en/p/keyboards/k70-rgb-pro/k70-rgb-pro-mechanical-gaming-keyboard-cherry-mx-switches-na-layout-black-chn-911903b-na',
  'Samsung Odyssey G5 32': 'https://www.samsung.com/us/computing/monitors/gaming/32-g55c-gaming-monitor-lc32g55tqbuxza/',
  'Dell UltraSharp U2723QE': 'https://www.dell.com/en-us/shop/dell-ultrasharp-27-4k-usb-c-hub-monitor-u2723qe/apd/210-bdqh/monitors-monitor-accessories',
};

function fetch(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0' } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 5) {
          const next = res.headers.location.startsWith('http') ? res.headers.location : new URL(res.headers.location, url).href;
          fetch(next, redirects + 1).then(resolve).catch(reject);
          return;
        }
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve({ status: res.statusCode, data: data.slice(0, 500000) }));
      })
      .on('error', reject);
  });
}

(async () => {
  for (const [name, page] of Object.entries(PAGES)) {
    try {
      const { status, data } = await fetch(page);
      const og =
        data.match(/property="og:image"\s+content="([^"]+)"/i)?.[1] ||
        data.match(/content="([^"]+)"\s+property="og:image"/i)?.[1] ||
        data.match(/"image"\s*:\s*"([^"]+)"/)?.[1];
      console.log(JSON.stringify({ name, status, og: og?.slice(0, 200) }));
    } catch (e) {
      console.log(JSON.stringify({ name, error: e.message }));
    }
    await new Promise((r) => setTimeout(r, 500));
  }
})();
