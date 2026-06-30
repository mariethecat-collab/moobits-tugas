import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { buildGenericWa, LOGO_URL } from "../data/products";

export default function ProductionProcess() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const copy = {
    id: {
      back: "Kembali ke Produk",
      eyebrow: "PROSES PRODUKSI",
      title: "Dari Dapur Moobits ke Mood Kamu",
      desc: "Setiap sweet treat Moobits dibuat melalui proses homemade yang hangat, rapi, dan penuh perhatian. Dari bahan pilihan sampai pengemasan fresh, semuanya dibuat supaya setiap gigitan terasa comforting dan layak dibagikan.",
      chips: ["Fresh by Order", "Homemade", "Small Batch", "Quality Check"],

      processTitle: "Cara Moobits Dibuat",
      processSub:
        "Dari bahan pilihan hingga sweet treats yang siap bikin mood kamu lebih baik.",
      steps: [
        ["01", "🥚", "Siapkan Bahan", "Kami menyiapkan bahan berkualitas untuk setiap batch."],
        ["02", "🥣", "Mixing & Membuat Adonan", "Setiap adonan dibuat dengan hati-hati agar teksturnya konsisten."],
        ["03", "🔥", "Dipanggang dengan Pas", "Produk dipanggang dengan menjaga aroma, kelembutan, dan rasa tetap seimbang."],
        ["04", "🍫", "Tambahkan Topping", "Topping ditambahkan dengan rapi agar setiap gigitan terasa lebih comforting."],
        ["05", "📦", "Dikemas dengan Rapi", "Setiap pesanan dikemas dengan hati-hati agar tetap fresh dan siap dijadikan gift."],
        ["06", "🛵", "Siap Dikirim", "Sweet treats Moobits siap dinikmati, dibagikan, atau dikirim sebagai hadiah."],
      ],

      guaranteeTitle: "Freshness & Quality Guarantee",
      guaranteeSub:
        "Sweet treats dalam batch kecil yang dibuat dengan perhatian, rasa nyaman, dan kualitas yang terjaga.",
      guarantees: [
        ["🤍", "Homemade with Love", "Dibuat dengan sentuhan homemade yang hangat di setiap batch."],
        ["🌿", "Tanpa Pengawet", "Dibuat fresh sesuai pesanan, tanpa pengawet dan tanpa jalan pintas."],
        ["✨", "Fresh Setiap Batch", "Disiapkan dengan hati-hati agar setiap produk terasa fresh, lembut, dan comforting."],
        ["🌙", "Bahan Halal", "Dibuat dengan bahan pilihan untuk rasa nyaman dan aman dinikmati sehari-hari."],
      ],

      careTitle: "Catatan Freshness & Penyimpanan",
      careSub: "Biar Moobits tetap enak sampai gigitan terakhir.",
      care: [
        ["❄️", "Lebih Baik Disimpan Dingin", "Simpan produk di kulkas untuk menjaga tekstur, isian, dan kesegarannya."],
        ["📅", "Tahan 3–5 Hari", "Paling baik dinikmati dalam 3–5 hari, tergantung jenis produk dan cara penyimpanan."],
        ["⚠️", "Catatan Alergen", "Produk mengandung telur, gluten, keju/susu, dan beberapa varian mengandung almond."],
      ],

      finalTitle: "Siap Pesan Sweet Treats yang Fresh?",
      finalDesc:
        "Lihat menu lengkap dan pilih sweet treat Moobits yang paling cocok dengan mood kamu hari ini.",
      viewMenu: "Lihat Semua Menu",
      orderNow: "Order Sekarang",
    },

    en: {
      back: "Back to Products",
      eyebrow: "PRODUCTION PROCESS",
      title: "From Our Kitchen to Your Mood",
      desc: "Every Moobits sweet treat is made through a warm homemade process with care, comfort, and freshness in mind. From selected ingredients to fresh packaging, every step is made to feel personal and worth sharing.",
      chips: ["Fresh by Order", "Homemade", "Small Batch", "Quality Check"],

      processTitle: "How We Make It",
      processSub:
        "From fresh ingredients to sweet treats ready to brighten your mood.",
      steps: [
        ["01", "🥚", "Prepare Ingredients", "We prepare fresh, quality ingredients for every batch."],
        ["02", "🥣", "Mix & Make Batter", "Every dough and batter is mixed carefully for consistent texture."],
        ["03", "🔥", "Bake to Perfection", "Products are baked gently to keep the aroma, softness, and flavor balanced."],
        ["04", "🍫", "Add Toppings", "Toppings are added neatly to make every bite more comforting."],
        ["05", "📦", "Pack with Love", "Every order is packed carefully so it stays fresh and gift-ready."],
        ["06", "🛵", "Ready to Deliver", "Your Moobits treats are ready to be enjoyed, shared, or sent as a gift."],
      ],

      guaranteeTitle: "Freshness & Quality Guarantee",
      guaranteeSub:
        "Small-batch sweet treats made with care, comfort, and quality in mind.",
      guarantees: [
        ["🤍", "Homemade with Love", "Made with a warm homemade touch in every batch."],
        ["🌿", "No Preservatives", "Made fresh per order, with no shortcuts or unnecessary additives."],
        ["✨", "Fresh Every Batch", "Prepared carefully so every product feels fresh, soft, and comforting."],
        ["🌙", "Halal Ingredients", "Made with selected ingredients for everyday comfort and peace of mind."],
      ],

      careTitle: "Freshness & Handling Notes",
      careSub: "Simple notes to keep Moobits enjoyable until the last bite.",
      care: [
        ["❄️", "Best Stored Refrigerated", "Keep products refrigerated to maintain texture, filling, and freshness."],
        ["📅", "Shelf Life 3–5 Days", "Best enjoyed within 3–5 days depending on product type and storage."],
        ["⚠️", "Allergen Notes", "Products may contain egg, gluten, cheese/dairy, and some variants contain almond."],
      ],

      finalTitle: "Ready for Freshly Made Sweet Treats?",
      finalDesc:
        "Explore the full menu and choose the Moobits treat that fits your mood today.",
      viewMenu: "View Full Menu",
      orderNow: "Order Now",
    },
  };

  const text = copy[currentLang];

  return (
    <div className="pp-page" data-testid="page-production-process">
      <main className="pp-shell">
        {/* HERO */}
        <section className="pp-hero pp-fade">
          <Link to="/products" className="pp-back">
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <div className="pp-hero-card">
            <div className="pp-hero-copy">
              <div className="pp-eyebrow">
                <span />
                {text.eyebrow}
              </div>

              <h1>{text.title}</h1>
              <p>{text.desc}</p>

              <div className="pp-chip-row">
                {text.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </div>

            <div className="pp-hero-note pp-hero-note-clean" aria-hidden="true">
              <img src={LOGO_URL} alt="Moobits" className="pp-floating-logo" />
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="pp-section pp-fade">
          <div className="pp-section-head">
            <span>01</span>
            <div>
              <h2>{text.processTitle}</h2>
              <p>{text.processSub}</p>
            </div>
          </div>

          <div className="pp-process-grid">
            {text.steps.map(([no, emoji, title, desc]) => (
              <article className="pp-step-card" key={title}>
                <div className="pp-step-top">
                  <div className="pp-step-icon">{emoji}</div>
                  <span>{currentLang === "id" ? `Langkah ${Number(no)}` : `Step ${Number(no)}`}</span>
                </div>

                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* GUARANTEE */}
        <section className="pp-section pp-guarantee pp-fade">
          <div className="pp-section-head">
            <span>02</span>
            <div>
              <h2>{text.guaranteeTitle}</h2>
              <p>{text.guaranteeSub}</p>
            </div>
          </div>

          <div className="pp-guarantee-grid">
            {text.guarantees.map(([emoji, title, desc]) => (
              <article className="pp-guarantee-card" key={title}>
                <div>{emoji}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CARE */}
        <section className="pp-section pp-fade">
          <div className="pp-section-head">
            <span>03</span>
            <div>
              <h2>{text.careTitle}</h2>
              <p>{text.careSub}</p>
            </div>
          </div>

          <div className="pp-care-grid">
            {text.care.map(([emoji, title, desc]) => (
              <article className="pp-care-card" key={title}>
                <div>{emoji}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="pp-final pp-fade">
          <div>
            <span>Your Daily Sweet Mood</span>
            <h2>{text.finalTitle}</h2>
            <p>{text.finalDesc}</p>
          </div>

          <div className="pp-final-actions">
            <Link to="/menu" className="pp-btn pp-btn-primary">
              {text.viewMenu}
              <ArrowUpRight size={16} />
            </Link>

            <a
              href={buildGenericWa(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="pp-btn pp-btn-white"
            >
              {text.orderNow}
            </a>
          </div>
        </section>
      </main>

      <style>{`
        .pp-page {
          --pp-black: #121212;
          --pp-brown: #8D5B4C;
          --pp-yellow: #FCD34D;
          --pp-cream: #FDFBF7;
          --pp-muted: #525252;
          --pp-border: rgba(18, 18, 18, 0.06);

          min-height: 100vh;
          padding: 76px 0 86px;
          background:
            radial-gradient(circle at 8% 10%, rgba(252, 211, 77, 0.18), transparent 26%),
            linear-gradient(180deg, #ffffff 0%, #fdfbf7 48%, #fffaf0 100%);
          color: var(--pp-black);
          overflow-x: hidden;
        }

        .pp-page * {
          box-sizing: border-box;
        }

        .pp-shell {
          width: min(100% - 48px, 1120px);
          margin: 0 auto;
        }

        .pp-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--pp-muted);
          font-size: 14px;
          font-weight: 750;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .pp-back:hover {
          color: var(--pp-brown);
          transform: translateX(-3px);
        }

        .pp-hero {
          padding: 8px 0 30px;
        }

        .pp-hero-card {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(260px, 0.55fr);
          gap: 26px;
          align-items: stretch;
          margin-top: 32px;
          padding: 34px;
          border-radius: 2.2rem;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.32), transparent 36%),
            linear-gradient(135deg, #ffffff 0%, #fff7dc 52%, #fdfbf7 100%);
          border: 1px solid var(--pp-border);
          box-shadow: 0 26px 72px -58px rgba(141, 91, 76, 0.68);
        }

        .pp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--pp-brown);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .pp-eyebrow span {
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--pp-brown);
        }

        .pp-page h1,
        .pp-page h2,
        .pp-page h3 {
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          color: var(--pp-black);
          letter-spacing: -0.035em;
        }

        .pp-hero h1 {
          max-width: 780px;
          margin: 18px 0 0;
          font-size: clamp(42px, 6vw, 70px);
          line-height: 1.02;
          font-weight: 850;
        }

        .pp-hero-copy p {
          max-width: 720px;
          margin: 18px 0 0;
          color: var(--pp-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .pp-chip-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 24px;
        }

        .pp-chip-row span,
        .pp-final span {
          display: inline-flex;
          width: fit-content;
          border-radius: 999px;
          padding: 8px 12px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--pp-brown);
          font-size: 12px;
          font-weight: 850;
        }

        .pp-hero-note {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 230px;
  padding: 0;
}

.pp-hero-note-clean {
  background: transparent;
  border: 0;
  box-shadow: none;
}

.pp-floating-logo {
  width: min(220px, 80%);
  height: auto;
  display: block;
  object-fit: contain;
  filter: drop-shadow(0 18px 28px rgba(141, 91, 76, 0.18));
  animation: moobitsLogoFloatWiggle 7.5s ease-in-out infinite;
  transform-origin: center center;
  will-change: transform;
}

        .pp-section {
          margin-top: 28px;
          padding: 30px;
          border-radius: 2rem;
          background: rgba(253, 251, 247, 0.92);
          border: 1px solid var(--pp-border);
          box-shadow: 0 22px 60px -52px rgba(141, 91, 76, 0.5);
        }

        .pp-section-head {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          max-width: 800px;
          margin-bottom: 28px;
        }

        .pp-section-head > span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          height: 30px;
          border-radius: 999px;
          background: var(--pp-yellow);
          color: var(--pp-black);
          font-size: 12px;
          font-weight: 900;
        }

        .pp-section-head h2 {
          margin: 0;
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.06;
          font-weight: 850;
        }

        .pp-section-head p {
          margin: 10px 0 0;
          color: var(--pp-muted);
          font-size: 15.5px;
          line-height: 1.75;
        }

        .pp-process-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .pp-step-card,
        .pp-guarantee-card,
        .pp-care-card {
          border-radius: 1.7rem;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.18), transparent 42%),
            #ffffff;
          border: 1px solid var(--pp-border);
          box-shadow: 0 16px 42px -36px rgba(141, 91, 76, 0.5);
          transition: transform 0.28s ease, box-shadow 0.28s ease, background 0.28s ease;
        }

        .pp-step-card:hover,
        .pp-guarantee-card:hover,
        .pp-care-card:hover {
          transform: translateY(-6px);
          background: #fffaf0;
          box-shadow: 0 28px 66px -48px rgba(141, 91, 76, 0.7);
        }

        .pp-step-card {
          min-height: 230px;
          padding: 22px;
        }

        .pp-step-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .pp-step-icon,
        .pp-guarantee-card div,
        .pp-care-card div {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.28);
          border: 1px solid rgba(252, 211, 77, 0.48);
          font-size: 25px;
          box-shadow: 0 14px 30px -22px rgba(141, 91, 76, 0.55);
        }

        .pp-step-top span {
          display: inline-flex;
          width: fit-content;
          border-radius: 999px;
          padding: 6px 10px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--pp-brown);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .pp-step-card h3,
        .pp-guarantee-card h3,
        .pp-care-card h3 {
          margin: 0;
          font-size: 22px;
          line-height: 1.12;
          font-weight: 850;
        }

        .pp-step-card p,
        .pp-guarantee-card p,
        .pp-care-card p {
          margin: 10px 0 0;
          color: var(--pp-muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .pp-guarantee {
          background:
            radial-gradient(circle at top left, rgba(252, 211, 77, 0.16), transparent 36%),
            rgba(253, 251, 247, 0.94);
        }

        .pp-guarantee-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .pp-guarantee-card {
          min-height: 220px;
          padding: 22px;
          text-align: center;
        }

        .pp-guarantee-card div {
          margin-bottom: 16px;
        }

        .pp-care-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .pp-care-card {
          padding: 22px;
        }

        .pp-care-card div {
          margin-bottom: 16px;
        }

        .pp-final {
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
          box-shadow: 0 30px 76px -58px rgba(18, 18, 18, 0.85);
        }

        .pp-final span {
          background: rgba(252, 211, 77, 0.16);
          color: var(--pp-yellow);
        }

        .pp-final h2 {
          margin: 14px 0 0;
          color: white;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.08;
        }

        .pp-final p {
          max-width: 580px;
          margin: 12px 0 0;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.75;
        }

        .pp-final-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .pp-btn {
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

        .pp-btn:hover {
          transform: translateY(-3px);
        }

        .pp-btn-primary {
          background: var(--pp-yellow);
          color: var(--pp-black);
        }

        .pp-btn-primary:hover {
          background: white;
        }

        .pp-btn-white {
          background: white;
          color: var(--pp-black);
        }

        .pp-fade {
          animation: ppFadeUp 0.75s ease both;
        }

        @keyframes ppFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moobitsLogoFloatWiggle {
  0% {
    transform: translate(0px, 0px) rotate(0deg) scale(1);
  }
  12% {
    transform: translate(8px, -6px) rotate(-2deg) scale(1.01);
  }
  24% {
    transform: translate(-6px, -14px) rotate(2deg) scale(1.03);
  }
  36% {
    transform: translate(10px, -10px) rotate(-1.5deg) scale(1.02);
  }
  48% {
    transform: translate(-10px, 2px) rotate(2deg) scale(1.01);
  }
  60% {
    transform: translate(5px, 10px) rotate(-1deg) scale(1.02);
  }
  72% {
    transform: translate(-8px, 6px) rotate(1.5deg) scale(1.01);
  }
  84% {
    transform: translate(6px, -4px) rotate(-1deg) scale(1.02);
  }
  100% {
    transform: translate(0px, 0px) rotate(0deg) scale(1);
  }
}

        @media (max-width: 1080px) {
          .pp-hero-card {
            grid-template-columns: 1fr;
          }

          .pp-process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pp-guarantee-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pp-care-grid {
            grid-template-columns: 1fr;
          }

          .pp-final {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 640px) {
          .pp-page {
            padding: 48px 0 62px;
          }

          .pp-shell {
            width: min(100% - 28px, 1120px);
          }

          .pp-hero-card,
          .pp-section,
          .pp-final {
            padding: 22px;
            border-radius: 1.6rem;
          }

          .pp-hero h1 {
            font-size: 42px;
          }

          .pp-section-head {
            flex-direction: column;
          }

          .pp-process-grid,
          .pp-guarantee-grid {
            grid-template-columns: 1fr;
          }

          .pp-step-card {
            min-height: auto;
          }

          .pp-guarantee-card {
            min-height: auto;
          }

          .pp-final-actions,
          .pp-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}