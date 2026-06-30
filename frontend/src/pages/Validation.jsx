import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Cookie,
  Leaf,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function Validation() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    let start;
    const duration = 1300;

    const animate = (time) => {
      if (!start) start = time;
      const value = Math.min((time - start) / duration, 1);
      setProgress(value);

      if (value < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    setProgress(0);
    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [currentLang]);

  const copy = {
    id: {
      back: "Kembali ke About",
      eyebrow: "Validation",
      intro:
        "Sebelum menghadirkan Moobits, kami mengeksplorasi preferensi pelanggan dan respons pasar untuk memahami apakah ide kami menjawab kebutuhan nyata.",
      title: "Validasi Konsep",
      subtitle:
        "Insight awal dan respons pelanggan yang mendukung konsep Moobits.",

      surveyTitle: "Hasil Survei Awal Pelanggan",
      surveyCards: [
        {
          value: 85,
          label: "Tertarik dengan alternatif camilan yang lebih sehat",
          icon: Leaf,
        },
        {
          value: 78,
          label: "Menginginkan produk dengan gula lebih rendah",
          icon: Cookie,
        },
        {
          value: 72,
          label: "Tertarik dengan informasi nutrisi yang jelas",
          icon: ShieldCheck,
        },
        {
          value: 81,
          label: "Tertarik dengan pengalaman digital melalui QR code pada kemasan",
          icon: QrCode,
        },
      ],

      voicesTitle: "Testimoni Calon Pengguna",
      testimonials: [
        {
          quote:
            "Saya biasanya menghindari camilan karena terasa kurang sehat, tapi Moobits terdengar lebih nyaman dikonsumsi.",
          name: "Salsabila",
          photo: "/assets/testimonials/SALSABILA.png",
          meta: "20 tahun, Mahasiswi UI",
        },
        {
          quote:
            "Anak saya suka sekali cookies, jadi saya lebih percaya kalau snack punya informasi bahan yang jelas seperti Moobits.",
          name: "Budi Santoso",
          photo: "/assets/testimonials/BUDI.png",
          meta: "38 tahun, Ayah dari 2 anak, Bekasi",
        },
        {
          quote:
            "Konsepnya beda dari yang lain. Kalau ada varian matcha, taro, sama red velvet, aku bakal borong!",
          name: "Rizky Pratama",
          photo: "/assets/testimonials/RIZKY.png",
          meta: "22 tahun, Mahasiswa, Bandung",
        },
      ],

      summaryTitle: "Insight Utama Validasi",
      summary:
        "Konsumen tidak hanya mencari camilan yang enak — mereka juga semakin memperhatikan bahan yang lebih sehat, transparansi, dan pengalaman yang interaktif.",
      summaryPillars: [
        "Bahan lebih sehat",
        "Teknologi QR",
        "Kepercayaan customer",
        "Inovasi",
      ],

      finalCta:
        "Moobits dibangun dari kebutuhan pelanggan nyata dan tren yang terus berkembang.",
      button: "Lihat Insight Lainnya",
    },

    en: {
      back: "Back to About",
      eyebrow: "Validation",
      intro:
        "Before launching Moobits, we explored customer preferences and market reactions to understand whether our idea solves real needs.",
      title: "Concept Validation",
      subtitle:
        "Early insights and customer reactions that support the Moobits idea.",

      surveyTitle: "Early Customer Survey Results",
      surveyCards: [
        {
          value: 85,
          label: "Interested in healthier snack alternatives",
          icon: Leaf,
        },
        {
          value: 78,
          label: "Want lower sugar products",
          icon: Cookie,
        },
        {
          value: 72,
          label: "Interested in transparent nutritional information",
          icon: ShieldCheck,
        },
        {
          value: 81,
          label: "Interested in digital experiences through QR code packaging",
          icon: QrCode,
        },
      ],

      voicesTitle: "Early Voices",
      testimonials: [
        {
          quote:
            "I usually avoid snacks because they feel unhealthy, but Moobits sounds guilt-free.",
          name: "Salsabila",
          photo: "/assets/testimonials/SALSABILA.png",
          meta: "20 years old, UI Student",
        },
        {
          quote:
            "I like practical snacks that still support a healthier lifestyle.",
          name: "Budi Santoso",
          photo: "/assets/testimonials/BUDI.png",
          meta: "38 years old, Father of 2, Bekasi",
        },
        {
          quote:
            "The concept feels different. If there are matcha, taro, and red velvet variants, I would definitely buy a lot!",
          name: "Rizky Pratama",
          photo: "/assets/testimonials/RIZKY.png",
          meta: "22 years old, University Student, Bandung",
        },
      ],

      summaryTitle: "Key Validation Insight",
      summary:
        "Customers are not only seeking delicious snacks — they increasingly value healthier ingredients, transparency, and interactive experiences.",
      summaryPillars: [
        "Healthy ingredients",
        "QR technology",
        "Customer trust",
        "Innovation",
      ],

      finalCta:
        "Moobits is designed based on real customer needs and emerging trends.",
      button: "See More Insights",
    },
  };

  const text = copy[currentLang];

  const surveyCards = useMemo(() => {
    return text.surveyCards.map((item) => ({
      ...item,
      display: Math.round(item.value * progress),
      dashOffset: 283 - (283 * item.value * progress) / 100,
    }));
  }, [text.surveyCards, progress]);

  const pillarIcons = [Leaf, QrCode, ShieldCheck, Sparkles];

  return (
    <div data-testid="page-validation" className="val-page-root">
      <section className="val-page">
        <div className="val-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
            <path d="M0,34 C210,84 420,8 720,42 C1010,76 1200,18 1440,52 L1440,0 L0,0 Z" />
          </svg>
        </div>

        <div className="val-bg-circle val-bg-left" aria-hidden="true" />
        <div className="val-bg-circle val-bg-right" aria-hidden="true" />

        <div className="val-shell">
          {/* HERO */}
          <section className="val-hero val-reveal">
            <Link to="/about" className="val-back-link">
              <ArrowLeft size={16} />
              {text.back}
            </Link>

            <div className="val-hero-content">
              <div className="val-eyebrow">
                <span />
                {text.eyebrow}
              </div>

              <p className="val-intro">{text.intro}</p>

              <h1>{text.title}</h1>
              <p className="val-subtitle">{text.subtitle}</p>
            </div>
          </section>

          {/* SURVEY INSIGHT */}
          <section className="val-block val-reveal">
            <div className="val-section-head">
              <span>01</span>
              <h2>{text.surveyTitle}</h2>
            </div>

            <div className="val-survey-grid">
              {surveyCards.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="val-survey-card" key={item.label}>
                    <div className="val-circle-wrap">
                      <svg className="val-progress" viewBox="0 0 110 110">
                        <circle
                          className="val-progress-bg"
                          cx="55"
                          cy="55"
                          r="45"
                        />
                        <circle
                          className="val-progress-bar"
                          cx="55"
                          cy="55"
                          r="45"
                          style={{ strokeDashoffset: item.dashOffset }}
                        />
                      </svg>

                      <div className="val-progress-content">
                        <Icon size={18} />
                        <strong>{item.display}%</strong>
                      </div>
                    </div>

                    <p>{item.label}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="val-block val-reveal">
            <div className="val-section-head">
              <span>02</span>
              <h2>{text.voicesTitle}</h2>
            </div>

            <div className="val-testimonial-grid">
              {text.testimonials.map((item, index) => (
                <article className="val-testimonial-card" key={item.name}>
                  <div className="val-stars" aria-label="5 star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={15} fill="currentColor" />
                    ))}
                  </div>

                  <p>“{item.quote}”</p>

                  <div className="val-user">
                    <div className="val-user-photo">
                      <img src={item.photo} alt={item.name} />
                    </div>

                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.meta}</small>
                    </span>
                  </div>

                  <span className="val-bubble-dot">{index + 1}</span>
                </article>
              ))}
            </div>
          </section>

          {/* SUMMARY */}
          <section className="val-summary val-reveal">
            <div className="val-summary-copy">
              <div className="val-section-head val-section-head-dark">
                <span>03</span>
                <h2>{text.summaryTitle}</h2>
              </div>

              <p>{text.summary}</p>
            </div>

            <div className="val-summary-pill-grid">
              {text.summaryPillars.map((item, index) => {
                const Icon = pillarIcons[index];

                return (
                  <div className="val-summary-pill" key={item}>
                    <Icon size={18} />
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </section>

      {/* FINAL CTA PALING BAWAH */}
      <section className="val-bottom-cta">
        <div className="val-final-cta val-reveal">
          <h2>{text.finalCta}</h2>

          <Link to="/market-insight" className="val-cta-button">
            {text.button}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        .val-page-root {
          --val-black: #121212;
          --val-brown: #8D5B4C;
          --val-green: #86A789;
          --val-yellow: #FCD34D;
          --val-red: #9B2C2C;
          --val-cream: #FDFBF7;
          --val-muted: #525252;
          --val-border: rgba(0, 0, 0, 0.06);

          background: #FDFBF7;
          color: var(--val-black);
        }

        .val-page-root * {
          box-sizing: border-box;
        }

        .val-page {
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          padding: 0 0 72px;
          background: #ffffff;
          color: var(--val-black);
        }

        .val-wave {
          width: 100%;
          height: 54px;
          background: #FDFBF7;
        }

        .val-wave svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .val-wave path {
          fill: #ffffff;
        }

        .val-bg-circle {
          position: absolute;
          border-radius: 999px;
          filter: blur(46px);
          pointer-events: none;
        }

        .val-bg-left {
          top: 220px;
          left: -170px;
          width: 360px;
          height: 360px;
          background: rgba(252, 211, 77, 0.16);
        }

        .val-bg-right {
          top: 80px;
          right: -180px;
          width: 420px;
          height: 420px;
          background: rgba(141, 91, 76, 0.1);
        }

        .val-shell {
          position: relative;
          z-index: 1;
          width: min(100% - 40px, 1120px);
          margin: 0 auto;
        }

        .val-hero {
          padding: 8px 0 36px;
          max-width: 900px;
        }

        .val-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          color: var(--val-muted);
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .val-back-link:hover {
          color: var(--val-brown);
          transform: translateX(-3px);
        }

        .val-hero-content {
          margin-top: 42px;
        }

        .val-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--val-brown);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .val-eyebrow span {
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--val-brown);
        }

        .val-intro {
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--val-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .val-hero h1,
        .val-page h2,
        .val-page h3 {
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          letter-spacing: -0.025em;
          color: var(--val-black);
        }

        .val-hero h1 {
          margin: 22px 0 0;
          font-size: clamp(42px, 7vw, 72px);
          line-height: 0.98;
          font-weight: 800;
        }

        .val-subtitle {
          max-width: 720px;
          margin: 18px 0 0;
          color: var(--val-muted);
          font-size: 16.5px;
          line-height: 1.8;
        }

        .val-block,
        .val-summary {
          margin-top: 28px;
          border-radius: 2rem;
        }

        .val-block {
          padding: 30px;
          background: var(--val-cream);
          border: 1px solid var(--val-border);
        }

        .val-section-head {
          max-width: 760px;
          margin-bottom: 26px;
        }

        .val-section-head > span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 30px;
          min-width: 42px;
          border-radius: 999px;
          background: var(--val-yellow);
          color: var(--val-black);
          font-size: 12px;
          font-weight: 900;
        }

        .val-section-head h2 {
          margin: 14px 0 0;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.08;
          font-weight: 800;
        }

        .val-survey-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .val-survey-card {
          border-radius: 1.7rem;
          padding: 24px 20px;
          background: #ffffff;
          border: 1px solid var(--val-border);
          text-align: center;
          transition: transform 0.28s ease, background 0.28s ease, box-shadow 0.28s ease;
        }

        .val-survey-card:hover {
          transform: translateY(-6px);
          background: #fffaf0;
          box-shadow: 0 22px 54px -42px rgba(141, 91, 76, 0.55);
        }

        .val-circle-wrap {
          position: relative;
          width: 112px;
          height: 112px;
          margin: 0 auto 18px;
        }

        .val-progress {
          width: 112px;
          height: 112px;
          transform: rotate(-90deg);
        }

        .val-progress-bg {
          fill: none;
          stroke: rgba(141, 91, 76, 0.1);
          stroke-width: 9;
        }

        .val-progress-bar {
          fill: none;
          stroke: var(--val-yellow);
          stroke-width: 9;
          stroke-linecap: round;
          stroke-dasharray: 283;
          transition: stroke-dashoffset 0.2s linear;
        }

        .val-progress-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--val-brown);
        }

        .val-progress-content strong {
          margin-top: 3px;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 28px;
          line-height: 1;
          color: var(--val-black);
        }

        .val-survey-card p {
          margin: 0;
          color: var(--val-muted);
          font-size: 14.5px;
          line-height: 1.65;
          font-weight: 600;
        }

        .val-testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .val-testimonial-card {
          position: relative;
          overflow: hidden;
          border-radius: 1.8rem;
          padding: 24px;
          background: #ffffff;
          border: 1px solid var(--val-border);
          transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
          animation: valFloat 5.8s ease-in-out infinite;
        }

        .val-testimonial-card:nth-child(2) {
          animation-delay: -1.2s;
        }

        .val-testimonial-card:nth-child(3) {
          animation-delay: -2.1s;
        }

        .val-testimonial-card:hover {
          transform: translateY(-7px);
          background: #fffaf0;
          box-shadow: 0 22px 58px -44px rgba(141, 91, 76, 0.6);
        }

        .val-stars {
          display: flex;
          gap: 4px;
          color: var(--val-yellow);
          margin-bottom: 18px;
        }

        .val-testimonial-card > p {
          margin: 0;
          min-height: 130px;
          color: var(--val-muted);
          font-size: 15px;
          line-height: 1.75;
          font-weight: 600;
        }

        .val-user {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 20px;
        }

        .val-user-photo {
  width: 48px;
  height: 48px;
  border-radius: 1rem;
  overflow: hidden;
  background: #fffaf0;
  border: 1px solid var(--val-border);
  box-shadow: 0 12px 24px -18px rgba(141, 91, 76, 0.55);
  flex-shrink: 0;
}

.val-user-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

        .val-user span {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .val-user strong {
          color: var(--val-black);
          font-size: 14px;
        }

        .val-user small {
          color: var(--val-muted);
          font-size: 12.5px;
          line-height: 1.4;
        }

        .val-bubble-dot {
          position: absolute;
          right: 18px;
          top: 18px;
          color: rgba(141, 91, 76, 0.12);
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 54px;
          font-weight: 900;
          line-height: 1;
        }

        .val-summary {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(320px, 0.85fr);
          gap: 28px;
          align-items: center;
          padding: 34px;
          background: #121212;
        }

        .val-summary::before {
          content: "";
          position: absolute;
          right: -90px;
          top: -120px;
          width: 280px;
          height: 280px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.18);
          filter: blur(36px);
        }

        .val-summary-copy,
        .val-summary-pill-grid {
          position: relative;
          z-index: 1;
        }

        .val-section-head-dark h2 {
          color: white;
        }

        .val-summary-copy p {
          margin: 0;
          color: rgba(255, 255, 255, 0.72);
          font-size: 16px;
          line-height: 1.8;
        }

        .val-summary-pill-grid {
          display: grid;
          gap: 12px;
        }

        .val-summary-pill {
          display: flex;
          align-items: center;
          gap: 12px;
          border-radius: 999px;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          font-weight: 700;
        }

        .val-summary-pill svg {
          color: var(--val-yellow);
          flex-shrink: 0;
        }

        .val-reveal {
          animation: valFadeUp 0.8s ease both;
        }

        .val-bottom-cta {
          background: #FDFBF7;
          padding: 0 20px 72px;
        }

        .val-final-cta {
          width: min(100%, 1120px);
          margin: 0 auto;
          border-radius: 2rem;
          padding: 42px 24px;
          text-align: center;
          background: #121212;
          color: white;
        }

        .val-final-cta h2 {
          max-width: 760px;
          margin: 0 auto;
          color: white;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(26px, 3.2vw, 40px);
          line-height: 1.16;
          font-weight: 800;
          letter-spacing: -0.025em;
        }

        .val-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 26px;
          border-radius: 999px;
          padding: 13px 22px;
          background: #FCD34D;
          color: #121212;
          text-decoration: none;
          font-size: 14px;
          font-weight: 850;
          box-shadow: 0 14px 34px -22px rgba(252, 211, 77, 0.85);
          transition:
            transform 0.25s ease,
            background 0.25s ease,
            box-shadow 0.25s ease;
        }

        .val-cta-button:hover {
          transform: translateY(-3px) scale(1.03);
          background: #ffffff;
          box-shadow: 0 18px 42px -24px rgba(255, 255, 255, 0.75);
        }

        @keyframes valFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes valFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @media (max-width: 1024px) {
          .val-survey-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .val-testimonial-grid,
          .val-summary {
            grid-template-columns: 1fr;
          }

          .val-testimonial-card > p {
            min-height: auto;
          }
        }

        @media (max-width: 640px) {
          .val-page {
            padding-bottom: 52px;
          }

          .val-wave {
            height: 38px;
          }

          .val-shell {
            width: min(100% - 28px, 1120px);
          }

          .val-hero h1 {
            font-size: 42px;
          }

          .val-block,
          .val-summary,
          .val-final-cta {
            padding: 22px;
            border-radius: 1.6rem;
          }

          .val-survey-grid {
            grid-template-columns: 1fr;
          }

          .val-circle-wrap,
          .val-progress {
            width: 104px;
            height: 104px;
          }

          .val-final-cta {
            padding: 32px 20px;
          }

          .val-final-cta h2 {
            font-size: 24px;
            line-height: 1.2;
          }

          .val-cta-button {
            width: 100%;
            max-width: 260px;
          }
        }
      `}</style>
    </div>
  );
}