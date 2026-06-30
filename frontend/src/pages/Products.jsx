import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { buildGenericWa, products } from "../data/products";

export default function Products() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const copy = {
    id: {
      eyebrow: "PRODUK",
      title: "Sweet Treats untuk Setiap Mood",
      desc: "Lihat preview singkat cookies, bolu, brownies, dan bagaimana setiap sweet treat Moobits dibuat fresh dengan penuh perhatian.",
      viewMenu: "Lihat Menu",
      seeProcess: "Lihat Proses",
      menuTitle: "Preview Menu",
      menuDesc:
        "Intip sedikit sweet treats favorit Moobits sebelum melihat menu lengkap.",
      fullMenu: "Lihat Semua Menu",
      processTitle: "Proses Produksi",
      processSub: "Dari Dapur Moobits ke Mood Kamu",
      processDesc:
        "Setiap produk Moobits dibuat melalui proses homemade yang terjaga, mulai dari pemilihan bahan hingga pengemasan fresh.",
      fullProcess: "Lihat Proses Lengkap",
      careTitle: "Product Care",
      careDesc:
        "Catatan sederhana supaya Moobits bisa dinikmati dengan kualitas terbaik.",
      finalTitle: "Siap Pilih Mood Booster Kamu?",
      finalDesc:
        "Lihat menu lengkap dan pilih sweet treat yang paling cocok dengan mood kamu hari ini.",
      orderNow: "Order Sekarang",
      steps: [
        [
          "01",
          "🌾",
          "Pemilihan Bahan",
          "Memilih bahan berkualitas untuk rasa, tekstur, dan kenyamanan.",
        ],
        [
          "02",
          "🔥",
          "Proses Baking",
          "Memanggang setiap produk dengan hati-hati untuk menjaga aroma, kelembutan, dan tekstur akhir.",
        ],
        [
          "03",
          "🎁",
          "Pengemasan Fresh",
          "Mengemas produk dengan rapi agar siap dinikmati atau dijadikan hadiah.",
        ],
      ],
      care: [
        ["🍪", "Dibuat Fresh by Order"],
        ["❄️", "Lebih Baik Disimpan Dingin"],
        ["📅", "Tahan 3–5 Hari"],
        ["⚠️", "Catatan Alergen"],
      ],
    },

    en: {
      eyebrow: "PRODUCTS",
      title: "Sweet Treats for Every Mood",
      desc: "Explore a quick preview of Moobits’ homemade cookies, bolu, brownies, and how every treat is freshly made with care.",
      viewMenu: "View Menu",
      seeProcess: "See Process",
      menuTitle: "Menu Preview",
      menuDesc:
        "A small taste of Moobits’ favorite sweet treats before you explore the full menu.",
      fullMenu: "View Full Menu",
      processTitle: "Production Process",
      processSub: "From Our Kitchen to Your Mood",
      processDesc:
        "Every Moobits product is made through a careful homemade process, from ingredient selection to fresh packaging.",
      fullProcess: "See Full Process",
      careTitle: "Product Care",
      careDesc: "Simple notes to help you enjoy Moobits at its best.",
      finalTitle: "Ready to Pick Your Mood Booster?",
      finalDesc:
        "Explore the full menu and choose the sweet treat that fits your mood today.",
      orderNow: "Order Now",
      steps: [
        [
          "01",
          "🌾",
          "Ingredient Selection",
          "Choosing quality ingredients for taste, texture, and comfort.",
        ],
        [
          "02",
          "🔥",
          "Baking Process",
          "Baking each product carefully to maintain aroma, softness, and final texture.",
        ],
        [
          "03",
          "🎁",
          "Fresh Packaging",
          "Packing products neatly so they are ready to be enjoyed or gifted.",
        ],
      ],
      care: [
        ["🍪", "Freshly Made by Order"],
        ["❄️", "Best Stored Refrigerated"],
        ["📅", "Shelf Life 3–5 Days"],
        ["⚠️", "Allergen Notes"],
      ],
    },
  };

  const text = copy[currentLang];

  const packagingCopy =
    currentLang === "id"
      ? {
          title: "Packaging",
          subtitle:
            "Lihat lebih dekat packaging Moobits untuk box satuan dan box bundle.",
          groups: [
            {
              eyebrow: "Single Box",
              title: "Box Satuan",
              desc:
                "Packaging compact untuk single treat, self-treat, atau hadiah kecil.",
              images: [
                {
                  label: "Tampak Depan",
                  src: "/assets/packaging/box-satuan-front.png",
                },
                {
                  label: "Tampak Belakang",
                  src: "/assets/packaging/box-satuan-back.png",
                },
              ],
            },
            {
              eyebrow: "Bundle Box",
              title: "Box Bundle",
              desc:
                "Packaging bundle untuk sharing, gifting, atau menikmati beberapa varian sekaligus.",
              images: [
                {
                  label: "Tampak Depan",
                  src: "/assets/packaging/box-bundle-front.png",
                },
                {
                  label: "Tampak Belakang",
                  src: "/assets/packaging/box-bundle-back.png",
                },
              ],
            },
          ],
        }
      : {
          title: "Packaging",
          subtitle:
            "Take a closer look at Moobits packaging for single boxes and bundle boxes.",
          groups: [
            {
              eyebrow: "Single Box",
              title: "Box Satuan",
              desc:
                "Compact packaging for single treats, self-treats, or small gifts.",
              images: [
                {
                  label: "Front View",
                  src: "/assets/packaging/box-satuan-front.png",
                },
                {
                  label: "Back View",
                  src: "/assets/packaging/box-satuan-back.png",
                },
              ],
            },
            {
              eyebrow: "Bundle Box",
              title: "Box Bundle",
              desc:
                "Bundle packaging for sharing, gifting, or enjoying multiple flavors at once.",
              images: [
                {
                  label: "Front View",
                  src: "/assets/packaging/box-bundle-front.png",
                },
                {
                  label: "Back View",
                  src: "/assets/packaging/box-bundle-back.png",
                },
              ],
            },
          ],
        };

  const featuredProducts = useMemo(() => {
    const wantedIds = [
      "classic-og",
      "velvet-crush",
      "matcha-cookies",
      "blue-monstiez",
    ];

    return wantedIds
      .map((id) => products.find((product) => product.id === id))
      .filter(Boolean);
  }, []);

  const fallbackProducts = [
    {
      id: "classic-og",
      name: "The Classic OG",
      category: "Cookies",
      image: "/assets/products/classic-og.png",
      descId: "Classic chewy cookie dengan chocolate chips.",
      descEn: "Classic chewy cookie with chocolate chips.",
    },
    {
      id: "velvet-crush",
      name: "The Velvet Crush",
      category: "Cookies",
      image: "/assets/products/velvet-crush.png",
      descId: "Red velvet cookie dengan karakter manis dan playful.",
      descEn: "Red velvet cookie with a sweet playful character.",
    },
    {
      id: "matcha-cookies",
      name: "The Matcheese Cookies",
      category: "Cookies",
      image: "/assets/products/matcheese-cookies.png",
      descId: "Matcha cookie dengan rasa earthy yang lembut.",
      descEn: "Soft earthy matcha cookie with a comforting taste.",
    },
    {
      id: "blue-monstiez",
      name: "The Blue Monstiez",
      category: "Cookies",
      image: "/assets/products/blue-monstiez.png",
      descId: "Cookie biru playful dengan topping fun.",
      descEn: "Playful blue cookie with fun toppings.",
    },
  ];

  const previewProducts = (
    featuredProducts.length === 4 ? featuredProducts : fallbackProducts
  ).map((product) =>
    product.id === "matcha-cookies"
      ? {
          ...product,
          name: "The Matcheese Cookies",
          descId:
            "Matcha cookie dengan rasa earthy yang lembut, dipadukan white chips dan cream cheese untuk gigitan yang creamy.",
          descEn:
            "Matcha cookie with a soft earthy flavor, paired with white chips and cream cheese for a creamy bite.",
        }
      : product
  );

  return (
    <div className="products-page" data-testid="page-products">
      <main className="products-shell">
        <section className="products-hero products-fade">
          <div className="products-eyebrow">
            <span />
            {text.eyebrow}
          </div>

          <h1>{text.title}</h1>
          <p>{text.desc}</p>

          <div className="products-actions">
            <Link to="/menu" className="products-btn products-btn-primary">
              {text.viewMenu}
              <ArrowUpRight size={16} />
            </Link>

            <a
              href="#production-process-preview"
              className="products-btn products-btn-soft"
            >
              {text.seeProcess}
            </a>
          </div>
        </section>

        <section className="products-section products-fade">
          <div className="products-section-head">
            <span>01</span>
            <div>
              <h2>{text.menuTitle}</h2>
              <p>{text.menuDesc}</p>
            </div>
          </div>

          <div className="products-menu-grid">
            {previewProducts.map((product) => (
              <article className="products-menu-card" key={product.id}>
                <div className="products-product-visual">
                  <img src={product.image} alt={product.name} />
                </div>

                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{currentLang === "id" ? product.descId : product.descEn}</p>
              </article>
            ))}
          </div>

          <div className="products-center">
            <Link to="/menu" className="products-btn products-btn-primary">
              {text.fullMenu}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        <section className="products-packaging products-fade">
          <div className="products-packaging-intro">
            <h2>{packagingCopy.title}</h2>
            <p>{packagingCopy.subtitle}</p>
          </div>

          <div className="products-packaging-list">
            {packagingCopy.groups.map((group) => (
              <section className="products-packaging-showcase" key={group.title}>
                <div className="products-packaging-copy">
                  <div className="products-packaging-meta">
                    <p>{group.eyebrow}</p>
                  </div>

                  <h3>{group.title}</h3>
                  <p>{group.desc}</p>
                </div>

                <div className="products-packaging-images">
                  {group.images.map((image) => (
                    <figure className="products-packaging-figure" key={image.label}>
                      <img
                        src={image.src}
                        alt={`${group.title} ${image.label}`}
                        className="products-packaging-img"
                      />
                      <figcaption>{image.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section
          id="production-process-preview"
          className="products-section products-process products-fade"
        >
          <div className="products-section-head">
            <span>03</span>
            <div>
              <h2>{text.processTitle}</h2>
              <small>{text.processSub}</small>
              <p>{text.processDesc}</p>
            </div>
          </div>

          <div className="products-process-grid">
            {text.steps.map(([no, emoji, title, desc], index) => (
              <article className="products-process-card" key={title}>
                <div className="products-process-top">
                  <span>{no}</span>
                  <div>{emoji}</div>
                </div>

                <h3>{title}</h3>
                <p>{desc}</p>

                {index < text.steps.length - 1 && <b>→</b>}
              </article>
            ))}
          </div>

          <div className="products-center">
            <Link
              to="/production-process"
              className="products-btn products-btn-soft"
            >
              {text.fullProcess}
            </Link>
          </div>
        </section>

        <section className="products-section products-fade">
          <div className="products-section-head">
            <span>04</span>
            <div>
              <h2>{text.careTitle}</h2>
              <p>{text.careDesc}</p>
            </div>
          </div>

          <div className="products-care-grid">
            {text.care.map(([emoji, label]) => (
              <article className="products-care-card" key={label}>
                <div>{emoji}</div>
                <h3>{label}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="products-final products-fade">
          <div>
            <h2>{text.finalTitle}</h2>
            <p>{text.finalDesc}</p>
          </div>

          <div className="products-actions">
            <Link to="/menu" className="products-btn products-btn-primary">
              {text.fullMenu}
              <ArrowUpRight size={16} />
            </Link>

            <a
              href={buildGenericWa(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="products-btn products-btn-white"
            >
              {text.orderNow}
            </a>
          </div>
        </section>
      </main>

      <style>{`
        .products-page {
          --p-black: #121212;
          --p-brown: #8D5B4C;
          --p-yellow: #FCD34D;
          --p-cream: #FDFBF7;
          --p-muted: #525252;
          --p-border: rgba(18, 18, 18, 0.06);

          min-height: 100vh;
          padding: 72px 0 86px;
          background:
            radial-gradient(circle at top left, rgba(252, 211, 77, 0.16), transparent 30%),
            linear-gradient(180deg, #ffffff 0%, #fdfbf7 52%, #ffffff 100%);
          color: var(--p-black);
          overflow: hidden;
        }

        .products-page * {
          box-sizing: border-box;
        }

        .products-shell {
          width: min(100% - 48px, 1120px);
          margin: 0 auto;
        }

        .products-hero {
          max-width: 860px;
          padding: 24px 0 34px;
        }

        .products-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--p-brown);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .products-eyebrow span {
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--p-brown);
        }

        .products-page h1,
        .products-page h2,
        .products-page h3 {
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          color: var(--p-black);
          letter-spacing: -0.035em;
        }

        .products-hero h1 {
          margin: 18px 0 0;
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.02;
          font-weight: 850;
        }

        .products-hero p {
          max-width: 720px;
          margin: 18px 0 0;
          color: var(--p-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .products-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 24px;
        }

        .products-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 999px;
          padding: 13px 20px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 850;
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
        }

        .products-btn:hover {
          transform: translateY(-3px);
        }

        .products-btn-primary {
          background: var(--p-yellow);
          color: var(--p-black);
        }

        .products-btn-primary:hover {
          background: var(--p-black);
          color: white;
        }

        .products-btn-soft {
          background: white;
          color: var(--p-brown);
          border: 1px solid var(--p-border);
        }

        .products-btn-white {
          background: white;
          color: var(--p-black);
        }

        .products-section {
          margin-top: 28px;
          padding: 30px;
          border-radius: 2rem;
          background: rgba(253, 251, 247, 0.9);
          border: 1px solid var(--p-border);
          box-shadow: 0 22px 60px -52px rgba(141, 91, 76, 0.5);
        }

        .products-section-head {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          max-width: 780px;
          margin-bottom: 24px;
        }

        .products-section-head > span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          height: 30px;
          border-radius: 999px;
          background: var(--p-yellow);
          color: var(--p-black);
          font-size: 12px;
          font-weight: 900;
        }

        .products-section-head h2 {
          margin: 0;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.08;
          font-weight: 850;
        }

        .products-section-head small {
          display: block;
          margin-top: 8px;
          color: var(--p-brown);
          font-weight: 850;
        }

        .products-section-head p {
          margin: 10px 0 0;
          color: var(--p-muted);
          font-size: 15.5px;
          line-height: 1.75;
        }

        .products-menu-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .products-menu-card,
        .products-process-card,
        .products-care-card {
          border-radius: 1.6rem;
          background: white;
          border: 1px solid var(--p-border);
          box-shadow: 0 16px 42px -36px rgba(141, 91, 76, 0.5);
          transition: transform 0.28s ease, box-shadow 0.28s ease, background 0.28s ease;
        }

        .products-menu-card:hover,
        .products-process-card:hover,
        .products-care-card:hover {
          transform: translateY(-6px);
          background: #fffaf0;
          box-shadow: 0 26px 62px -46px rgba(141, 91, 76, 0.7);
        }

        .products-menu-card {
          min-height: 430px;
          display: flex;
          flex-direction: column;
          padding: 18px;
        }

        .products-product-visual {
          width: 100%;
          aspect-ratio: 1 / 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 1.35rem;
          background:
            radial-gradient(circle at center, rgba(252, 211, 77, 0.28), transparent 58%),
            #fffaf0;
          margin-bottom: 16px;
        }

        .products-product-visual img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          padding: 10px;
          filter: drop-shadow(0 18px 24px rgba(141, 91, 76, 0.18));
        }

        .products-menu-card span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          align-self: flex-start;
          width: fit-content;
          max-width: max-content;
          white-space: nowrap;
          border-radius: 999px;
          padding: 5px 9px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--p-brown);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .products-menu-card h3 {
          margin: 12px 0 0;
          font-size: 21px;
          line-height: 1.1;
          font-weight: 850;
        }

        .products-menu-card p {
          flex: 1;
          margin: 9px 0 0;
          color: var(--p-muted);
          font-size: 13.5px;
          line-height: 1.55;
        }

        .products-center {
          display: flex;
          justify-content: center;
          margin-top: 24px;
        }

        .products-packaging {
          position: relative;
          margin-top: 34px;
          padding: 56px 0 60px;
        }

        .products-packaging::before {
          content: "";
          position: absolute;
          top: 70px;
          right: -120px;
          width: 340px;
          height: 340px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.13);
          filter: blur(52px);
          pointer-events: none;
        }

        .products-packaging-intro {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 0 auto 54px;
          text-align: center;
        }

        .products-packaging-intro h2 {
          margin: 0;
          color: var(--p-black);
          font-size: clamp(36px, 4.6vw, 58px);
          line-height: 1.04;
          font-weight: 850;
        }

        .products-packaging-intro p {
          margin: 14px auto 0;
          max-width: 650px;
          color: var(--p-muted);
          font-size: 16px;
          line-height: 1.75;
        }

        .products-packaging-list {
          position: relative;
          z-index: 1;
          display: grid;
          gap: 66px;
        }

        .products-packaging-showcase + .products-packaging-showcase {
          padding-top: 58px;
          border-top: 1px solid rgba(141, 91, 76, 0.12);
        }

        .products-packaging-copy {
          max-width: 720px;
          margin-bottom: 26px;
        }

        .products-packaging-meta {
          margin-bottom: 12px;
        }

        .products-packaging-meta p {
          margin: 0;
          color: var(--p-brown);
          font-size: 10.5px;
          font-weight: 900;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .products-packaging-copy h3 {
          margin: 0;
          color: var(--p-black);
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.05;
          font-weight: 850;
        }

        .products-packaging-copy > p {
          margin: 10px 0 0;
          max-width: 560px;
          color: var(--p-muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .products-packaging-images {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 34px;
          align-items: end;
        }

        .products-packaging-figure {
          margin: 0;
          min-width: 0;
        }

        .products-packaging-img {
  display: block;
  width: 100%;
  max-height: 520px;
  object-fit: contain;
  object-position: center;
  filter: drop-shadow(0 24px 24px rgba(80, 45, 30, 0.18));
  animation: packagingCuteFloat 3.8s ease-in-out infinite;
  transition: transform 0.35s ease, filter 0.35s ease;
}

        .products-packaging-showcase:nth-child(2) .products-packaging-img {
          max-height: 420px;
        }

        .products-packaging-figure:nth-child(2) .products-packaging-img {
  animation-delay: 0.45s;
  animation-name: packagingCuteFloatAlt;
}

.products-packaging-showcase:nth-child(2) .products-packaging-figure:nth-child(1) .products-packaging-img {
  animation-delay: 0.25s;
  animation-name: packagingCuteFloatAlt;
}

.products-packaging-showcase:nth-child(2) .products-packaging-figure:nth-child(2) .products-packaging-img {
  animation-delay: 0.65s;
  animation-name: packagingCuteFloat;
}

        .products-packaging-img:hover {
          transform: translateY(-7px) rotate(-0.6deg) scale(1.01);
          filter: drop-shadow(0 30px 30px rgba(80, 45, 30, 0.24));
        }

        .products-packaging-figure figcaption {
          margin-top: 12px;
          color: rgba(141, 91, 76, 0.78);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.14em;
          text-align: center;
          text-transform: uppercase;
        }

        @keyframes packagingCuteFloat {
  0% {
    transform: translateY(0) rotate(0deg);
  }

  28% {
    transform: translateY(-6px) rotate(0.45deg);
  }

  55% {
    transform: translateY(-2px) rotate(-0.35deg);
  }

  78% {
    transform: translateY(-8px) rotate(0.25deg);
  }

  100% {
    transform: translateY(0) rotate(0deg);
  }
}

@keyframes packagingCuteFloatAlt {
  0% {
    transform: translateY(0) rotate(0deg);
  }

  25% {
    transform: translateY(-4px) rotate(-0.45deg);
  }

  52% {
    transform: translateY(-9px) rotate(0.35deg);
  }

  76% {
    transform: translateY(-3px) rotate(-0.25deg);
  }

  100% {
    transform: translateY(0) rotate(0deg);
  }
}

        .products-process {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.18), transparent 35%),
            white;
        }

        .products-process-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .products-process-card {
          position: relative;
          padding: 22px;
        }

        .products-process-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .products-process-top span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          height: 30px;
          border-radius: 999px;
          background: var(--p-yellow);
          font-size: 12px;
          font-weight: 900;
        }

        .products-process-top div,
        .products-care-card div {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.25);
          border: 1px solid rgba(252, 211, 77, 0.45);
          font-size: 22px;
        }

        .products-process-card h3 {
          margin: 0;
          font-size: 24px;
          line-height: 1.1;
        }

        .products-process-card p {
          margin: 10px 0 0;
          color: var(--p-muted);
          font-size: 14.5px;
          line-height: 1.65;
        }

        .products-process-card b {
          position: absolute;
          right: -18px;
          top: 50%;
          color: var(--p-brown);
          font-size: 20px;
          z-index: 2;
        }

        .products-care-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .products-care-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
        }

        .products-care-card div {
          width: 44px;
          height: 44px;
          font-size: 20px;
          flex-shrink: 0;
        }

        .products-care-card h3 {
          margin: 0;
          font-size: 16px;
          line-height: 1.2;
          font-weight: 850;
        }

        .products-final {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          margin-top: 28px;
          padding: 34px;
          border-radius: 2rem;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.3), transparent 32%),
            linear-gradient(135deg, #121212, #463027);
          color: white;
        }

        .products-final h2 {
          margin: 0;
          color: white;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.08;
        }

        .products-final p {
          max-width: 560px;
          margin: 12px 0 0;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.75;
        }

        .products-fade {
          animation: productsFadeUp 0.75s ease both;
        }

        @keyframes productsFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .products-menu-grid,
          .products-care-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .products-packaging {
            padding: 46px 0 50px;
          }

          .products-packaging-images {
            gap: 22px;
          }

          .products-packaging-img {
            max-height: 430px;
          }

          .products-packaging-showcase:nth-child(2) .products-packaging-img {
            max-height: 340px;
          }

          .products-process-grid {
            grid-template-columns: 1fr;
          }

          .products-process-card b {
            right: auto;
            left: 50%;
            top: auto;
            bottom: -20px;
            transform: translateX(-50%) rotate(90deg);
          }

          .products-final {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 640px) {
          .products-page {
            padding: 48px 0 62px;
          }

          .products-shell {
            width: min(100% - 28px, 1120px);
          }

          .products-hero h1 {
            font-size: 42px;
          }

          .products-section,
          .products-final {
            padding: 22px;
            border-radius: 1.6rem;
          }

          .products-section-head {
            flex-direction: column;
          }

          .products-menu-grid,
          .products-care-grid {
            grid-template-columns: 1fr;
          }

          .products-packaging {
            margin-top: 30px;
            padding: 40px 0 46px;
          }

          .products-packaging-intro {
            margin-bottom: 40px;
          }

          .products-packaging-intro h2 {
            font-size: 38px;
          }

          .products-packaging-intro p {
            font-size: 15px;
          }

          .products-packaging-list {
            gap: 50px;
          }

          .products-packaging-showcase + .products-packaging-showcase {
            padding-top: 42px;
          }

          .products-packaging-images {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .products-packaging-img,
          .products-packaging-showcase:nth-child(2) .products-packaging-img {
            max-height: 460px;
          }

          .products-packaging-figure figcaption {
            text-align: center;
          }

          .products-actions {
            width: 100%;
          }

          .products-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}