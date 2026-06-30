import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";
import { WHATSAPP_NUMBER } from "../data/products";

export default function MarketingSalesDelivery() {
  const { lang } = useLang();

  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState("instagram");
  const [city, setCity] = useState("");
  const [areaStatus, setAreaStatus] = useState("idle");

  const copy = {
    id: {
      eyebrow: "Marketing, Sales & Delivery",
      title: "Dari scroll pertama sampai gigitan pertama.",
      sub: "Moobits hadir untuk craving kecil, mood yang tiba-tiba butuh diperbaiki, dan delivery manis yang terasa personal dari proses order sampai sampai di tangan.",

      journeyLabel: "Customer Journey",
      journeyTitle: "Perjalanan mood manis kamu dimulai dari sini 🍪",
      steps: [
        {
          title: "Kenal",
          desc: "Nemu Moobits di Instagram atau TikTok, lalu jatuh cinta dari scroll pertama 🍫",
        },
        {
          title: "Ngiler",
          desc: "Foto cookies yang chewy, brownies yang fudgy, dan bolu yang lembut bikin craving makin nyata.",
        },
        {
          title: "Order",
          desc: "Pilih mood booster kamu lewat aplikasi food delivery atau langsung chat Moobits via WhatsApp.",
        },
        {
          title: "Dikirim",
          desc: "Pesanan dipacking dengan rapi dan dikirim fresh lewat channel delivery yang tersedia.",
        },
        {
          title: "Nikmati",
          desc: "Buka box-nya, ambil gigitan pertama, lalu biarkan Moobits fix your mood one bite at a time ✨",
        },
      ],

      buyLabel: "Tempat Order",
      buyTitle: "Pilih jalur craving yang paling gampang",
      orderNow: "Order Sekarang",
      channels: [
        ["GF", "GoFood", "Order cepat, tinggal tunggu sampai depan pintu."],
        ["GR", "GrabFood", "Cocok buat craving dadakan yang butuh diselamatkan."],
        ["SF", "ShopeeFood", "Checkout mudah, promo manis, mood langsung aman."],
        ["WA", "WhatsApp Order", "Chat langsung untuk order, tanya menu, atau request khusus."],
      ],

      deliveryLabel: "Info Pengiriman",
      deliveryTitle: "Fresh dari Moobits, sampai dengan aman",
      tableHead: ["Kurir/Platform", "Estimasi Waktu", "Catatan"],
      tableRows: [
        ["GoFood", "30–60 menit", "Bisa tracking real-time"],
        ["GrabFood", "30–60 menit", "Bisa tracking real-time"],
        ["ShopeeFood", "30–60 menit", "Bisa tracking real-time"],
        ["COD Lokal area Sunter", "Same day", "Dikirim langsung dari Moobits"],
        ["Pre-order", "H-1", "Dibuat fresh sesuai pesanan"],
      ],

      cityLabel: "Cek area pengiriman kamu",
      cityPlaceholder: "Ketik kota atau area kamu, contoh: Sunter, Bekasi, Depok",
      cityIdle: "Ketik area kamu dulu, nanti cookie compass Moobits bantu cek 🍪",
      cityYes: "Yeay, area kamu bisa kami antar! 🍪 Order lewat GoFood, GrabFood, ShopeeFood, atau WhatsApp.",
      cityNo: "Oops! Untuk saat ini Moobits baru melayani area Jabodetabek. Tunggu ekspansi kami berikutnya! 🍫",

      marketingLabel: "Digital Marketing",
      marketingTitle: "Tempat Moobits ketemu mood kamu",
      tabs: {
        instagram: {
          label: "Instagram",
          bullets: [
            "Foto produk aesthetic dengan styling homemade yang hangat.",
            "Reels proses baking untuk nunjukin tekstur, freshness, dan mood produk.",
            "Testimoni customer disimpan di story highlights biar gampang dilihat calon pembeli.",
          ],
        },
        tiktok: {
          label: "TikTok",
          bullets: [
            "Kolaborasi dengan food reviewer dan micro-influencer.",
            "Pakai trending audio dan video ASMR baking untuk bangun craving.",
            "Konten unboxing packaging yang bisa memancing rasa penasaran.",
          ],
        },
        whatsapp: {
          label: "WhatsApp",
          bullets: [
            "Sharing katalog lewat WhatsApp status.",
            "Order langsung, tanya menu, dan request khusus lewat chat.",
            "Program loyalty stamp: beli 5 kali, gratis 1 mini brownie.",
          ],
        },
        apps: {
          label: "Aplikasi Delivery",
          bullets: [
            "Tersedia di GoFood, GrabFood, dan ShopeeFood.",
            "Promo lewat fitur gratis ongkir dan diskon di aplikasi.",
            "Manajemen review customer untuk membangun trust dan repeat order.",
          ],
        },
      },
    },

    en: {
      eyebrow: "Marketing, Sales & Delivery",
      title: "From first scroll to first bite.",
      sub: "Moobits is made for tiny cravings, sudden mood fixes, and warm little deliveries that feel personal from order to doorstep.",

      journeyLabel: "Customer Journey",
      journeyTitle: "How your sweet mood starts 🍪",
      steps: [
        {
          title: "Discover",
          desc: "Stumble upon Moobits on Instagram or TikTok and fall in love at first scroll 🍫",
        },
        {
          title: "Crave",
          desc: "The chewy cookie shots, fudgy brownies, and soft bolu make the craving feel dangerously real.",
        },
        {
          title: "Order",
          desc: "Pick your mood booster through food delivery apps or chat us directly on WhatsApp.",
        },
        {
          title: "Delivery",
          desc: "Your treats are packed with care and sent fresh through trusted delivery channels.",
        },
        {
          title: "Enjoy",
          desc: "Open the box, take the first bite, and let Moobits fix your mood one bite at a time ✨",
        },
      ],

      buyLabel: "Where to Buy",
      buyTitle: "Choose your easiest craving route",
      orderNow: "Order Now",
      channels: [
        ["GF", "GoFood", "Order in minutes, delivered to your door."],
        ["GR", "GrabFood", "Quick treats for sudden sweet cravings."],
        ["SF", "ShopeeFood", "Sweet deals, easy checkout, happy bites."],
        ["WA", "WhatsApp Order", "Direct chat for orders and custom requests."],
      ],

      deliveryLabel: "Delivery Info",
      deliveryTitle: "Fresh treats, warm arrival",
      tableHead: ["Courier/Platform", "Estimated Time", "Notes"],
      tableRows: [
        ["GoFood", "30–60 min", "Real-time tracking"],
        ["GrabFood", "30–60 min", "Real-time tracking"],
        ["ShopeeFood", "30–60 min", "Real-time tracking"],
        ["COD Local Sunter area", "Same day", "Direct from Moobits"],
        ["Pre-order", "H-1", "Guaranteed freshness"],
      ],

      cityLabel: "Check your delivery area",
      cityPlaceholder: "Type your city or area, e.g. Sunter, Bekasi, Depok",
      cityIdle: "Type your area first, then let the cookie compass check it for you 🍪",
      cityYes: "Yeay, we deliver to your area! 🍪 Order via GoFood, GrabFood, ShopeeFood, or WhatsApp.",
      cityNo: "Oops! We currently only deliver within Jabodetabek area. Stay tuned for future expansion! 🍫",

      marketingLabel: "Digital Marketing",
      marketingTitle: "Where Moobits meets your mood",
      tabs: {
        instagram: {
          label: "Instagram",
          bullets: [
            "Aesthetic product photos with warm homemade styling.",
            "Reels of the baking process to show freshness and texture.",
            "Customer testimonials saved neatly in story highlights.",
          ],
        },
        tiktok: {
          label: "TikTok",
          bullets: [
            "Collaboration with food reviewers and micro-influencers.",
            "Trending audio plus ASMR baking videos for stronger cravings.",
            "Viral packaging unboxing to make Moobits feel giftable.",
          ],
        },
        whatsapp: {
          label: "WhatsApp",
          bullets: [
            "Catalog sharing through WhatsApp status.",
            "Direct order flow for custom requests and quick questions.",
            "Loyalty card stamp program: buy 5 get 1 free mini brownie.",
          ],
        },
        apps: {
          label: "Food Delivery Apps",
          bullets: [
            "Available on GoFood, GrabFood, and ShopeeFood.",
            "Promo support through freeong and discount features.",
            "Customer review management to build trust and repeat orders.",
          ],
        },
      },
    },
  };

  const text = copy[lang] || copy.en;
  const whatsappOrderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Moobits! Aku mau pesan ya."
  )}`;
  const channelLogos = {
    GF: "/assets/order/gofood.png",
    GR: "/assets/order/grabfood.png",
    SF: "/assets/order/shopeefood.png",
    WA: "/assets/order/whatsapp.png",
  };

  const jabodetabekAreas = [
    "jakarta", "jakarta pusat", "jakarta utara", "jakarta barat", "jakarta selatan", "jakarta timur",
    "jakpus", "jakut", "jakbar", "jaksel", "jaktim", "sunter", "kelapa gading", "tanjung priok",
    "kemayoran", "menteng", "tanah abang", "tebet", "pancoran", "pasar minggu", "cilandak",
    "jagakarsa", "kebayoran", "grogol", "cengkareng", "kalideres", "kebon jeruk", "palmerah",
    "kembangan", "cakung", "duren sawit", "jatinegara", "matraman", "kramat jati", "ciracas",
    "cipayung", "pulogadung", "bogor", "cibinong", "cileungsi", "gunung putri", "bojonggede",
    "ciomas", "dramaga", "sentul", "parung", "depok", "beji", "cimanggis", "cinere", "limo",
    "pancoran mas", "sawangan", "sukmajaya", "tapos", "tangerang", "tangerang selatan",
    "tangsel", "bsd", "bintaro", "alam sutera", "gading serpong", "serpong", "ciputat",
    "pamulang", "ciledug", "karawaci", "bekasi", "tambun", "cikarang", "cibitung",
    "pondok gede", "jatiasih", "rawalumbu", "babelan", "tarumajaya", "mustikajaya",
    "medan satria", "jatisampurna"
  ];

  const handleCityChange = (event) => {
    const value = event.target.value;
    const normalized = value
      .trim()
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ");

    setCity(value);

    if (!normalized) {
      setAreaStatus("idle");
      return;
    }

    const paddedValue = ` ${normalized} `;

    const isCovered = jabodetabekAreas.some((area) => {
      const normalizedArea = area
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ");

      return paddedValue.includes(` ${normalizedArea} `);
    });

    setAreaStatus(isCovered ? "yes" : "no");
  };

  const cityMessage =
    areaStatus === "yes"
      ? text.cityYes
      : areaStatus === "no"
        ? text.cityNo
        : text.cityIdle;

  return (
    <section id="moobits-msd" className="msd-section" aria-labelledby="msd-title">
      <div className="msd-shell">
        <div className="msd-heading">
          <span className="msd-eyebrow">{text.eyebrow}</span>
          <h2 id="msd-title">{text.title}</h2>
          <p>{text.sub}</p>
        </div>

        <div className="msd-card msd-journey-card">
          <div className="msd-card-head">
            <span className="msd-mini-label">{text.journeyLabel}</span>
            <h3>{text.journeyTitle}</h3>
          </div>

          <div className="msd-stepper">
            {text.steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                className={`msd-step-btn ${activeStep === index ? "is-active" : ""}`}
                onClick={() => setActiveStep(index)}
                aria-pressed={activeStep === index}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step.title}
              </button>
            ))}
          </div>

          <div className="msd-step-copy" aria-live="polite">
            <strong>{text.steps[activeStep].title}:</strong>
            <span>{text.steps[activeStep].desc}</span>
          </div>
        </div>

        <div className="msd-block">
          <div className="msd-block-title">
            <span className="msd-mini-label">{text.buyLabel}</span>
            <h3>{text.buyTitle}</h3>
          </div>

          <div className="msd-channel-grid">
            {text.channels.map(([logo, name, tagline]) => (
              <article className="msd-channel-card" key={name}>
                <div className="msd-logo-placeholder">
                  <img src={channelLogos[logo]} alt={`${name} logo`} />
                </div>
                <h4>{name}</h4>
                <p>{tagline}</p>
                <a
                  href={whatsappOrderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="msd-order-btn"
                >
                  {text.orderNow}
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="msd-two-col">
          <div className="msd-card">
            <div className="msd-card-head">
              <span className="msd-mini-label">{text.deliveryLabel}</span>
              <h3>{text.deliveryTitle}</h3>
            </div>

            <div className="msd-table-wrap">
              <table className="msd-delivery-table">
                <thead>
                  <tr>
                    {text.tableHead.map((head) => (
                      <th key={head}>{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {text.tableRows.map((row) => (
                    <tr key={row.join("-")}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="msd-city-checker">
              <label htmlFor="msd-city-input">{text.cityLabel}</label>
              <input
                id="msd-city-input"
                type="text"
                value={city}
                onChange={handleCityChange}
                placeholder={text.cityPlaceholder}
                autoComplete="off"
              />
              <p className={`msd-city-result is-${areaStatus}`} aria-live="polite">
                {cityMessage}
              </p>
            </div>
          </div>

          <div className="msd-card">
            <div className="msd-card-head">
              <span className="msd-mini-label">{text.marketingLabel}</span>
              <h3>{text.marketingTitle}</h3>
            </div>

            <div className="msd-tabs">
              {Object.entries(text.tabs).map(([key, tab]) => (
                <button
                  key={key}
                  type="button"
                  className={`msd-tab-btn ${activeTab === key ? "is-active" : ""}`}
                  onClick={() => setActiveTab(key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="msd-tab-panel">
              <ul>
                {text.tabs[activeTab].bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
  #moobits-msd {
    --msd-black: #121212;
    --msd-brown: #8D5B4C;
    --msd-red: #9B2C2C;
    --msd-green: #86A789;
    --msd-yellow: #FCD34D;
    --msd-cream: #FDFBF7;
    --msd-muted: #525252;
    --msd-soft-border: rgba(0, 0, 0, 0.06);

    position: relative;
    overflow: hidden;
    padding: 56px 0 64px;
    background: #ffffff;
    color: var(--msd-black);
  }

  #moobits-msd::before {
    content: "";
    position: absolute;
    top: -180px;
    right: -180px;
    width: 420px;
    height: 420px;
    border-radius: 999px;
    background: rgba(141, 91, 76, 0.08);
    filter: blur(42px);
    pointer-events: none;
  }

  #moobits-msd::after {
    content: "";
    position: absolute;
    bottom: -180px;
    left: -160px;
    width: 360px;
    height: 360px;
    border-radius: 999px;
    background: rgba(252, 211, 77, 0.14);
    filter: blur(44px);
    pointer-events: none;
  }

  #moobits-msd * {
    box-sizing: border-box;
  }

  #moobits-msd .msd-shell {
    position: relative;
    z-index: 1;
    width: min(100% - 40px, 1024px);
    margin: 0 auto;
  }

  #moobits-msd .msd-heading {
    max-width: 760px;
    margin-bottom: 34px;
  }

  #moobits-msd .msd-eyebrow,
  #moobits-msd .msd-mini-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--msd-brown);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }

  #moobits-msd .msd-eyebrow::before,
  #moobits-msd .msd-mini-label::before {
    content: "";
    width: 24px;
    height: 4px;
    border-radius: 999px;
    background: var(--msd-brown);
  }

  #moobits-msd h2,
  #moobits-msd h3,
  #moobits-msd h4 {
    margin: 0;
    font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
    letter-spacing: -0.02em;
    color: var(--msd-black);
  }

  #moobits-msd h2 {
    margin-top: 16px;
    font-size: clamp(32px, 5vw, 52px);
    line-height: 1.05;
    font-weight: 800;
  }

  #moobits-msd .msd-heading p {
    margin: 16px 0 0;
    max-width: 660px;
    color: var(--msd-muted);
    font-size: 16px;
    line-height: 1.75;
  }

  #moobits-msd .msd-card,
  #moobits-msd .msd-channel-card {
    border-radius: 2rem;
    background: var(--msd-cream);
    border: 1px solid var(--msd-soft-border);
    box-shadow: none;
  }

  #moobits-msd .msd-card {
    padding: 28px;
  }

  #moobits-msd .msd-card-head {
    margin-bottom: 22px;
  }

  #moobits-msd .msd-card-head h3,
  #moobits-msd .msd-block-title h3 {
    margin-top: 12px;
    font-size: clamp(24px, 3vw, 34px);
    line-height: 1.1;
    font-weight: 800;
  }

  #moobits-msd .msd-journey-card {
    margin-bottom: 32px;
  }

  #moobits-msd .msd-stepper {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
  }

  #moobits-msd .msd-step-btn {
    min-height: 84px;
    border: 1px solid rgba(0, 0, 0, 0.06);
    border-radius: 1.5rem;
    background: #ffffff;
    color: var(--msd-black);
    cursor: pointer;
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 14px;
    font-weight: 800;
    transition: all 0.25s ease-out;
  }

  #moobits-msd .msd-step-btn span {
    display: block;
    margin-bottom: 6px;
    color: var(--msd-brown);
    font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.14em;
  }

  #moobits-msd .msd-step-btn:hover {
    transform: translateY(-5px);
    background: #fffaf0;
  }

  #moobits-msd .msd-step-btn.is-active {
    background: var(--msd-yellow);
    color: var(--msd-black);
    border-color: transparent;
    box-shadow: 0 18px 42px -30px rgba(0, 0, 0, 0.35);
  }

  #moobits-msd .msd-step-btn.is-active span {
    color: var(--msd-red);
  }

  #moobits-msd .msd-step-copy {
    margin-top: 18px;
    border-radius: 1.5rem;
    padding: 18px 20px;
    background: #ffffff;
    border: 1px solid var(--msd-soft-border);
    color: var(--msd-muted);
    font-size: 15px;
    line-height: 1.7;
  }

  #moobits-msd .msd-step-copy strong {
    color: var(--msd-black);
    font-weight: 800;
    margin-right: 4px;
  }

  #moobits-msd .msd-block {
    margin: 34px 0;
  }

  #moobits-msd .msd-block-title {
    margin-bottom: 20px;
  }

  #moobits-msd .msd-channel-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  #moobits-msd .msd-channel-card {
    padding: 24px;
    background: #ffffff;
    transition: all 0.3s ease-out;
  }

  #moobits-msd .msd-channel-card:hover {
    transform: translateY(-6px);
    background: var(--msd-cream);
  }

  #moobits-msd .msd-logo-placeholder {
  display: inline-flex;
  width: 56px;
  height: 56px;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

#moobits-msd .msd-logo-placeholder img {
  width: 78%;
  height: 78%;
  object-fit: contain;
  display: block;
}

  #moobits-msd .msd-channel-card h4 {
    margin-top: 18px;
    font-size: 20px;
    font-weight: 800;
  }

  #moobits-msd .msd-channel-card p {
    min-height: 48px;
    margin: 9px 0 18px;
    color: var(--msd-muted);
    font-size: 14px;
    line-height: 1.65;
  }

  #moobits-msd .msd-order-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 42px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--msd-black);
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 800;
    text-decoration: none;
    transition: all 0.25s ease-out;
  }

  #moobits-msd .msd-order-btn:hover {
    transform: scale(1.04);
    background: var(--msd-yellow);
    color: var(--msd-black);
  }

  #moobits-msd .msd-order-btn:active {
    transform: scale(0.96);
  }

  #moobits-msd .msd-two-col {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.92fr);
    gap: 22px;
    align-items: start;
  }

  #moobits-msd .msd-table-wrap {
    overflow-x: auto;
    border-radius: 1.5rem;
    border: 1px solid var(--msd-soft-border);
    background: #ffffff;
  }

  #moobits-msd .msd-delivery-table {
    width: 100%;
    min-width: 620px;
    border-collapse: collapse;
    background: #ffffff;
  }

  #moobits-msd .msd-delivery-table th,
  #moobits-msd .msd-delivery-table td {
    padding: 15px 16px;
    text-align: left;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    font-size: 14px;
  }

  #moobits-msd .msd-delivery-table th {
    background: rgba(252, 211, 77, 0.25);
    color: var(--msd-black);
    font-weight: 900;
  }

  #moobits-msd .msd-delivery-table td {
    color: var(--msd-muted);
  }

  #moobits-msd .msd-delivery-table tr:last-child td {
    border-bottom: 0;
  }

  #moobits-msd .msd-city-checker {
    margin-top: 20px;
    border-radius: 1.5rem;
    padding: 18px;
    background: #ffffff;
    border: 1px solid var(--msd-soft-border);
  }

  #moobits-msd .msd-city-checker label {
    display: block;
    margin-bottom: 10px;
    color: var(--msd-black);
    font-size: 14px;
    font-weight: 900;
  }

  #moobits-msd .msd-city-checker input {
    width: 100%;
    height: 48px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 999px;
    background: #ffffff;
    padding: 0 18px;
    color: var(--msd-black);
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 14px;
    outline: none;
    transition: all 0.2s ease-out;
  }

  #moobits-msd .msd-city-checker input:focus {
    border-color: var(--msd-brown);
    box-shadow: 0 0 0 4px rgba(141, 91, 76, 0.11);
  }

  #moobits-msd .msd-city-checker input::placeholder {
    color: #8a8a8a;
  }

  #moobits-msd .msd-city-result {
    margin: 12px 0 0;
    color: var(--msd-muted);
    font-size: 14px;
    line-height: 1.6;
  }

  #moobits-msd .msd-city-result.is-yes {
    color: var(--msd-green);
    font-weight: 800;
  }

  #moobits-msd .msd-city-result.is-no {
    color: var(--msd-red);
    font-weight: 800;
  }

  #moobits-msd .msd-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-bottom: 16px;
  }

  #moobits-msd .msd-tab-btn {
    border: 1px solid rgba(0, 0, 0, 0.06);
    border-radius: 999px;
    background: #ffffff;
    color: var(--msd-black);
    padding: 10px 14px;
    cursor: pointer;
    font-family: "Plus Jakarta Sans", sans-serif;
    font-size: 13px;
    font-weight: 900;
    transition: all 0.25s ease-out;
  }

  #moobits-msd .msd-tab-btn:hover {
    transform: translateY(-2px);
    background: #fffaf0;
  }

  #moobits-msd .msd-tab-btn.is-active {
    background: var(--msd-yellow);
    color: var(--msd-black);
    border-color: transparent;
  }

  #moobits-msd .msd-tab-panel {
    border-radius: 1.5rem;
    padding: 20px;
    background: #ffffff;
    border: 1px solid var(--msd-soft-border);
  }

  #moobits-msd .msd-tab-panel ul {
    margin: 0;
    padding-left: 20px;
  }

  #moobits-msd .msd-tab-panel li {
    margin: 0 0 12px;
    color: var(--msd-muted);
    line-height: 1.65;
    font-size: 14.5px;
  }

  #moobits-msd .msd-tab-panel li::marker {
    color: var(--msd-brown);
  }

  #moobits-msd .msd-tab-panel li:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 980px) {
    #moobits-msd {
      padding: 52px 0 60px;
    }

    #moobits-msd .msd-stepper,
    #moobits-msd .msd-channel-grid,
    #moobits-msd .msd-two-col {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 640px) {
    #moobits-msd {
      padding: 44px 0 54px;
    }

    #moobits-msd .msd-shell {
      width: min(100% - 28px, 1024px);
    }

    #moobits-msd .msd-card {
      padding: 20px;
      border-radius: 1.5rem;
    }

    #moobits-msd .msd-stepper,
    #moobits-msd .msd-channel-grid,
    #moobits-msd .msd-two-col {
      grid-template-columns: 1fr;
    }

    #moobits-msd .msd-step-btn {
      min-height: 66px;
      text-align: left;
      padding: 14px 16px;
    }

    #moobits-msd .msd-step-btn span {
      display: inline-block;
      margin-right: 8px;
      margin-bottom: 0;
    }

    #moobits-msd .msd-channel-card p {
      min-height: auto;
    }

    #moobits-msd .msd-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }

    #moobits-msd .msd-tab-btn {
      width: 100%;
      padding-inline: 10px;
    }
  }
`}</style>
    </section>
  );
}