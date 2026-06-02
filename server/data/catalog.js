const { getProductImage } = require('./productImages');

const MAIN_CATEGORIES = [
  { id: 'smartphone', name: 'Smartphone', icon: '📱', desc: 'Telefonat më modernë dhe të kërkuar', color: 'from-blue-500 to-indigo-600' },
  { id: 'smartwatch', name: 'Smartwatch', icon: '⌚', desc: 'Orë inteligjente me GPS dhe monitorim shëndeti', color: 'from-violet-500 to-purple-700' },
  { id: 'pc-laptop', name: 'PC & Laptop', icon: '💻', desc: 'Laptop, monitorë dhe pajisje gaming për setup profesional', color: 'from-slate-600 to-slate-800' },
  { id: 'rroba', name: 'Rroba', icon: '👕', desc: 'Veshje casual dhe sportive nga marka të njohura', color: 'from-rose-500 to-pink-600' },
  { id: 'gjera-shtepiake', name: 'Gjëra Shtëpiake', icon: '🏠', desc: 'Produkte esenciale dhe dekorative për shtëpi', color: 'from-emerald-500 to-green-600' },
  { id: 'aksesore-vetura', name: 'Aksesorë për Vetura', icon: '🚗', desc: 'Aksesorë të domosdoshëm për komfort dhe siguri', color: 'from-amber-500 to-orange-600' },
];

function addItems(category, subcategory, brand, entries) {
  return entries.map((entry) => ({
    category,
    subcategory,
    brand,
    ...entry,
  }));
}

const CLOTHING_BRANDS = ['Nike', 'Adidas', 'Puma', 'Tommy Hilfiger', 'Calvin Klein'];
const CLOTHING_SUBCATS = [
  { key: 'Maica', basePrice: 24, variants: ['Classic Tee', 'Sport Dry-Fit Tee', 'Oversized Street Tee'] },
  { key: 'Pantallona', basePrice: 42, variants: ['Slim Fit Pants', 'Cargo Utility Pants', 'Athletic Joggers'] },
  { key: 'Xhempera', basePrice: 49, variants: ['Essential Hoodie', 'Zip Knit Sweater', 'Premium Crewneck'] },
  { key: 'Këpucë', basePrice: 69, variants: ['Running Shoes', 'Lifestyle Sneakers', 'Training Shoes'] },
];

const CLOTHING_PRODUCTS = CLOTHING_SUBCATS.flatMap((sub) =>
  CLOTHING_BRANDS.flatMap((brand) =>
    sub.variants.map((variant, idx) => ({
      category: 'Rroba',
      subcategory: sub.key,
      brand,
      name: `${brand} ${variant}`,
      description: `${sub.key} ${brand} me material cilësor dhe dizajn modern për përdorim ditor.`,
      price: sub.basePrice + idx * 9 + (brand.length % 5) * 3,
      discount: idx === 1 ? 10 : 0,
    }))
  )
);

const CATALOG_ITEMS = [
  ...addItems('Smartphone', 'Apple', 'Apple', [
    { name: 'iPhone 15 Pro', description: 'Kamerë Pro, ekran Super Retina XDR dhe performancë flagship.', price: 1199, discount: 8 },
    { name: 'iPhone 15', description: 'Balancë perfekte mes performancës dhe dizajnit premium.', price: 949, discount: 5 },
    { name: 'iPhone 14', description: 'Model i besueshëm me kamerë të avancuar dhe bateri të fortë.', price: 799, discount: 12 },
  ]),
  ...addItems('Smartphone', 'Samsung', 'Samsung', [
    { name: 'Samsung Galaxy S24 Ultra', description: 'Flagship me S Pen, zoom i fuqishëm dhe ekran AMOLED.', price: 1249, discount: 7 },
    { name: 'Samsung Galaxy S24', description: 'Smartphone i shpejtë me AI features dhe bateri gjithë-ditore.', price: 929, discount: 6 },
    { name: 'Samsung Galaxy A55', description: 'Mid-range premium me kamerë të qartë dhe ekran vibrant.', price: 499, discount: 10 },
  ]),
  ...addItems('Smartphone', 'Xiaomi', 'Xiaomi', [
    { name: 'Xiaomi 14', description: 'Kamerë Leica, performancë e lartë dhe karikim ultra i shpejtë.', price: 899, discount: 6 },
    { name: 'Xiaomi 14T Pro', description: 'Për performancë gaming dhe fotografi të detajuara.', price: 749, discount: 9 },
    { name: 'Redmi Note 13 Pro+', description: 'Opsion i fuqishëm me raport të shkëlqyer çmim/performancë.', price: 479, discount: 11 },
  ]),
  ...addItems('Smartphone', 'Google', 'Google', [
    { name: 'Google Pixel 8 Pro', description: 'Foto profesionale dhe Android i pastër me AI smart.', price: 999, discount: 8 },
    { name: 'Google Pixel 8', description: 'Eksperiencë smooth dhe kamera shumë e balancuar.', price: 799, discount: 7 },
    { name: 'Google Pixel 7a', description: 'Model kompakt me kamerë të fuqishme dhe softuer të pastër.', price: 499, discount: 10 },
  ]),
  ...addItems('Smartphone', 'OnePlus', 'OnePlus', [
    { name: 'OnePlus 12', description: 'Snapdragon flagship, ekran fluid dhe karikim super i shpejtë.', price: 899, discount: 7 },
    { name: 'OnePlus 12R', description: 'Performancë premium me çmim më të arsyeshëm.', price: 699, discount: 9 },
    { name: 'OnePlus Nord 3', description: 'Model i balancuar për përdorim ditor dhe multimedia.', price: 449, discount: 12 },
  ]),

  ...addItems('Smartwatch', 'Apple Watch', 'Apple Watch', [
    { name: 'Apple Watch Series 9', description: 'GPS, monitorim i zemrës dhe bateri për përdorim gjithë ditën.', price: 449, discount: 6 },
    { name: 'Apple Watch SE 2', description: 'Orë smart me funksione esenciale shëndeti dhe sporti.', price: 299, discount: 10 },
    { name: 'Apple Watch Ultra 2', description: 'Model premium për sport ekstrem me GPS preciz.', price: 899, discount: 4 },
  ]),
  ...addItems('Smartwatch', 'Samsung Galaxy Watch', 'Samsung Galaxy Watch', [
    { name: 'Galaxy Watch 6 Classic', description: 'Ekran AMOLED, GPS dhe monitorim i avancuar shëndeti.', price: 389, discount: 8 },
    { name: 'Galaxy Watch 6', description: 'Orë elegante me tracking të gjumit dhe aktivitetit.', price: 319, discount: 9 },
    { name: 'Galaxy Watch FE', description: 'Version ekonomik me funksione kryesore smart.', price: 229, discount: 12 },
  ]),
  ...addItems('Smartwatch', 'Garmin', 'Garmin', [
    { name: 'Garmin Venu 3', description: 'GPS i saktë, bateri e gjatë dhe analiza profesionale të stërvitjes.', price: 479, discount: 7 },
    { name: 'Garmin Forerunner 265', description: 'Orë sportive për vrapim dhe fitness me metrika të detajuara.', price: 429, discount: 8 },
    { name: 'Garmin Instinct 2', description: 'Dizajn robust me bateri të qëndrueshme dhe GPS outdoor.', price: 349, discount: 9 },
  ]),
  ...addItems('Smartwatch', 'Huawei Watch', 'Huawei Watch', [
    { name: 'Huawei Watch GT 4', description: 'Dizajn premium, monitorim zemre dhe bateri shumë e gjatë.', price: 299, discount: 10 },
    { name: 'Huawei Watch Fit 3', description: 'Smartwatch i lehtë për fitness dhe përdorim ditor.', price: 199, discount: 12 },
    { name: 'Huawei Watch Ultimate', description: 'Model flagship me materiale premium dhe GPS dual-band.', price: 749, discount: 5 },
  ]),

  ...addItems('PC & Laptop', 'Dell', 'Dell', [
    { name: 'Dell XPS 13', description: 'Laptop premium për punë profesionale dhe mobilitet.', price: 1399, discount: 7 },
    { name: 'Dell Inspiron 15', description: 'Laptop i balancuar për zyrë, studime dhe multimedia.', price: 829, discount: 10 },
    { name: 'Dell G15 Gaming', description: 'Gaming laptop me GPU të dedikuar dhe ftohje efektive.', price: 1199, discount: 8 },
  ]),
  ...addItems('PC & Laptop', 'HP', 'HP', [
    { name: 'HP Spectre x360', description: 'Laptop 2-in-1 premium me ekran të mprehtë OLED.', price: 1499, discount: 6 },
    { name: 'HP Pavilion 15', description: 'Laptop i besueshëm për përdorim ditor dhe produktivitet.', price: 799, discount: 11 },
    { name: 'HP Victus 16', description: 'Laptop gaming me performancë të fortë për lojëra moderne.', price: 1099, discount: 9 },
  ]),
  ...addItems('PC & Laptop', 'Lenovo', 'Lenovo', [
    { name: 'Lenovo ThinkPad X1 Carbon', description: 'Business laptop me tastierë të shkëlqyer dhe ndërtim të fortë.', price: 1599, discount: 6 },
    { name: 'Lenovo IdeaPad Slim 5', description: 'Laptop elegant për përdorim ditor dhe punë hibride.', price: 749, discount: 10 },
    { name: 'Lenovo Legion 5', description: 'Gaming laptop me ekran 165Hz dhe performancë të lartë.', price: 1299, discount: 8 },
  ]),
  ...addItems('PC & Laptop', 'ASUS', 'ASUS', [
    { name: 'ASUS Zenbook 14', description: 'Ultrabook i hollë me bateri të gjatë dhe ekran cilësor.', price: 999, discount: 9 },
    { name: 'ASUS Vivobook 15', description: 'Laptop praktik për studentë dhe punë të përditshme.', price: 699, discount: 11 },
    { name: 'ASUS ROG Strix G16', description: 'Gaming laptop premium me performancë të nivelit të lartë.', price: 1499, discount: 7 },
  ]),
  ...addItems('PC & Laptop', 'Monitorë', 'LG', [
    { name: 'LG UltraFine 27 4K', description: 'Monitor 4K për punë kreative dhe produktivitet profesional.', price: 529, discount: 8 },
    { name: 'Samsung Odyssey G5 32', description: 'Monitor gaming me refresh rate të lartë dhe panel curved.', price: 389, discount: 9 },
    { name: 'Dell UltraSharp U2723QE', description: 'Monitor biznesi me ngjyra të sakta dhe ergonomi të plotë.', price: 579, discount: 6 },
  ]),
  ...addItems('PC & Laptop', 'Desktop PC', 'Custom', [
    { name: 'Creator Desktop RTX 4070', description: 'Desktop për editim video dhe dizajn profesional.', price: 1799, discount: 6 },
    { name: 'Gaming Desktop RTX 4060 Ti', description: 'Desktop gaming me performancë stabile dhe RGB premium.', price: 1499, discount: 8 },
    { name: 'Office Desktop Core i5', description: 'Desktop efikas për punë zyre dhe aplikacione të përditshme.', price: 749, discount: 10 },
  ]),
  ...addItems('PC & Laptop', 'Tastiera Gaming', 'Logitech', [
    { name: 'Logitech G Pro X Keyboard', description: 'Tastierë mekanike për gaming kompetitiv.', price: 159, discount: 10 },
    { name: 'Razer Huntsman V2', description: 'Tastierë optike me response shumë të shpejtë.', price: 179, discount: 8 },
    { name: 'Corsair K70 RGB', description: 'Tastierë gaming me ndriçim RGB dhe ndërtim premium.', price: 169, discount: 9 },
  ]),
  ...addItems('PC & Laptop', 'Mouse Gaming', 'Logitech', [
    { name: 'Logitech G502 X', description: 'Mouse ergonomik me sensor preciz për gaming.', price: 99, discount: 11 },
    { name: 'Razer DeathAdder V3', description: 'Mouse i lehtë me performancë të lartë në FPS.', price: 109, discount: 10 },
    { name: 'SteelSeries Rival 5', description: 'Mouse me shumë butona për lojëra dhe produktivitet.', price: 79, discount: 12 },
  ]),
  ...addItems('PC & Laptop', 'Tavolina për PC', 'Generic', [
    { name: 'Gaming Desk Carbon 120cm', description: 'Tavolinë gaming me sipërfaqe të gjerë dhe menaxhim kabllosh.', price: 219, discount: 12 },
    { name: 'Office Desk Minimal 140cm', description: 'Tavolinë moderne për setup pune në shtëpi ose zyrë.', price: 189, discount: 10 },
    { name: 'Adjustable Standing Desk', description: 'Tavolinë elektrike me lartësi të rregullueshme.', price: 399, discount: 8 },
  ]),
  ...addItems('PC & Laptop', 'Kufje Gaming', 'HyperX', [
    { name: 'HyperX Cloud III', description: 'Kufje gaming me mikrofon të pastër dhe komfort të lartë.', price: 119, discount: 9 },
    { name: 'SteelSeries Arctis Nova 7', description: 'Kufje wireless me audio immersive për gaming.', price: 169, discount: 8 },
    { name: 'Logitech G733 Lightspeed', description: 'Kufje RGB wireless me dizajn modern dhe bateri të gjatë.', price: 149, discount: 10 },
  ]),

  ...CLOTHING_PRODUCTS,

  ...addItems('Gjëra Shtëpiake', 'Dekor & Essentials', 'Home Decor', [
    { name: 'Llambë Tavoline Minimal', description: 'Llambë moderne me dritë të ngrohtë për ambient komod.', price: 39, discount: 10 },
    { name: 'Pasqyrë Dekorative Round Gold', description: 'Pasqyrë elegante për korridor ose sallon.', price: 89, discount: 8 },
    { name: 'Vazo Dekorative Ceramic Set', description: 'Set vazosh dekorative për stil modern.', price: 49, discount: 12 },
    { name: 'Raft Muri Wooden Floating', description: 'Raft muri për organizim dhe dekor minimalist.', price: 44, discount: 9 },
    { name: 'Jastëkë Dekorativë Velvet Set', description: 'Set jastëkësh për sallon me material premium.', price: 36, discount: 11 },
    { name: 'Orë Muri Scandinavian', description: 'Orë muri elegante me dizajn nordik.', price: 34, discount: 10 },
    { name: 'Mbulesë Tavoline Linen', description: 'Mbulesë tavoline rezistente për përdorim ditor.', price: 29, discount: 8 },
    { name: 'Shportë Organizimi Woven', description: 'Shportë praktike për organizim në shtëpi.', price: 24, discount: 10 },
    { name: 'Bimë Artificiale Monstera', description: 'Bimë dekorative pa nevojë mirëmbajtjeje.', price: 27, discount: 9 },
    { name: 'Korniza Fotografish Modern Set', description: 'Set kornizash për galeri muri familjare.', price: 31, discount: 10 },
    { name: 'Qirinj Dekorativë Aromatik Set', description: 'Set qirinjsh me aromë relaksuese për ambient.', price: 22, discount: 12 },
    { name: 'Komplet Tavoline Kafeje', description: 'Aksesorë dekorativë për tavolinë kafeje.', price: 45, discount: 8 },
    { name: 'Organizues Kuzhine Multi Box', description: 'Organizues praktik për kuzhinë dhe pantry.', price: 33, discount: 11 },
    { name: 'Tapet Dekorativ Soft Touch', description: 'Tapet modern për dhomë gjumi ose sallon.', price: 59, discount: 9 },
    { name: 'Mbajtëse Librash Metal Pair', description: 'Mbajtëse librash elegante për raftet e shtëpisë.', price: 19, discount: 10 },
  ]),

  ...addItems('Aksesorë për Vetura', 'Aksesorë', 'Auto Care', [
    { name: 'Mbajtëse Telefoni Magnetike', description: 'Mbajtëse telefoni stabile për përdorim të sigurt gjatë vozitjes.', price: 19, discount: 12 },
    { name: 'Aromë Premium për Veturë', description: 'Aromë e qëndrueshme për ambient të freskët në veturë.', price: 11, discount: 10 },
    { name: 'Mbrojtëse Çelësash Leather', description: 'Mbrojtëse elegante për çelësa me rezistencë të lartë.', price: 15, discount: 8 },
    { name: 'Karikues USB Fast Charge 45W', description: 'Karikues i shpejtë USB-C për pajisje mobile në veturë.', price: 24, discount: 10 },
    { name: 'Organizues Sediljesh Backseat', description: 'Organizues praktik për sende personale dhe aksesorë.', price: 29, discount: 11 },
    { name: 'Mbajtëse Gotash Double Holder', description: 'Zgjidhje praktike për pije gjatë udhëtimit.', price: 17, discount: 9 },
    { name: 'Pastrues Interiori Pro Kit', description: 'Set pastrimi për dashboard, sedilje dhe sipërfaqe të brendshme.', price: 26, discount: 10 },
    { name: 'Mbulesë Timoni Comfort Grip', description: 'Mbulesë timoni anti-slip për komfort dhe kontroll më të mirë.', price: 21, discount: 9 },
    { name: 'Kamera Parkingu HD Rear', description: 'Kamerë parkimi me pamje të qartë dhe instalim të lehtë.', price: 79, discount: 8 },
    { name: 'Drita LED Ambient Interior', description: 'Set dritash LED dekorative për kabinën e veturës.', price: 28, discount: 12 },
  ]),
];

function ratingFor(id, base) {
  const offset = ((id * 13) % 7) * 0.05;
  return Math.min(5, Math.round((base + offset) * 10) / 10);
}

function buildProducts() {
  return CATALOG_ITEMS.map((item, index) => {
    const id = index + 1;
    const image = getProductImage(item.name, item.subcategory, id);
    const rating = ratingFor(id, item.category === 'Smartphone' || item.category === 'PC & Laptop' ? 4.4 : 4.2);
    const discount = item.discount && item.discount > 0 ? item.discount : 0;

    return {
      id,
      name: item.name,
      brand: item.brand,
      price: item.price,
      discount,
      oldPrice: discount ? Math.round((item.price / (1 - discount / 100)) * 100) / 100 : null,
      description: item.description,
      category: item.category,
      subcategory: item.subcategory,
      stock: 6 + ((id * 5) % 38),
      rating,
      reviews: [],
      image,
      images: [image],
    };
  });
}

const products = buildProducts();

function getCategoryCounts() {
  return MAIN_CATEGORIES.map((cat) => ({
    ...cat,
    count: products.filter((p) => p.category === cat.name).length,
  }));
}

module.exports = {
  products,
  MAIN_CATEGORIES,
  CATALOG_SECTIONS: [],
  getCategoryCounts,
};
