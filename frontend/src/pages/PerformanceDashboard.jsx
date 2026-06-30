import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function PerformanceDashboard() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const copy = {
    id: {
      back: "Kembali ke About",
      eyebrow: "Performance",
      title: "Dashboard Kinerja",
      subtitle:
        "Cara Moobits memantau kepuasan pelanggan, pertumbuhan, inovasi, operasional, dan dampak berkelanjutan.",
      description:
        "Moobits memantau kinerja inovasi melalui Key Performance Indicators (KPI) yang terukur untuk mendukung perbaikan berkelanjutan, kepuasan pelanggan, keunggulan operasional, pertumbuhan bisnis, dan pengembangan yang berkelanjutan.",
      snapshot: [
        ["🎯", "Fokus KPI", "Pelanggan, Pertumbuhan, Inovasi"],
        ["🗓️", "Ritme Evaluasi", "Evaluasi Bulanan"],
        ["🛠️", "Area Perbaikan", "Produk, Layanan, Operasional"],
        ["🌱", "Fokus Keberlanjutan", "Kemasan, Supplier, Limbah"],
      ],
      summaries: [
        {
          emoji: "💛",
          label: "Kualitas Pengalaman",
          title: "Kepuasan Pelanggan",
          desc: "Menghadirkan pengalaman manis yang berkesan.",
          spark: "Taste · Service · Packaging",
        },
        {
          emoji: "📈",
          label: "Perluasan Pasar",
          title: "Pertumbuhan Pelanggan",
          desc: "Memperluas komunitas pelanggan melalui inovasi.",
          spark: "Reach · Awareness · Repeat",
        },
        {
          emoji: "✨",
          label: "Inovasi Produk & Digital",
          title: "Keberhasilan Inovasi",
          desc: "Menciptakan produk dan pengalaman digital yang lebih baik.",
          spark: "QR · Product · Experience",
        },
      ],
      kpis: [
        {
          emoji: "💛",
          title: "Kepuasan Pelanggan",
          type: "circle",
          value: "90%",
          target: "Target ≥ 90%",
          desc: "Mengukur kepuasan pelanggan berdasarkan kualitas produk, rasa, kemasan, kualitas pelayanan, dan pengalaman pelanggan secara keseluruhan.",
          tags: ["Kualitas Rasa", "Pengalaman Layanan"],
        },
        {
          emoji: "📈",
          title: "Pertumbuhan Pelanggan",
          type: "area",
          target: "Target ≥ 20% Annual Growth",
          desc: "Mengukur akuisisi pelanggan tahunan, pertumbuhan pelanggan, dan perluasan pasar.",
          tags: ["Pelanggan Baru", "Jangkauan Pasar"],
        },
        {
          emoji: "🔁",
          title: "Tingkat Pembelian Ulang",
          type: "bar",
          value: "40%",
          target: "Target ≥ 40%",
          desc: "Mengukur loyalitas pelanggan melalui pembelian ulang dan retensi pelanggan jangka panjang.",
          tags: ["Loyalitas", "Retensi"],
        },
        {
          emoji: "⚙️",
          title: "Efisiensi Operasional",
          type: "gauge",
          target: "Maintain efficient operational performance",
          desc: "Mengukur efisiensi produksi, pemenuhan pesanan, pemanfaatan sumber daya, dan konsistensi operasional.",
          tags: ["Alur Produksi", "Pemenuhan Pesanan"],
        },
        {
          emoji: "✨",
          title: "Tingkat Keberhasilan Inovasi",
          type: "donut",
          value: "85%",
          target: "Target ≥ 85%",
          desc: "Mengukur keberhasilan implementasi inovasi produk yang lebih sehat, fitur digital QR Code, dan peningkatan layanan secara berkelanjutan.",
          tags: ["Inovasi Produk", "Fitur Digital"],
        },
        {
          emoji: "🌱",
          title: "Dampak Sosial & Lingkungan",
          type: "sustainability",
          target: "Sustainable Impact",
          desc: "Moobits berkomitmen pada praktik bisnis berkelanjutan dengan menggunakan kemasan ramah lingkungan, mendukung supplier lokal, dan terus mengurangi limbah produksi sambil menciptakan nilai positif bagi masyarakat.",
          tags: ["Keberlanjutan", "Nilai Komunitas"],
          mini: [
            "🌱 Kemasan Ramah Lingkungan",
            "🤝 Dukungan Supplier Lokal",
            "♻ Pengurangan Limbah Produksi",
          ],
        },
      ],
      analytics: [
        {
          emoji: "📊",
          title: "Monthly Trend Snapshot",
          desc: "Ilustrasi pemantauan tren bulanan untuk melihat arah perkembangan KPI.",
          type: "bars",
        },
        {
          emoji: "🧭",
          title: "KPI Status Breakdown",
          desc: "Membantu membedakan KPI yang on track, perlu perbaikan, dan masih dipantau.",
          type: "segments",
        },
        {
          emoji: "💬",
          title: "Customer Feedback Highlights",
          desc: "Insight singkat dari kualitas rasa, kemasan, dan pengalaman layanan.",
          type: "feedback",
          chips: ["Taste Quality", "Packaging Experience"],
        },
      ],
      cycleTitle: "Siklus Evaluasi Kinerja",
      cycleDesc:
        "Moobits menggunakan pemantauan KPI sebagai siklus berkelanjutan untuk belajar, memperbaiki, dan berkembang.",
      cycle: [
        ["🔍", "Pantau"],
        ["📝", "Evaluasi"],
        ["🛠️", "Perbaiki"],
        ["🌱", "Tumbuh"],
      ],
      finalLabel: "KPI Monitoring",
      finalTitle: "Ringkasan Kinerja Inovasi",
      finalText:
        "Moobits secara berkelanjutan mengevaluasi kinerja inovasi melalui pemantauan KPI untuk mengidentifikasi peluang perbaikan, meningkatkan kepuasan pelanggan, mengoptimalkan efisiensi operasional, dan mendukung pertumbuhan bisnis yang berkelanjutan.",
      cta: "Lihat Menu",
    },

    en: {
      back: "Back to About",
      eyebrow: "Performance",
      title: "Performance Dashboard",
      subtitle:
        "How Moobits tracks customer happiness, growth, innovation, operations, and sustainable impact.",
      description:
        "Moobits monitors innovation performance through measurable Key Performance Indicators (KPIs) to support continuous improvement, customer satisfaction, operational excellence, business growth, and sustainable development.",
      snapshot: [
        ["🎯", "KPI Focus", "Customer, Growth, Innovation"],
        ["🗓️", "Review Rhythm", "Monthly Evaluation"],
        ["🛠️", "Improvement Area", "Product, Service, Operations"],
        ["🌱", "Sustainability Focus", "Packaging, Suppliers, Waste"],
      ],
      summaries: [
        {
          emoji: "💛",
          label: "Experience Quality",
          title: "Customer Satisfaction",
          desc: "Delivering memorable sweet experiences.",
          spark: "Taste · Service · Packaging",
        },
        {
          emoji: "📈",
          label: "Market Expansion",
          title: "Customer Growth",
          desc: "Expanding our community through innovation.",
          spark: "Reach · Awareness · Repeat",
        },
        {
          emoji: "✨",
          label: "Product & Digital Innovation",
          title: "Innovation Success",
          desc: "Creating better products and digital experiences.",
          spark: "QR · Product · Experience",
        },
      ],
      kpis: [
        {
          emoji: "💛",
          title: "Customer Satisfaction",
          type: "circle",
          value: "90%",
          target: "Target ≥ 90%",
          desc: "Measure customer satisfaction based on product quality, taste, packaging, service quality, and overall customer experience.",
          tags: ["Taste Quality", "Service Experience"],
        },
        {
          emoji: "📈",
          title: "Customer Growth",
          type: "area",
          target: "Target ≥ 20% Annual Growth",
          desc: "Measure annual customer acquisition, customer growth, and market expansion.",
          tags: ["New Customers", "Market Reach"],
        },
        {
          emoji: "🔁",
          title: "Repeat Purchase Rate",
          type: "bar",
          value: "40%",
          target: "Target ≥ 40%",
          desc: "Measure customer loyalty through repeat purchases and long-term customer retention.",
          tags: ["Loyalty", "Retention"],
        },
        {
          emoji: "⚙️",
          title: "Operational Efficiency",
          type: "gauge",
          target: "Maintain efficient operational performance",
          desc: "Measure production efficiency, order fulfillment, resource utilization, and operational consistency.",
          tags: ["Production Flow", "Order Fulfillment"],
        },
        {
          emoji: "✨",
          title: "Innovation Success Rate",
          type: "donut",
          value: "85%",
          target: "Target ≥ 85%",
          desc: "Measure the successful implementation of healthier product innovation, QR Code digital features, and continuous service improvement.",
          tags: ["Product Innovation", "Digital Features"],
        },
        {
          emoji: "🌱",
          title: "Social & Environmental Impact",
          type: "sustainability",
          target: "Sustainable Impact",
          desc: "Moobits is committed to sustainable business practices by using environmentally friendly packaging, supporting local suppliers, and continuously reducing production waste while creating positive value for the community.",
          tags: ["Sustainability", "Community Value"],
          mini: [
            "🌱 Eco-friendly Packaging",
            "🤝 Support for Local Suppliers",
            "♻ Waste Reduction Initiative",
          ],
        },
      ],
      analytics: [
        {
          emoji: "📊",
          title: "Monthly Trend Snapshot",
          desc: "A simple monthly monitoring view to understand KPI movement direction.",
          type: "bars",
        },
        {
          emoji: "🧭",
          title: "KPI Status Breakdown",
          desc: "Helps separate on-track KPIs, improvement areas, and ongoing monitoring.",
          type: "segments",
        },
        {
          emoji: "💬",
          title: "Customer Feedback Highlights",
          desc: "Compact insight from taste quality, packaging, and service experience.",
          type: "feedback",
          chips: ["Taste Quality", "Packaging Experience"],
        },
      ],
      cycleTitle: "Performance Review Cycle",
      cycleDesc:
        "Moobits uses KPI monitoring as a continuous loop to learn, improve, and grow.",
      cycle: [
        ["🔍", "Track"],
        ["📝", "Review"],
        ["🛠️", "Improve"],
        ["🌱", "Grow"],
      ],
      finalLabel: "KPI Monitoring",
      finalTitle: "Innovation Performance Summary",
      finalText:
        "Moobits continuously evaluates innovation performance through KPI monitoring to identify improvement opportunities, enhance customer satisfaction, optimize operational efficiency, and support sustainable business growth.",
      cta: "View Menu",
    },
  };

  const text = copy[currentLang];

  const renderKpiVisual = (item) => {
    if (item.type === "circle") {
      return (
        <div className="pf-radial">
          <svg viewBox="0 0 124 124">
            <circle className="pf-radial-bg" cx="62" cy="62" r="48" />
            <circle className="pf-radial-line pf-radial-90" cx="62" cy="62" r="48" />
          </svg>
          <strong>{item.value}</strong>
        </div>
      );
    }

    if (item.type === "donut") {
      return (
        <div className="pf-radial">
          <svg viewBox="0 0 124 124">
            <circle className="pf-radial-bg" cx="62" cy="62" r="48" />
            <circle className="pf-radial-line pf-radial-85" cx="62" cy="62" r="48" />
          </svg>
          <strong>{item.value}</strong>
        </div>
      );
    }

    if (item.type === "area") {
      return (
        <svg className="pf-area-chart" viewBox="0 0 260 120">
          <path
            className="pf-area-fill"
            d="M16 94 C46 82 54 62 82 66 C116 72 126 42 154 44 C190 46 204 24 244 18 L244 106 L16 106 Z"
          />
          <path
            className="pf-area-line"
            d="M16 94 C46 82 54 62 82 66 C116 72 126 42 154 44 C190 46 204 24 244 18"
          />
          <circle cx="16" cy="94" r="5" />
          <circle cx="82" cy="66" r="5" />
          <circle cx="154" cy="44" r="5" />
          <circle cx="244" cy="18" r="6" />
        </svg>
      );
    }

    if (item.type === "bar") {
      return (
        <div className="pf-segment-bar">
          <div className="pf-segment-track">
            <span />
          </div>
          <div className="pf-segment-meta">
            <strong>40%</strong>
            <small>repeat target</small>
          </div>
        </div>
      );
    }

    if (item.type === "gauge") {
      return (
        <div className="pf-gauge">
          <svg viewBox="0 0 180 104">
            <path className="pf-gauge-bg" d="M24 88 A66 66 0 0 1 156 88" />
            <path className="pf-gauge-line" d="M24 88 A66 66 0 0 1 156 88" />
          </svg>
          <div className="pf-gauge-center">
            <strong>Stable</strong>
            <span>monitoring</span>
          </div>
        </div>
      );
    }

    return (
      <div className="pf-sustain-list">
        {item.mini.map((mini) => (
          <span key={mini}>{mini}</span>
        ))}
      </div>
    );
  };

  const renderAnalyticsVisual = (item) => {
    if (item.type === "bars") {
      return (
        <div className="pf-mini-bars">
          {[44, 58, 51, 70, 64, 82].map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
      );
    }

    if (item.type === "segments") {
      return (
        <div className="pf-status-ring">
          <div className="pf-status-dot" />
          <div>
            <strong>On Track</strong>
            <span>Monitoring</span>
          </div>
        </div>
      );
    }

    return (
      <div className="pf-feedback-chips">
        {item.chips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
    );
  };

  return (
    <div className="pf-page" data-testid="page-performance-dashboard">
      <div className="pf-glow pf-glow-left" />
      <div className="pf-glow pf-glow-right" />

      <main className="pf-shell">
        <section className="pf-hero pf-fade">
          <Link to="/about" className="pf-back-link">
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <div className="pf-hero-grid">
            <div className="pf-hero-copy">
              <div className="pf-eyebrow">
                <span />
                {text.eyebrow}
              </div>

              <h1>{text.title}</h1>
              <p>{text.subtitle}</p>
            </div>

            <div className="pf-description-card">
              <div className="pf-description-icon">📊</div>
              <p>{text.description}</p>
            </div>
          </div>
        </section>

        <section className="pf-snapshot pf-fade">
          {text.snapshot.map(([emoji, label, value]) => (
            <article className="pf-chip" key={label}>
              <span>{emoji}</span>
              <div>
                <strong>{label}</strong>
                <p>{value}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="pf-summary-grid pf-fade">
          {text.summaries.map((item) => (
            <article className="pf-summary-card" key={item.title}>
              <div className="pf-summary-top">
                <div className="pf-summary-emoji">{item.emoji}</div>
                <span>{item.label}</span>
              </div>

              <h2>{item.title}</h2>
              <p>{item.desc}</p>

              <div className="pf-summary-spark">
                <i />
                <small>{item.spark}</small>
              </div>
            </article>
          ))}
        </section>

        <section className="pf-section-title pf-fade">
          <span>{currentLang === "id" ? "Monitoring indicators" : "Monitoring indicators"}</span>
          <h2>{currentLang === "id" ? "Main KPI Dashboard" : "Main KPI Dashboard"}</h2>
        </section>

        <section className="pf-kpi-grid pf-fade">
          {text.kpis.map((item, index) => (
            <article
              className={`pf-kpi-card ${
                index === 5 ? "pf-kpi-card-wide" : ""
              }`}
              key={item.title}
            >
              <div className="pf-kpi-top">
                <div className="pf-kpi-emoji">{item.emoji}</div>
                <span>{item.target}</span>
              </div>

              <h2>{item.title}</h2>

              <div className="pf-visual">{renderKpiVisual(item)}</div>

              <p>{item.desc}</p>

              <div className="pf-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="pf-analytics-grid pf-fade">
          {text.analytics.map((item) => (
            <article className="pf-analytics-card" key={item.title}>
              <div className="pf-analytics-top">
                <div>{item.emoji}</div>
                <h3>{item.title}</h3>
              </div>

              <div className="pf-analytics-visual">
                {renderAnalyticsVisual(item)}
              </div>

              <p>{item.desc}</p>
            </article>
          ))}
        </section>

        <section className="pf-cycle pf-fade">
          <div className="pf-cycle-head">
            <span>{currentLang === "id" ? "Continuous loop" : "Continuous loop"}</span>
            <h2>{text.cycleTitle}</h2>
            <p>{text.cycleDesc}</p>
          </div>

          <div className="pf-cycle-steps">
            {text.cycle.map(([emoji, title], index) => (
              <article className="pf-cycle-step" key={title}>
                <div>{emoji}</div>
                <strong>{title}</strong>
                {index < text.cycle.length - 1 && <span>→</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="pf-final pf-fade">
          <div className="pf-final-badge">💡</div>

          <div>
            <span>{text.finalLabel}</span>
            <h2>{text.finalTitle}</h2>
            <p>{text.finalText}</p>
          </div>

          <Link to="/menu" className="pf-final-link">
            {text.cta}
            <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>

      <style>{`
        .pf-page {
          --pf-black: #121212;
          --pf-brown: #8D5B4C;
          --pf-yellow: #FCD34D;
          --pf-cream: #FDFBF7;
          --pf-muted: #525252;
          --pf-border: rgba(18, 18, 18, 0.06);

          position: relative;
          overflow: hidden;
          min-height: 100vh;
          padding: 72px 0 88px;
          background:
            radial-gradient(circle at top left, rgba(252, 211, 77, 0.14), transparent 30%),
            linear-gradient(180deg, #ffffff 0%, #fdfbf7 46%, #ffffff 100%);
          color: var(--pf-black);
        }

        .pf-page * {
          box-sizing: border-box;
        }

        .pf-glow {
          position: absolute;
          border-radius: 999px;
          filter: blur(46px);
          pointer-events: none;
        }

        .pf-glow-left {
          width: 330px;
          height: 330px;
          left: -130px;
          top: 300px;
          background: rgba(252, 211, 77, 0.16);
        }

        .pf-glow-right {
          width: 360px;
          height: 360px;
          right: -150px;
          top: 760px;
          background: rgba(141, 91, 76, 0.08);
        }

        .pf-shell {
          position: relative;
          z-index: 1;
          width: min(100% - 48px, 1120px);
          margin: 0 auto;
        }

        .pf-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          color: var(--pf-muted);
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .pf-back-link:hover {
          color: var(--pf-brown);
          transform: translateX(-3px);
        }

        .pf-hero {
          padding: 4px 0 30px;
        }

        .pf-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.75fr);
          gap: 30px;
          align-items: end;
          margin-top: 42px;
        }

        .pf-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--pf-brown);
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .pf-eyebrow span {
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--pf-brown);
        }

        .pf-page h1,
        .pf-page h2,
        .pf-page h3 {
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          color: var(--pf-black);
          letter-spacing: -0.035em;
        }

        .pf-hero h1 {
          max-width: 760px;
          margin: 18px 0 0;
          font-size: clamp(42px, 6vw, 70px);
          line-height: 1.02;
          font-weight: 850;
        }

        .pf-hero-copy p {
          max-width: 740px;
          margin: 18px 0 0;
          color: var(--pf-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .pf-description-card {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 50px 1fr;
          gap: 16px;
          padding: 22px;
          border-radius: 1.7rem;
          background: rgba(253, 251, 247, 0.86);
          border: 1px solid var(--pf-border);
          box-shadow: 0 22px 56px -46px rgba(141, 91, 76, 0.48);
          backdrop-filter: blur(12px);
        }

        .pf-description-card::after {
          content: "";
          position: absolute;
          right: 22px;
          bottom: 18px;
          width: 78px;
          height: 8px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.42);
        }

        .pf-description-icon,
        .pf-summary-emoji,
        .pf-kpi-emoji,
        .pf-final-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.28);
          border: 1px solid rgba(252, 211, 77, 0.52);
          box-shadow: 0 14px 32px -22px rgba(141, 91, 76, 0.6);
        }

        .pf-description-icon {
          width: 46px;
          height: 46px;
          font-size: 22px;
        }

        .pf-description-card p {
          position: relative;
          z-index: 1;
          margin: 0;
          color: var(--pf-muted);
          font-size: 14.5px;
          line-height: 1.75;
        }

        .pf-snapshot {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-top: 22px;
        }

        .pf-chip {
          display: grid;
          grid-template-columns: 38px 1fr;
          gap: 10px;
          align-items: center;
          min-height: 86px;
          padding: 14px;
          border-radius: 1.35rem;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid var(--pf-border);
          box-shadow: 0 14px 38px -34px rgba(141, 91, 76, 0.48);
        }

        .pf-chip > span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.24);
        }

        .pf-chip strong {
          display: block;
          color: var(--pf-brown);
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.12em;
        }

        .pf-chip p {
          margin: 5px 0 0;
          color: var(--pf-muted);
          font-size: 12.5px;
          line-height: 1.35;
        }

        .pf-summary-grid,
        .pf-kpi-grid,
        .pf-analytics-grid,
        .pf-cycle,
        .pf-final {
          margin-top: 28px;
        }

        .pf-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .pf-summary-card,
        .pf-kpi-card,
        .pf-analytics-card,
        .pf-cycle,
        .pf-final {
          border-radius: 2rem;
          border: 1px solid var(--pf-border);
          box-shadow: 0 22px 60px -50px rgba(141, 91, 76, 0.58);
          transition:
            transform 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease,
            background 0.28s ease;
        }

        .pf-summary-card,
        .pf-kpi-card,
        .pf-analytics-card {
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.14), transparent 34%),
            rgba(255, 255, 255, 0.92);
        }

        .pf-summary-card {
          padding: 22px;
        }

        .pf-summary-card:hover,
        .pf-kpi-card:hover,
        .pf-analytics-card:hover {
          transform: translateY(-6px);
          border-color: rgba(252, 211, 77, 0.55);
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.22), transparent 38%),
            #fffaf0;
          box-shadow:
            0 32px 76px -56px rgba(141, 91, 76, 0.72),
            0 0 0 6px rgba(252, 211, 77, 0.07);
        }

        .pf-summary-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .pf-summary-emoji {
          width: 52px;
          height: 52px;
          font-size: 23px;
        }

        .pf-summary-top > span,
        .pf-section-title > span,
        .pf-cycle-head > span,
        .pf-final span {
          display: inline-flex;
          width: fit-content;
          border-radius: 999px;
          padding: 6px 10px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--pf-brown);
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .pf-summary-card h2 {
          margin: 0;
          font-size: 26px;
          line-height: 1.08;
          font-weight: 850;
        }

        .pf-summary-card p {
          margin: 10px 0 0;
          color: var(--pf-muted);
          line-height: 1.65;
          font-size: 14.5px;
        }

        .pf-summary-spark {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
        }

        .pf-summary-spark i {
          width: 42px;
          height: 5px;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--pf-yellow), rgba(141, 91, 76, 0.2));
        }

        .pf-summary-spark small {
          color: var(--pf-muted);
          font-size: 12px;
          font-weight: 750;
        }

        .pf-section-title {
          margin-top: 40px;
          max-width: 740px;
        }

        .pf-section-title h2 {
          margin: 12px 0 0;
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.05;
          font-weight: 850;
        }

        .pf-kpi-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .pf-kpi-card {
          min-height: 440px;
          display: flex;
          flex-direction: column;
          padding: 24px;
        }

        .pf-kpi-card-wide {
          grid-column: span 2;
        }

        .pf-kpi-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .pf-kpi-emoji {
          width: 52px;
          height: 52px;
          font-size: 23px;
          flex: 0 0 auto;
        }

        .pf-kpi-top > span {
          max-width: 180px;
          border-radius: 999px;
          padding: 8px 11px;
          background: var(--pf-yellow);
          color: var(--pf-black);
          font-size: 11px;
          line-height: 1.25;
          font-weight: 900;
          text-align: right;
        }

        .pf-kpi-card h2 {
          margin: 0;
          font-size: 27px;
          line-height: 1.08;
          font-weight: 850;
        }

        .pf-visual {
          min-height: 128px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 22px 0;
          padding: 10px 0;
        }

        .pf-kpi-card > p {
          margin: 0;
          color: var(--pf-muted);
          line-height: 1.68;
          font-size: 14px;
        }

        .pf-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
          padding-top: 20px;
        }

        .pf-tags span {
          border-radius: 999px;
          padding: 7px 10px;
          background: rgba(141, 91, 76, 0.08);
          color: var(--pf-brown);
          font-size: 11.5px;
          font-weight: 800;
        }

        .pf-radial {
          position: relative;
          width: 124px;
          height: 124px;
        }

        .pf-radial svg {
          width: 124px;
          height: 124px;
          transform: rotate(-90deg);
        }

        .pf-radial-bg {
          fill: none;
          stroke: rgba(141, 91, 76, 0.09);
          stroke-width: 13;
        }

        .pf-radial-line {
          fill: none;
          stroke: var(--pf-yellow);
          stroke-width: 13;
          stroke-linecap: round;
          stroke-dasharray: 302;
          animation: pfCircle 1.2s ease both;
        }

        .pf-radial-90 {
          stroke-dashoffset: 30;
        }

        .pf-radial-85 {
          stroke-dashoffset: 45;
        }

        .pf-radial strong {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--pf-brown);
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 26px;
          font-weight: 900;
        }

        .pf-area-chart {
          width: min(100%, 260px);
          height: auto;
          overflow: visible;
        }

        .pf-area-fill {
          fill: rgba(252, 211, 77, 0.18);
          opacity: 0;
          animation: pfFadeIn 0.8s ease 0.4s both;
        }

        .pf-area-line {
          fill: none;
          stroke: var(--pf-yellow);
          stroke-width: 8;
          stroke-linecap: round;
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
          animation: pfLine 1.2s ease both;
        }

        .pf-area-chart circle {
          fill: var(--pf-brown);
        }

        .pf-segment-bar {
          width: min(100%, 250px);
        }

        .pf-segment-track {
          position: relative;
          overflow: hidden;
          height: 24px;
          border-radius: 999px;
          background: rgba(141, 91, 76, 0.1);
        }

        .pf-segment-track span {
          display: block;
          width: 40%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--pf-yellow), var(--pf-brown));
          animation: pfBar 1.1s ease both;
        }

        .pf-segment-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 10px;
          color: var(--pf-muted);
        }

        .pf-segment-meta strong {
          color: var(--pf-brown);
          font-size: 24px;
          font-weight: 900;
        }

        .pf-segment-meta small {
          font-weight: 800;
        }

        .pf-gauge {
          position: relative;
          width: 180px;
          height: 112px;
        }

        .pf-gauge svg {
          width: 180px;
          height: 104px;
          overflow: visible;
        }

        .pf-gauge-bg,
        .pf-gauge-line {
          fill: none;
          stroke-linecap: round;
          stroke-width: 16;
        }

        .pf-gauge-bg {
          stroke: rgba(141, 91, 76, 0.1);
        }

        .pf-gauge-line {
          stroke: var(--pf-yellow);
          stroke-dasharray: 220;
          stroke-dashoffset: 62;
          animation: pfGauge 1.1s ease both;
        }

        .pf-gauge-center {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          text-align: center;
        }

        .pf-gauge-center strong {
          display: block;
          color: var(--pf-brown);
          font-size: 18px;
          font-weight: 900;
        }

        .pf-gauge-center span {
          color: var(--pf-muted);
          font-size: 12px;
          font-weight: 800;
        }

        .pf-sustain-list {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          width: 100%;
        }

        .pf-sustain-list span {
          display: flex;
          align-items: center;
          min-height: 80px;
          border-radius: 1.2rem;
          padding: 13px;
          background: rgba(253, 251, 247, 0.92);
          border: 1px solid var(--pf-border);
          color: var(--pf-muted);
          font-size: 13px;
          font-weight: 780;
          line-height: 1.35;
        }

        .pf-analytics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .pf-analytics-card {
          min-height: 250px;
          padding: 22px;
        }

        .pf-analytics-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pf-analytics-top div {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.24);
        }

        .pf-analytics-top h3 {
          margin: 0;
          font-size: 21px;
          line-height: 1.1;
        }

        .pf-analytics-visual {
          min-height: 88px;
          display: flex;
          align-items: center;
          margin: 18px 0;
        }

        .pf-analytics-card p {
          margin: 0;
          color: var(--pf-muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .pf-mini-bars {
          display: flex;
          align-items: end;
          gap: 7px;
          width: 100%;
          height: 82px;
        }

        .pf-mini-bars span {
          flex: 1;
          min-width: 12px;
          border-radius: 999px 999px 4px 4px;
          background: linear-gradient(180deg, var(--pf-yellow), rgba(141, 91, 76, 0.72));
          animation: pfBars 0.9s ease both;
        }

        .pf-status-ring {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .pf-status-dot {
          width: 78px;
          height: 78px;
          border-radius: 999px;
          background:
            conic-gradient(var(--pf-yellow) 0 58%, rgba(141, 91, 76, 0.28) 58% 80%, rgba(141, 91, 76, 0.08) 80% 100%);
          border: 10px solid #fffaf0;
          box-shadow: 0 12px 28px -22px rgba(141, 91, 76, 0.65);
        }

        .pf-status-ring strong {
          display: block;
          color: var(--pf-brown);
          font-size: 18px;
          font-weight: 900;
        }

        .pf-status-ring span {
          color: var(--pf-muted);
          font-size: 13px;
          font-weight: 800;
        }

        .pf-feedback-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .pf-feedback-chips span {
          border-radius: 999px;
          padding: 10px 12px;
          background: rgba(252, 211, 77, 0.2);
          color: var(--pf-brown);
          font-size: 13px;
          font-weight: 850;
        }

        .pf-cycle {
          padding: 26px;
          background: rgba(253, 251, 247, 0.9);
        }

        .pf-cycle-head {
          max-width: 720px;
        }

        .pf-cycle-head h2 {
          margin: 12px 0 0;
          font-size: clamp(28px, 3.4vw, 42px);
          line-height: 1.08;
          font-weight: 850;
        }

        .pf-cycle-head p {
          margin: 10px 0 0;
          color: var(--pf-muted);
          line-height: 1.7;
        }

        .pf-cycle-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 22px;
        }

        .pf-cycle-step {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 78px;
          border-radius: 1.4rem;
          background: #ffffff;
          border: 1px solid var(--pf-border);
          color: var(--pf-black);
          font-weight: 850;
        }

        .pf-cycle-step div {
          font-size: 22px;
        }

        .pf-cycle-step > span {
          position: absolute;
          right: -18px;
          color: var(--pf-brown);
          z-index: 2;
          font-weight: 900;
        }

        .pf-final {
          display: grid;
          grid-template-columns: 62px 1fr auto;
          gap: 20px;
          align-items: center;
          padding: 28px;
          background:
            radial-gradient(circle at top right, rgba(252, 211, 77, 0.28), transparent 32%),
            linear-gradient(135deg, #121212, #463027);
          color: white;
        }

        .pf-final-badge {
          width: 56px;
          height: 56px;
          font-size: 24px;
        }

        .pf-final span {
          background: rgba(252, 211, 77, 0.16);
          color: var(--pf-yellow);
        }

        .pf-final h2 {
          margin: 10px 0 0;
          color: white;
          font-size: clamp(26px, 3vw, 38px);
          line-height: 1.08;
          font-weight: 850;
        }

        .pf-final p {
          max-width: 760px;
          margin: 10px 0 0;
          color: rgba(255, 255, 255, 0.74);
          line-height: 1.75;
        }

        .pf-final-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          border-radius: 999px;
          padding: 13px 18px;
          background: var(--pf-yellow);
          color: var(--pf-black);
          text-decoration: none;
          font-size: 14px;
          font-weight: 850;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .pf-final-link:hover {
          transform: translateY(-3px);
          background: white;
        }

        .pf-fade {
          animation: pfFadeUp 0.75s ease both;
        }

        @keyframes pfFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pfCircle {
          from {
            stroke-dashoffset: 302;
          }
        }

        @keyframes pfLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pfBar {
          from {
            width: 0;
          }
          to {
            width: 40%;
          }
        }

        @keyframes pfGauge {
          from {
            stroke-dashoffset: 220;
          }
        }

        @keyframes pfFadeIn {
          to {
            opacity: 1;
          }
        }

        @keyframes pfBars {
          from {
            transform: scaleY(0.25);
            opacity: 0;
          }
          to {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @media (max-width: 1080px) {
          .pf-hero-grid {
            grid-template-columns: 1fr;
            align-items: start;
          }

          .pf-snapshot {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pf-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pf-kpi-card-wide {
            grid-column: span 2;
          }

          .pf-analytics-grid {
            grid-template-columns: 1fr;
          }

          .pf-final {
            grid-template-columns: 56px 1fr;
          }

          .pf-final-link {
            grid-column: 2;
            width: fit-content;
          }
        }

        @media (max-width: 820px) {
          .pf-summary-grid,
          .pf-cycle-steps {
            grid-template-columns: 1fr;
          }

          .pf-cycle-step > span {
            right: auto;
            bottom: -22px;
            transform: rotate(90deg);
          }
        }

        @media (max-width: 680px) {
          .pf-page {
            padding: 44px 0 58px;
          }

          .pf-shell {
            width: min(100% - 28px, 1120px);
          }

          .pf-hero h1 {
            font-size: 42px;
          }

          .pf-description-card,
          .pf-snapshot,
          .pf-kpi-grid,
          .pf-final {
            grid-template-columns: 1fr;
          }

          .pf-kpi-card,
          .pf-kpi-card-wide {
            grid-column: auto;
          }

          .pf-kpi-card {
            min-height: auto;
            padding: 22px;
            border-radius: 1.6rem;
          }

          .pf-sustain-list {
            grid-template-columns: 1fr;
          }

          .pf-summary-card,
          .pf-analytics-card,
          .pf-cycle,
          .pf-final {
            border-radius: 1.6rem;
          }

          .pf-final {
            padding: 24px;
          }

          .pf-final-link {
            grid-column: auto;
            width: fit-content;
          }
        }
      `}</style>
    </div>
  );
}