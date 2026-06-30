import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function BusinessModel() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const copy = {
    id: {
      back: "Kembali ke About",
      eyebrow: "Business Model",
      title: "Model Bisnis",
      subtitle:
        "Cara Moobits menciptakan, menghadirkan, dan mengembangkan nilai melalui kualitas homemade, bahan yang lebih sehat, pengalaman digital, dan sweet treats yang dekat dengan pelanggan.",
      description:
        "Moobits menciptakan nilai dengan menggabungkan kualitas homemade, bahan yang lebih sehat, pengalaman pelanggan digital, kemitraan strategis, dan pengelolaan sumber daya yang efisien untuk menghadirkan sweet treats yang comforting sekaligus mendukung pertumbuhan bisnis yang berkelanjutan.",
      insightTitle: "Insight Bisnis",
      insightText:
        "Inovasi, bahan yang lebih sehat, pengalaman digital, dan nilai yang berpusat pada pelanggan membantu Moobits membangun hubungan jangka panjang sekaligus mencapai pertumbuhan bisnis yang berkelanjutan.",
      cards: [
        {
          number: "01",
          emoji: "💰",
          label: "Sumber pendapatan",
          title: "Revenue Streams",
          desc: "Menghasilkan pendapatan berkelanjutan melalui variasi produk dan layanan yang berorientasi pada pelanggan.",
          bullets: [
            "Penjualan Produk: Cookies, Bolu mini & big, Brownies",
            "Paket Bundling",
            "Pesanan Event & Corporate",
            "Produk Seasonal Limited Edition",
            "Membership & Reward Program",
          ],
          className: "bm-card-revenue",
        },
        {
          number: "02",
          emoji: "🤝",
          label: "Mitra pendukung",
          title: "Key Partners",
          desc: "Berkolaborasi dengan mitra terpercaya untuk menjaga kualitas produk dan kelancaran operasional.",
          bullets: [
            "Supplier Bahan Baku Lokal",
            "Supplier Kemasan",
            "Mitra Pembayaran Digital",
            "Mitra Pengiriman",
            "Mitra Event & Komunitas",
            "Penyedia Teknologi QR Code",
          ],
          className: "bm-card-partners",
        },
        {
          number: "03",
          emoji: "🧩",
          label: "Aset utama bisnis",
          title: "Key Resources",
          desc: "Mengelola sumber daya strategis untuk menjaga kualitas produk dan mendukung pertumbuhan bisnis.",
          bullets: [
            "Tim Produksi",
            "Tim Finance & Operations",
            "Tim Marketing & Creative",
            "Bahan Baku Premium",
            "Peralatan Produksi",
            "Sistem Digital QR Code",
            "Identitas Brand",
          ],
          className: "bm-card-resources",
        },
        {
          number: "04",
          emoji: "📊",
          label: "Pengelolaan biaya",
          title: "Cost Structure",
          desc: "Mengelola biaya operasional secara efisien tanpa mengurangi kualitas produk.",
          bullets: [
            "Bahan Baku",
            "Kemasan",
            "Gaji Karyawan",
            "Marketing & Promotion",
            "Technology Maintenance",
            "Distribusi & Logistik",
          ],
          className: "bm-card-cost",
        },
        {
          number: "05",
          emoji: "👥",
          label: "Target pelanggan",
          title: "Customer Segments",
          desc: "Menargetkan kelompok pelanggan yang menyukai sweet treats lezat, lebih sehat, dan comforting.",
          bullets: [
            "Generation Z",
            "Mahasiswa",
            "Young Professionals",
            "Keluarga",
            "Healthy Lifestyle Consumers",
            "Event & Corporate Customers",
          ],
          className: "bm-card-customers",
        },
      ],
    },

    en: {
      back: "Back to About",
      eyebrow: "Business Model",
      title: "Business Model",
      subtitle:
        "How Moobits creates, delivers, and grows value through homemade quality, healthier ingredients, digital experiences, and customer-focused sweet treats.",
      description:
        "Moobits creates value by combining homemade quality, healthier ingredients, digital customer experiences, strategic partnerships, and efficient resource management to deliver comforting sweet treats while achieving sustainable business growth.",
      insightTitle: "Business Insight",
      insightText:
        "Innovation, healthier ingredients, digital experiences, and customer-centric values enable Moobits to build long-term relationships while achieving sustainable business growth.",
      cards: [
        {
          number: "01",
          emoji: "💰",
          label: "How Moobits earns",
          title: "Revenue Streams",
          desc: "Generate sustainable income through diverse product offerings and customer-oriented services.",
          bullets: [
            "Product Sales: Cookies, Bolu mini & big, Brownies",
            "Bundle Packages",
            "Event & Corporate Orders",
            "Seasonal Limited Edition Products",
            "Membership & Reward Program",
          ],
          className: "bm-card-revenue",
        },
        {
          number: "02",
          emoji: "🤝",
          label: "Trusted support system",
          title: "Key Partners",
          desc: "Collaborate with trusted partners to maintain product quality and operational excellence.",
          bullets: [
            "Local Ingredient Suppliers",
            "Packaging Suppliers",
            "Digital Payment Partners",
            "Delivery Partners",
            "Event & Community Partners",
            "QR Code Technology Provider",
          ],
          className: "bm-card-partners",
        },
        {
          number: "03",
          emoji: "🧩",
          label: "Core business assets",
          title: "Key Resources",
          desc: "Leverage strategic resources to ensure consistent quality and business growth.",
          bullets: [
            "Production Team",
            "Finance & Operations Team",
            "Marketing & Creative Team",
            "Premium Ingredients",
            "Production Equipment",
            "QR Code Digital System",
            "Brand Identity",
          ],
          className: "bm-card-resources",
        },
        {
          number: "04",
          emoji: "📊",
          label: "Cost management",
          title: "Cost Structure",
          desc: "Manage operational costs efficiently while maintaining product quality.",
          bullets: [
            "Raw Materials",
            "Packaging",
            "Employee Salaries",
            "Marketing & Promotion",
            "Technology Maintenance",
            "Distribution & Logistics",
          ],
          className: "bm-card-cost",
        },
        {
          number: "05",
          emoji: "👥",
          label: "Who Moobits serves",
          title: "Customer Segments",
          desc: "Focus on customer groups that value delicious, healthier, and comforting sweet treats.",
          bullets: [
            "Generation Z",
            "College Students",
            "Young Professionals",
            "Families",
            "Healthy Lifestyle Consumers",
            "Event & Corporate Customers",
          ],
          className: "bm-card-customers",
        },
      ],
    },
  };

  const text = copy[currentLang];

  return (
    <div className="bm-page" data-testid="page-business-model">
      <div className="bm-bg-glow bm-bg-glow-left" />
      <div className="bm-bg-glow bm-bg-glow-right" />

      <main className="bm-shell">
        <section className="bm-hero bm-fade">
          <Link to="/about" className="bm-back-link">
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <div className="bm-hero-content">
            <div className="bm-eyebrow">
              <span />
              {text.eyebrow}
            </div>

            <h1>{text.title}</h1>
            <p>{text.subtitle}</p>
          </div>

          <div className="bm-description-card">
            <div className="bm-description-icon">🍪</div>
            <p>{text.description}</p>
          </div>
        </section>

        <section className="bm-bento bm-fade">
          {text.cards.map((card) => (
            <article className={`bm-card ${card.className}`} key={card.number}>
              <div className="bm-card-top">
                <span className="bm-number">{card.number}</span>
                <div className="bm-emoji">{card.emoji}</div>
              </div>

              <div className="bm-card-content">
                <span className="bm-label">{card.label}</span>
                <h2>{card.title}</h2>
                <p>{card.desc}</p>
              </div>

              <div className="bm-divider" />

              <ul className="bm-bullets">
                {card.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span>✓</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="bm-insight bm-fade">
          <div className="bm-insight-badge">✨</div>

          <div>
            <span>{currentLang === "id" ? "Strategic takeaway" : "Strategic takeaway"}</span>
            <h2>{text.insightTitle}</h2>
            <p>{text.insightText}</p>
          </div>

          <Link to="/menu" className="bm-insight-link">
            {currentLang === "id" ? "Lihat Menu" : "View Menu"}
            <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>

      <style>{`
        .bm-page {
          --bm-black: #121212;
          --bm-brown: #8D5B4C;
          --bm-yellow: #FCD34D;
          --bm-cream: #FDFBF7;
          --bm-muted: #525252;
          --bm-border: rgba(18, 18, 18, 0.06);

          position: relative;
          overflow: hidden;
          min-height: 100vh;
          padding: 56px 0 76px;
          background:
            radial-gradient(circle at top left, rgba(252, 211, 77, 0.16), transparent 32%),
            linear-gradient(180deg, #ffffff 0%, #fdfbf7 52%, #ffffff 100%);
          color: var(--bm-black);
        }

        .bm-page * {
          box-sizing: border-box;
        }

        .bm-bg-glow {
          position: absolute;
          border-radius: 999px;
          filter: blur(42px);
          pointer-events: none;
        }

        .bm-bg-glow-left {
          width: 340px;
          height: 340px;
          left: -140px;
          top: 220px;
          background: rgba(252, 211, 77, 0.18);
        }

        .bm-bg-glow-right {
          width: 360px;
          height: 360px;
          right: -150px;
          top: 520px;
          background: rgba(141, 91, 76, 0.09);
        }

        .bm-shell {
          position: relative;
          z-index: 1;
          width: min(100% - 40px, 1120px);
          margin: 0 auto;
        }

        .bm-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--bm-muted);
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .bm-back-link:hover {
          color: var(--bm-brown);
          transform: translateX(-3px);
        }

        .bm-hero {
          padding: 8px 0 34px;
        }

        .bm-hero-content {
          max-width: 880px;
          margin-top: 42px;
        }

        .bm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--bm-brown);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .bm-eyebrow span {
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--bm-brown);
        }

        .bm-page h1,
        .bm-page h2 {
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          color: var(--bm-black);
          letter-spacing: -0.035em;
        }

        .bm-hero h1 {
          margin: 18px 0 0;
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.02;
          font-weight: 850;
        }

        .bm-hero p {
          max-width: 820px;
          margin: 18px 0 0;
          color: var(--bm-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .bm-description-card {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 16px;
          align-items: start;
          max-width: 940px;
          margin-top: 28px;
          padding: 22px;
          border-radius: 1.8rem;
          background: rgba(253, 251, 247, 0.82);
          border: 1px solid var(--bm-border);
          box-shadow: 0 22px 56px -44px rgba(141, 91, 76, 0.48);
          backdrop-filter: blur(12px);
        }

        .bm-description-card::after {
          content: "";
          position: absolute;
          right: 24px;
          bottom: 20px;
          width: 70px;
          height: 10px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.5);
        }

        .bm-description-icon,
        .bm-emoji,
        .bm-insight-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.28);
          border: 1px solid rgba(252, 211, 77, 0.55);
          box-shadow: 0 14px 32px -22px rgba(141, 91, 76, 0.6);
        }

        .bm-description-icon {
          width: 48px;
          height: 48px;
          font-size: 23px;
        }

        .bm-description-card p {
          position: relative;
          z-index: 1;
          margin: 0;
          color: var(--bm-muted);
          font-size: 15.5px;
          line-height: 1.8;
        }

        .bm-bento {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-top: 20px;
        }

        .bm-card {
          position: relative;
          overflow: hidden;
          min-height: 360px;
          display: flex;
          flex-direction: column;
          border-radius: 2rem;
          padding: 24px;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.16), transparent 35%),
            rgba(255, 255, 255, 0.88);
          border: 1px solid var(--bm-border);
          box-shadow: 0 22px 60px -48px rgba(141, 91, 76, 0.58);
          transition:
            transform 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease,
            background 0.28s ease;
        }

        .bm-card::before {
          content: "";
          position: absolute;
          right: -22px;
          top: -22px;
          width: 86px;
          height: 86px;
          border-radius: 999px;
          background: rgba(141, 91, 76, 0.06);
        }

        .bm-card::after {
          content: "• • •";
          position: absolute;
          right: 24px;
          bottom: 18px;
          color: rgba(141, 91, 76, 0.18);
          letter-spacing: 5px;
          font-size: 18px;
        }

        .bm-card:hover {
          transform: translateY(-7px);
          border-color: rgba(252, 211, 77, 0.55);
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.24), transparent 38%),
            #fffaf0;
          box-shadow:
            0 34px 82px -56px rgba(141, 91, 76, 0.72),
            0 0 0 6px rgba(252, 211, 77, 0.08);
        }

        .bm-card-revenue {
          grid-column: span 2;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.26), transparent 34%),
            linear-gradient(135deg, #ffffff 0%, #fff7dc 100%);
        }

        .bm-card-cost,
        .bm-card-customers {
          grid-column: span 1;
        }

        .bm-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 26px;
        }

        .bm-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 46px;
          height: 32px;
          padding: 0 12px;
          border-radius: 999px;
          background: var(--bm-yellow);
          color: var(--bm-black);
          font-size: 12px;
          font-weight: 900;
        }

        .bm-emoji {
          width: 54px;
          height: 54px;
          font-size: 24px;
        }

        .bm-label {
          display: inline-flex;
          width: fit-content;
          margin-bottom: 12px;
          border-radius: 999px;
          padding: 6px 10px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--bm-brown);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .bm-card h2 {
          margin: 0;
          font-size: clamp(25px, 2.6vw, 34px);
          line-height: 1.08;
          font-weight: 850;
        }

        .bm-card-content p {
          margin: 12px 0 0;
          color: var(--bm-muted);
          font-size: 15px;
          line-height: 1.72;
        }

        .bm-divider {
          width: 100%;
          height: 3px;
          margin: 20px 0;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            var(--bm-yellow),
            rgba(141, 91, 76, 0.2),
            transparent
          );
        }

        .bm-bullets {
          display: grid;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .bm-bullets li {
          display: grid;
          grid-template-columns: 22px 1fr;
          gap: 9px;
          color: #3f3f3f;
          font-size: 14.5px;
          line-height: 1.55;
        }

        .bm-bullets li span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          margin-top: 1px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.28);
          color: var(--bm-brown);
          font-size: 11px;
          font-weight: 900;
        }

        .bm-insight {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 64px 1fr auto;
          gap: 18px;
          align-items: center;
          margin-top: 20px;
          padding: 26px;
          border-radius: 2rem;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.28), transparent 32%),
            linear-gradient(135deg, rgba(18, 18, 18, 0.96), rgba(70, 48, 39, 0.96));
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 26px 78px -54px rgba(18, 18, 18, 0.8);
          color: white;
        }

        .bm-insight-badge {
          width: 56px;
          height: 56px;
          font-size: 24px;
        }

        .bm-insight span {
          display: block;
          margin-bottom: 8px;
          color: var(--bm-yellow);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .bm-insight h2 {
          margin: 0;
          color: white;
          font-size: clamp(26px, 3vw, 38px);
          font-weight: 850;
        }

        .bm-insight p {
          max-width: 760px;
          margin: 10px 0 0;
          color: rgba(255, 255, 255, 0.74);
          font-size: 15.5px;
          line-height: 1.75;
        }

        .bm-insight-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          border-radius: 999px;
          padding: 13px 18px;
          background: var(--bm-yellow);
          color: var(--bm-black);
          text-decoration: none;
          font-size: 14px;
          font-weight: 850;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .bm-insight-link:hover {
          transform: translateY(-3px);
          background: white;
        }

        .bm-fade {
          animation: bmFadeUp 0.75s ease both;
        }

        @keyframes bmFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 980px) {
          .bm-bento {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .bm-card-revenue {
            grid-column: span 2;
          }

          .bm-insight {
            grid-template-columns: 56px 1fr;
          }

          .bm-insight-link {
            grid-column: 2;
            width: fit-content;
          }
        }

        @media (max-width: 680px) {
          .bm-page {
            padding: 40px 0 56px;
          }

          .bm-shell {
            width: min(100% - 28px, 1120px);
          }

          .bm-hero h1 {
            font-size: 42px;
          }

          .bm-description-card {
            grid-template-columns: 1fr;
          }

          .bm-bento {
            grid-template-columns: 1fr;
          }

          .bm-card,
          .bm-card-revenue {
            grid-column: auto;
          }

          .bm-card {
            min-height: auto;
            padding: 22px;
            border-radius: 1.6rem;
          }

          .bm-insight {
            grid-template-columns: 1fr;
            padding: 24px;
            border-radius: 1.6rem;
          }

          .bm-insight-link {
            grid-column: auto;
          }
        }
      `}</style>
    </div>
  );
}