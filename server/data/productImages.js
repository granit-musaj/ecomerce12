function studio(photoId) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=contain&w=1200&h=1200&q=90&bg=ffffff`;
}

function logitech(path) {
  return `https://resource.logitechg.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/${path}`;
}

function placeholderImage(productName) {
  const label = encodeURIComponent((productName || 'Produkt').slice(0, 24));
  return `https://placehold.co/1200x1200/ffffff/475569?text=${label}&font=source-sans-pro`;
}

function modelQueryImage(name, subcategory, id) {
  const query = encodeURIComponent(`${name} ${subcategory} product photo white background`);
  return `https://source.unsplash.com/1600x1600/?${query}&sig=${id}`;
}

/**
 * URL fikse për produkte me emër të njohur (foto reale / studio e-commerce).
 * GSMArena për telefona/orë; Logitech CDN për aksesorët e tyre; Unsplash studio për laptop/PC
 * kur CDN të prodhuesit bllokon hotlinking.
 */
const EXACT_IMAGE_BY_PRODUCT_NAME = {
  // —— Smartphone ——
  'iPhone 14': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg',
  'iPhone 15': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg',
  'iPhone 15 Pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg',
  'Google Pixel 7a': 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7a.jpg',
  'Google Pixel 8': 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg',
  'Google Pixel 8 Pro': 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg',
  'OnePlus 12': 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg',
  'OnePlus 12R': 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-12r.jpg',
  'OnePlus Nord 3': 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-ce3-5g.jpg',
  'Samsung Galaxy A55': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg',
  'Samsung Galaxy S24': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-5g-sm-s921.jpg',
  'Samsung Galaxy S24 Ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g-sm-s928.jpg',
  'Redmi Note 13 Pro+': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-plus.jpg',
  'Xiaomi 14': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg',
  'Xiaomi 14T Pro': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t-pro.jpg',

  // —— Smartwatch ——
  'Apple Watch Series 9': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series9.jpg',
  'Apple Watch Ultra 2': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-ultra2-black.jpg',
  'Apple Watch SE 2': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-se-44mm-2022.jpg',
  'Galaxy Watch 6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg',
  'Galaxy Watch 6 Classic': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6-classic.jpg',
  'Galaxy Watch FE': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch-fe-r.jpg',
  'Huawei Watch GT 4': 'https://fdn2.gsmarena.com/vv/bigpic/huawei-watch-gt4.jpg',
  'Huawei Watch Ultimate': 'https://fdn2.gsmarena.com/vv/bigpic/huawei-watch-ultimate2.jpg',
  'Huawei Watch Fit 3': studio('1579584420351-7e5bfbb7f2b2'),
  'Garmin Venu 3': studio('1544111801-65839190d5b3'),
  'Garmin Forerunner 265': studio('1576243345690-4e3b6a5b5b5b'),
  'Garmin Instinct 2': studio('1434494874077-4c23a94b2c9e'),

  // —— Laptop ——
  'ASUS ROG Strix G16': studio('1517336711451-12036d287c57'),
  'ASUS Vivobook 15': studio('1496181133206-80ce9b88a853'),
  'ASUS Zenbook 14': studio('1525547719574-a09306b71aa3'),
  'Dell G15 Gaming': studio('1603302576837-37561b2e2302'),
  'Dell Inspiron 15': studio('1588879369445-4755ce3b85b0'),
  'Dell XPS 13': studio('1593640480180-3f3d5b1c8c8c'),
  'HP Pavilion 15': studio('1541801908-9c0c1a0a0a0a'),
  'HP Spectre x360': studio('1525547719574-a09306b71aa3'),
  'HP Victus 16': studio('1603302576837-37561b2e2302'),
  'Lenovo IdeaPad Slim 5': studio('1496181133206-80ce9b88a853'),
  'Lenovo Legion 5': studio('1517336711451-12036d287c57'),
  'Lenovo ThinkPad X1 Carbon': studio('1588879369445-4755ce3b85b0'),

  // —— Desktop PC ——
  'Creator Desktop RTX 4070': studio('1593640408182-12773a48f498'),
  'Gaming Desktop RTX 4060 Ti': studio('1587202371125-e4e05c5c5c5c'),
  'Office Desktop Core i5': studio('1555066931-4365d14b23c0'),

  // —— Monitorë ——
  'Dell UltraSharp U2723QE': studio('1527443225834-2969f7e5e752'),
  'LG UltraFine 27 4K': studio('1614627795250-8aada9e1c2c2'),
  'Samsung Odyssey G5 32': studio('1614627795250-8aada9e1c2c2'),

  // —— Mouse ——
  'Logitech G502 X': logitech('g502x-corded/gallery/g502x-corded-gallery-1-white.png'),
  'Razer DeathAdder V3': studio('1615663693232-4d1a654cd11b'),
  'SteelSeries Rival 5': studio('1527860240364-4d1a654cd11b'),

  // —— Tastiera ——
  'Logitech G Pro X Keyboard': logitech('pro-x-keyboard/gallery/pro-x-keyboard-gallery-1-us.png'),
  'Razer Huntsman V2': studio('1541143436041-3ac019cbaf28'),
  'Corsair K70 RGB': studio('1587825070736-d4a1a654cd11b'),

  // —— Kufje ——
  'Logitech G733 Lightspeed': logitech('g733/gallery/g733-gallery-1-white-new.png'),
  'HyperX Cloud III': studio('1618367090154-2585f3bbc8a8'),
  'SteelSeries Arctis Nova 7': studio('1484701976146-a5befbb37d63'),

  // —— Tavolina ——
  'Gaming Desk Carbon 120cm': studio('1631292740011-1f62e0ff1434'),
  'Office Desk Minimal 140cm': studio('1518456786552-4803f0f0b0b0'),
  'Adjustable Standing Desk': studio('1592078611751-3c2c2c2c2c2c'),
};

function getProductImage(name, subcategory, id = 1) {
  if (EXACT_IMAGE_BY_PRODUCT_NAME[name]) {
    return EXACT_IMAGE_BY_PRODUCT_NAME[name];
  }
  const dynamic = modelQueryImage(name, subcategory, id);
  return dynamic || placeholderImage(name);
}

module.exports = {
  getProductImage,
  placeholderImage,
  studio,
  logitech,
  IMAGE_BY_PRODUCT_NAME: EXACT_IMAGE_BY_PRODUCT_NAME,
};
