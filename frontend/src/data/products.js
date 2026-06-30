// Static catalog data for Moobits — Phase 1
export const WHATSAPP_NUMBER = "6283894855149";

export const buildWaLink = (productName, lang = "id") => {
  const msg =
    lang === "id"
      ? `Halo Moobits, aku mau order ${productName} ya.`
      : `Hello Moobits, I would like to order ${productName}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

export const buildGenericWa = (lang = "id") => {
  const msg =
    lang === "id"
      ? "Halo Moobits, aku mau order ya."
      : "Hello Moobits, I would like to order.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

const COOKIE_IMAGES = {
  classic_og: "/assets/products/classic-og.png",
  velvet_crush: "/assets/products/velvet-crush.png",
  matcha: "/assets/products/matcheese-cookies.png",
  blue_monstiez: "/assets/products/blue-monstiez.png",
};

const SCOOPABLE_IMAGES = {
  original: "/assets/products/scoopable-original.png",
  velvet_crush: "/assets/products/scoopable-velvet-crush.png",
  matcheese: "/assets/products/scoopable-matcheese.png",
  double_choco: "/assets/products/scoopable-double-choco.png",
};

export const LOGO_URL = "/assets/logo/logo-moobits.png";

const BOLU_IMAGES = {
  ketan_hitam_lumer: "/assets/products/bolu-mini-ketan-hitam-lumer.png",
  ketan_hitam_parut: "/assets/products/bolu-mini-ketan-hitam-parut.png",
  redvelvet_lumer: "/assets/products/bolu-mini-redvelvet-lumer.png",
  redvelvet_parut: "/assets/products/bolu-mini-redvelvet-parut.png",
  pandan_lumer: "/assets/products/bolu-mini-pandan-lumer.png",
  pandan_parut: "/assets/products/bolu-mini-pandan-parut.png",
};

const BOLU_BIG_IMAGES = {
  ketan_hitam: "/assets/products/bolu-big-ketan-hitam.png",
  pandan: "/assets/products/bolu-big-pandan.png",
};

const BROWNIES_IMAGES = {
  keju_full: "/assets/products/brownies-keju-full.png",
  half_half: "/assets/products/brownies-half-half.png",
};

// Each product: id, name, category, image (or illustration key), labels, price, discountPct, size,
// descId, descEn, textureId, textureEn, accent (hex)
export const products = [
  // ===== COOKIES =====
  {
    id: "classic-og",
    name: "The Classic OG",
    category: "Cookies",
    image: COOKIE_IMAGES.classic_og,
    labels: ["New Menu"],
    price: 10000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "Ø ±10 cm",
    accent: "#8D5B4C",
    descId:
      "Classic chocolate chip cookie dengan rasa buttery manis yang familiar, simple, dan selalu aman jadi comfort snack.",
    descEn:
      "Classic chocolate chip cookie with a buttery sweet taste that feels familiar, simple, and comforting.",
    textureId: ["Chewy", "Soft inside", "Slightly crisp outside"],
    textureEn: ["Chewy", "Soft inside", "Slightly crisp outside"],
  },
  {
    id: "velvet-crush",
    name: "The Velvet Crush",
    category: "Cookies",
    image: COOKIE_IMAGES.velvet_crush,
    labels: ["New Menu"],
    price: 12000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "Ø ±10 cm",
    accent: "#9B2C2C",
    descId:
      "Red velvet cookie dengan rasa manis lembut, warna bold, dan white chips yang bikin setiap gigitan terasa creamy.",
    descEn:
      "Red velvet cookie with a soft sweet flavor, bold color, and white chips that make every bite feel creamy.",
    textureId: ["Soft chewy", "Moist", "Creamy bites"],
    textureEn: ["Soft chewy", "Moist", "Creamy bites"],
  },
  {
    id: "matcha-cookies",
    name: "The Matcheese Cookies",
    category: "Cookies",
    image: COOKIE_IMAGES.matcha,
    labels: ["New Menu"],
    price: 12000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "Ø ±10 cm",
    accent: "#86A789",
    descId:
      "Cookie matcha dengan rasa earthy yang kalem, dipadukan white chips dan almond slices untuk gigitan yang lebih premium.",
    descEn:
      "Matcha cookie with a calm earthy flavor, paired with white chips and almond slices for a more premium bite.",
    textureId: ["Chewy", "Soft", "Light almond crunch"],
    textureEn: ["Chewy", "Soft", "Light almond crunch"],
  },
  {
    id: "blue-monstiez",
    name: "The Blue Monstiez",
    category: "Cookies",
    image: COOKIE_IMAGES.blue_monstiez,
    labels: ["New Menu"],
    price: 12000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "Ø ±10 cm",
    accent: "#3B82F6",
    descId:
      "Cookie biru playful dengan rasa manis creamy dan tampilan fun, cocok buat kamu yang suka sweet treats unik.",
    descEn:
      "A playful blue cookie with a creamy sweet taste and a fun look, made for anyone who loves unique sweet treats.",
    textureId: ["Chewy", "Soft", "Chunky", "Playful bites"],
    textureEn: ["Chewy", "Soft", "Chunky", "Playful bites"],
  },

  // ===== SCOOPABLE COOKIES =====
  {
    id: "scoopable-original",
    name: "Scoopable Original",
    category: "Cookies",
    image: SCOOPABLE_IMAGES.original,
    labels: ["New Menu"],
    price: 15000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "8 × 8 cm",
    accent: "#8D5B4C",
    descId:
      "Scoopable cookies original dengan rasa buttery chocolate yang familiar, lembut, dan comforting. Versi praktis dari cookies favorit yang bisa dinikmati langsung dengan sendok.",
    descEn:
      "Original scoopable cookies with a familiar buttery chocolate taste, soft texture, and comforting feel. A practical version of your favorite cookie to enjoy straight with a spoon.",
    textureId: ["Soft baked", "Buttery", "Chocolatey"],
    textureEn: ["Soft baked", "Buttery", "Chocolatey"],
  },
  {
    id: "scoopable-velvet-crush",
    name: "Scoopable Velvet Crush",
    category: "Cookies",
    image: SCOOPABLE_IMAGES.velvet_crush,
    labels: ["New Menu"],
    price: 15000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "8 × 8 cm",
    accent: "#9B2C2C",
    descId:
      "Scoopable red velvet dengan rasa manis lembut, warna bold, dan isian cream cheese yang creamy. Cocok buat kamu yang suka dessert rich tapi tetap smooth.",
    descEn:
      "Scoopable red velvet with a soft sweet taste, bold color, and creamy cream cheese filling. Perfect for anyone who loves a rich yet smooth dessert.",
    textureId: ["Soft baked", "Cream cheese", "Velvety"],
    textureEn: ["Soft baked", "Cream cheese", "Velvety"],
  },
  {
    id: "scoopable-matcheese",
    name: "Scoopable Matcheese",
    category: "Cookies",
    image: SCOOPABLE_IMAGES.matcheese,
    labels: ["New Menu"],
    price: 15000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "8 × 8 cm",
    accent: "#86A789",
    descId:
      "Scoopable matcha dengan rasa earthy yang kalem, dipadukan isian cream cheese yang creamy dan balance. Rasanya lembut, premium, dan nggak bikin enek.",
    descEn:
      "Scoopable matcha with a calm earthy taste, paired with creamy and balanced cream cheese filling. Soft, premium, and not overwhelming.",
    textureId: ["Soft baked", "Earthy", "Cream cheese"],
    textureEn: ["Soft baked", "Earthy", "Cream cheese"],
  },
  {
    id: "scoopable-double-choco",
    name: "Scoopable Double Choco",
    category: "Cookies",
    image: SCOOPABLE_IMAGES.double_choco,
    labels: ["New Menu"],
    price: 15000,
    bestFor: ["Self Treat", "Teman Ngopi", "Gift"],
    discountPct: 20,
    size: "8 × 8 cm",
    accent: "#6B4226",
    descId:
      "Scoopable cookie cokelat dengan rasa yang lebih rich, bold, dan extra chocolatey. Di dalamnya ada isian lelehan cokelat yang lumer buat gigitan yang lebih satisfying.",
    descEn:
      "Scoopable chocolate cookie with a richer, bolder, and extra chocolatey taste. Filled with molten chocolate for a more satisfying bite.",
    textureId: ["Soft baked", "Rich choco", "Molten center"],
    textureEn: ["Soft baked", "Rich choco", "Molten center"],
  },

  // ===== BOLU MINI =====
  {
    id: "bm-ketan-hitam-lumer",
    name: "Bolu Mini Ketan Hitam Isian Keju Lumer",
    shortName: "Bolu Mini Ketan Hitam · Keju Lumer",
    category: "Bolu Mini",
    image: BOLU_IMAGES.ketan_hitam_lumer,
    labels: ["Best Seller", "Recommended"],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#3A2A2E",
    descId:
      "Bolu mini ketan hitam yang moist dan legit, dengan isian keju lumer yang gurih creamy di dalamnya.",
    descEn:
      "Moist black sticky rice mini bolu with creamy melted cheese filling inside.",
    textureId: ["Moist", "Soft", "Lumer"],
    textureEn: ["Moist", "Soft", "Lumer"],
  },
  {
    id: "bm-ketan-hitam-parut",
    name: "Bolu Mini Ketan Hitam Topping Keju Parut",
    shortName: "Bolu Mini Ketan Hitam · Keju Parut",
    category: "Bolu Mini",
    image: BOLU_IMAGES.ketan_hitam_parut,
    labels: [],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#3A2A2E",
    descId:
      "Bolu mini ketan hitam dengan topping keju parut yang gurih dan melimpah, cocok buat pencinta manis-gurih.",
    descEn:
      "Soft black sticky rice mini bolu with generous grated cheese topping for a sweet and savory bite.",
    textureId: ["Soft", "Moist", "Cheesy topping"],
    textureEn: ["Soft", "Moist", "Cheesy topping"],
  },
  {
    id: "bm-redvelvet-lumer",
    name: "Bolu Mini Red Velvet Isian Keju Lumer",
    shortName: "Bolu Mini Red Velvet · Keju Lumer",
    category: "Bolu Mini",
    image: BOLU_IMAGES.redvelvet_lumer,
    labels: [],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#9B2C2C",
    descId:
      "Bolu mini red velvet dengan warna cantik, rasa manis lembut, dan isian keju lumer yang creamy.",
    descEn:
      "Soft red velvet mini bolu with a lovely color, gentle sweetness, and creamy melted cheese filling.",
    textureId: ["Soft", "Moist", "Creamy lumer"],
    textureEn: ["Soft", "Moist", "Creamy lumer"],
  },
  {
    id: "bm-redvelvet-parut",
    name: "Bolu Mini Red Velvet Topping Keju Parut",
    shortName: "Bolu Mini Red Velvet · Keju Parut",
    category: "Bolu Mini",
    image: BOLU_IMAGES.redvelvet_parut,
    labels: [],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#9B2C2C",
    descId:
      "Bolu mini red velvet dengan topping keju parut yang bikin rasanya lebih gurih dan balance.",
    descEn:
      "Red velvet mini bolu with grated cheese topping for a balanced sweet and savory flavor.",
    textureId: ["Soft", "Moist", "Cheesy"],
    textureEn: ["Soft", "Moist", "Cheesy"],
  },
  {
    id: "bm-pandan-lumer",
    name: "Bolu Mini Pandan Isian Keju Lumer",
    shortName: "Bolu Mini Pandan · Keju Lumer",
    category: "Bolu Mini",
    image: BOLU_IMAGES.pandan_lumer,
    labels: ["Best Seller", "Recommended"],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#86A789",
    descId:
      "Bolu mini pandan wangi dengan isian keju lumer yang gurih creamy, fresh, dan comforting.",
    descEn:
      "Fragrant pandan mini bolu with creamy melted cheese filling, fresh and comforting in every bite.",
    textureId: ["Soft", "Moist", "Fragrant", "Lumer"],
    textureEn: ["Soft", "Moist", "Fragrant", "Lumer"],
  },
  {
    id: "bm-pandan-parut",
    name: "Bolu Mini Pandan Topping Keju Parut",
    shortName: "Bolu Mini Pandan · Keju Parut",
    category: "Bolu Mini",
    image: BOLU_IMAGES.pandan_parut,
    labels: [],
    price: 5000,
    bestFor: ["Self Treat", "Arisan", "Snack Box"],
    discountPct: 0,
    accent: "#86A789",
    descId:
      "Bolu mini pandan dengan aroma pandan yang lembut dan topping keju parut yang gurih.",
    descEn:
      "Soft pandan mini bolu with a gentle pandan aroma and savory grated cheese topping.",
    textureId: ["Soft", "Moist", "Cheesy topping"],
    textureEn: ["Soft", "Moist", "Cheesy topping"],
  },

  // ===== BOLU BIG =====
  {
    id: "bb-ketan-hitam-lumer",
    name: "Bolu BIG Ketan Hitam Isian Keju Lumer",
    shortName: "Bolu BIG Ketan Hitam · Keju Lumer",
    category: "Bolu BIG",
    image: BOLU_BIG_IMAGES.ketan_hitam,
    labels: [],
    price: 45000,
    bestFor: ["Sharing", "Acara Keluarga", "Ulang Tahun"],
    discountPct: 0,
    accent: "#3A2A2E",
    descId:
      "Bolu ketan hitam ukuran besar dengan tekstur moist dan isian keju lumer yang cocok untuk sharing.",
    descEn:
      "Large black sticky rice bolu with a moist texture and creamy melted cheese filling, perfect for sharing.",
    textureId: ["Moist", "Soft", "Lumer", "Rich"],
    textureEn: ["Moist", "Soft", "Lumer", "Rich"],
  },
  {
    id: "bb-pandan-lumer",
    name: "Bolu BIG Pandan Isian Keju Lumer",
    shortName: "Bolu BIG Pandan · Keju Lumer",
    category: "Bolu BIG",
    image: BOLU_BIG_IMAGES.pandan,
    labels: [],
    price: 45000,
    bestFor: ["Sharing", "Acara Keluarga", "Ulang Tahun"],
    discountPct: 0,
    accent: "#86A789",
    descId:
      "Bolu pandan ukuran besar dengan aroma pandan yang wangi dan isian keju lumer yang creamy.",
    descEn:
      "Large pandan bolu with a soft fragrant cake base and creamy melted cheese filling.",
    textureId: ["Soft", "Moist", "Fragrant", "Creamy"],
    textureEn: ["Soft", "Moist", "Fragrant", "Creamy"],
  },

  // ===== BROWNIES =====
  {
    id: "br-keju-full",
    name: "Brownies Ketan Hitam Topping Keju Parut Full",
    shortName: "Brownies · Keju Parut Full",
    category: "Brownies",
    image: BROWNIES_IMAGES.keju_full,
    labels: [],
    price: 35000,
    bestFor: ["Sharing", "Meeting", "Arisan"],
    discountPct: 0,
    accent: "#FCD34D",
    descId:
      "Brownies ketan hitam dengan topping keju parut full, cocok buat pencinta brownies manis-gurih.",
    descEn:
      "Black sticky rice brownies with full grated cheese topping for a rich sweet and savory taste.",
    textureId: ["Moist", "Dense", "Soft", "Cheesy"],
    textureEn: ["Moist", "Dense", "Soft", "Cheesy"],
  },
  {
    id: "br-half-half",
    name: "Brownies Ketan Hitam Topping ½ Keju Parut + ½ Choco Chips",
    shortName: "Brownies · ½ Keju + ½ Choco",
    category: "Brownies",
    image: BROWNIES_IMAGES.half_half,
    illustration: "brownies-half",
    labels: [],
    price: 35000,
    bestFor: ["Sharing", "Meeting", "Arisan"],
    discountPct: 0,
    accent: "#8D5B4C",
    descId:
      "Brownies ketan hitam dengan dua topping dalam satu loyang: setengah keju parut dan setengah choco chips.",
    descEn:
      "Black sticky rice brownies with two toppings in one: half grated cheese and half choco chips.",
    textureId: ["Moist", "Dense", "Cheesy", "Chocolatey"],
    textureEn: ["Moist", "Dense", "Cheesy", "Chocolatey"],
  },
];

export const CATEGORIES = ["Cookies", "Bolu Mini", "Bolu BIG", "Brownies"];

// 4-Variant Cookie Bundle (Promo 2) — not in catalog grid, only addable from a dedicated CTA.
export const COOKIE_BUNDLE = {
  id: "bundle-cookies-4",
  name: "Bundling Cookies 4 Varian",
  nameEn: "4-Variant Cookie Bundle",
  category: "Cookies",
  isBundle: true,
  image: LOGO_URL,
  // Composition (1 of each cookie)
  contents: ["classic-og", "velvet-crush", "matcha-cookies", "blue-monstiez"],
  originalPrice: 46000, // 10000 + 12000 + 12000 + 12000
  bundleDiscountPct: 10,
  bundlePrice: 41400,
  accent: "#8D5B4C",
  descId:
    "Satu set lengkap 4 varian cookies Moobits. Diskon 10% untuk paket bundling.",
  descEn:
    "A complete set of all 4 Moobits cookie variants. 10% off bundle promo.",
  textureId: ["1× Classic OG", "1× Velvet Crush", "1× Matcheese", "1× Blue Monstiez"],
  textureEn: ["1× Classic OG", "1× Velvet Crush", "1× Matcheese", "1× Blue Monstiez"],
};

export const formatIDR = (n) => `Rp${n.toLocaleString("id-ID")}`;

// Compute discounted unit price for a regular product (not a bundle).
export const unitPrice = (product) => {
  if (product.isBundle) return product.bundlePrice;
  if (product.discountPct > 0) {
    return Math.round(product.price * (1 - product.discountPct / 100));
  }
  return product.price;
};

// Returns formatted invoice number based on a daily counter stored in localStorage.
export const generateInvoiceNumber = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const dateKey = `${y}${m}${d}`;
  const counterKey = `moobits_invoice_counter_${dateKey}`;
  let n = 1;
  try {
    const stored = parseInt(localStorage.getItem(counterKey) || "0", 10);
    n = (isNaN(stored) ? 0 : stored) + 1;
    localStorage.setItem(counterKey, String(n));
  } catch (e) {
    n = 1;
  }
  return `MBT-${dateKey}-${String(n).padStart(3, "0")}`;
};
