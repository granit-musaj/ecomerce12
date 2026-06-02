/**
 * One-off: resolve GSMArena bigpic URLs via search results page.
 * Run: node scripts/resolve-gsm-images.js
 */
const https = require('https');

const QUERIES = [
  ['Apple Watch SE 2', 'Apple Watch SE 2023'],
  ['Apple Watch Series 9'],
  ['Apple Watch Ultra 2'],
  ['Garmin Forerunner 265', 'Forerunner 265'],
  ['Garmin Instinct 2', 'Instinct 2'],
  ['Garmin Venu 3', 'Venu 3'],
  ['Huawei Watch Fit 3', 'Watch Fit 3'],
  ['Huawei Watch GT 4'],
  ['Huawei Watch Ultimate'],
  ['Galaxy Watch 6', 'Samsung Galaxy Watch6'],
  ['Galaxy Watch 6 Classic'],
  ['Galaxy Watch FE'],
  ['Samsung Galaxy S24', 'Galaxy S24 5G'],
  ['Samsung Galaxy S24 Ultra'],
  ['OnePlus Nord 3', 'OnePlus Nord 3 5G'],
];

function fetchText(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchText(res.headers.location).then(resolve).catch(reject);
          return;
        }
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => resolve({ status: res.statusCode, data }));
      }
    );
    req.on('error', reject);
    req.setTimeout(20000, () => {
      req.destroy();
      reject(new Error('timeout'));
    });
  });
}

function headOk(url) {
  return new Promise((resolve) => {
    const req = https.request(
      url,
      { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } },
      (res) => resolve(res.statusCode === 200)
    );
    req.on('error', () => resolve(false));
    req.setTimeout(10000, () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
}

function scoreMatch(query, title) {
  const q = normalize(query).split(' ').filter(Boolean);
  const t = normalize(title);
  let hits = 0;
  for (const w of q) {
    if (t.includes(w)) hits += 1;
  }
  if (t.includes(normalize(query))) hits += 5;
  return hits;
}

async function searchBigpic(query) {
  const q = encodeURIComponent(query);
  const url = `https://www.gsmarena.com/results.php3?sQuickSearch=yes&sName=${q}`;
  const { status, data } = await fetchText(url);
  if (status !== 200) return { img: null, title: null };

  const rows = [...data.matchAll(/<li>\s*<a href="([a-z0-9_]+-\d+\.php)"><img[^>]+src="([^"]+)"[^>]*><strong>\s*<span class="lheight0">([^<]+)/gi)];
  if (!rows.length) {
    const pageMatch = data.match(/href="([a-z0-9_]+-\d+\.php)"/i);
    if (!pageMatch) return { img: null, title: null };
    rows.push([null, pageMatch[1], '', '']);
  }

  let best = null;
  let bestScore = -1;
  for (const row of rows) {
    const [, page, thumb, title] = row;
    const s = scoreMatch(query, title || query);
    if (s > bestScore) {
      bestScore = s;
      best = { page, thumb, title: (title || '').trim() };
    }
  }
  if (!best?.page) return { img: null, title: null };

  const pageUrl = `https://www.gsmarena.com/${best.page}`;
  const page = await fetchText(pageUrl);
  if (page.status !== 200) return { img: null, title: best.title };

  const og = page.data.match(/property="og:image"\s+content="([^"]+)"/i);
  const pic = og?.[1] || page.data.match(/https:\/\/fdn2\.gsmarena\.com\/vv\/bigpic\/[a-z0-9-]+\.jpg/i)?.[0];
  return { img: pic || null, title: best.title };
}

(async () => {
  for (const variants of QUERIES) {
    const label = variants[0];
    try {
      let best = { img: null, title: null, ok: false, q: label };
      for (const q of variants) {
        const { img, title } = await searchBigpic(q);
        const ok = img ? await headOk(img) : false;
        if (ok && scoreMatch(label, title || q) >= scoreMatch(label, best.title || '')) {
          best = { img, title, ok, q };
        }
        await new Promise((r) => setTimeout(r, 350));
      }
      console.log(JSON.stringify(best));
    } catch (e) {
      console.log(JSON.stringify({ q: label, error: e.message }));
    }
  }
})();
