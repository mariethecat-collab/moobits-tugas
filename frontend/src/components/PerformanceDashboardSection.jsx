import { useEffect } from "react";
import {
  Heart,
  UsersRound,
  Sparkles,
  TrendingUp,
  RotateCcw,
  Gauge,
  Leaf,
  Handshake,
  Recycle,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function PerformanceDashboardSection() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const copy = {
    id: {
      eyebrow: "Performance Dashboard",
      title: "Performance Dashboard",
      description:
        "Moobits memantau performa inovasi melalui Key Performance Indicators (KPIs) yang terukur untuk mendukung continuous improvement, kepuasan pelanggan, operational excellence, pertumbuhan bisnis, dan pengembangan berkelanjutan.",
      overview: "Dashboard Overview",
      kpiTitle: "KPI Dashboard",
      summaryTitle: "Innovation Performance Summary",
      summary:
        "Moobits secara konsisten mengevaluasi performa inovasi melalui pemantauan KPI untuk menemukan peluang perbaikan, meningkatkan kepuasan pelanggan, mengoptimalkan efisiensi operasional, dan mendukung pertumbuhan bisnis yang berkelanjutan.",
      summaryCards: [
        {
          icon: Heart,
          title: "Customer Satisfaction",
          text: "Menghadirkan pengalaman manis yang memorable.",
          value: "90%",
        },
        {
          icon: UsersRound,
          title: "Customer Growth",
          text: "Memperluas komunitas melalui inovasi.",
          value: "20%",
        },
        {
          icon: Sparkles,
          title: "Innovation Success",
          text: "Menciptakan produk dan pengalaman digital yang lebih baik.",
          value: "85%",
        },
      ],
      kpis: [
        {
          type: "circle",
          icon: Heart,
          title: "Customer Satisfaction",
          target: "Target ≥ 90%",
          value: 90,
          desc: "Mengukur kepuasan customer berdasarkan kualitas produk, rasa, packaging, kualitas layanan, dan pengalaman keseluruhan.",
        },
        {
          type: "line",
          icon: TrendingUp,
          title: "Customer Growth",
          target: "Target ≥ 20% Annual Growth",
          desc: "Mengukur customer acquisition tahunan, pertumbuhan customer, dan perluasan pasar.",
        },
        {
          type: "bar",
          icon: RotateCcw,
          title: "Repeat Purchase Rate",
          target: "Target ≥ 40%",
          value: 40,
          desc: "Mengukur loyalitas customer melalui repeat purchase dan retensi pelanggan jangka panjang.",
        },
        {
          type: "gauge",
          icon: Gauge,
          title: "Operational Efficiency",
          target: "Maintain efficient operational performance",
          value: 78,
          desc: "Mengukur efisiensi produksi, order fulfillment, pemanfaatan resource, dan konsistensi operasional.",
        },
        {
          type: "circle",
          icon: Sparkles,
          title: "Innovation Success Rate",
          target: "Target ≥ 85%",
          value: 85,
          desc: "Mengukur keberhasilan implementasi inovasi produk yang lebih sehat, fitur digital QR Code, dan continuous service improvement.",
        },
      ],
      impact: {
        title: "Social & Environmental Impact",
        target: "Sustainability Focus",
        items: [
          {
            icon: Leaf,
            title: "Eco-friendly Packaging",
          },
          {
            icon: Handshake,
            title: "Support for Local Suppliers",
          },
          {
            icon: Recycle,
            title: "Waste Reduction Initiative",
          },
        ],
        desc: "Moobits berkomitmen terhadap praktik bisnis berkelanjutan melalui penggunaan packaging yang lebih ramah lingkungan, dukungan terhadap supplier lokal, dan pengurangan limbah produksi secara berkelanjutan sambil menciptakan value positif untuk komunitas.",
      },
    },

    en: {
      eyebrow: "Performance Dashboard",
      title: "Performance Dashboard",
      description:
        "Moobits monitors innovation performance through measurable Key Performance Indicators (KPIs) to support continuous improvement, customer satisfaction, operational excellence, business growth, and sustainable development.",
      overview: "Dashboard Overview",
      kpiTitle: "KPI Dashboard",
      summaryTitle: "Innovation Performance Summary",
      summary:
        "Moobits continuously evaluates innovation performance through KPI monitoring to identify improvement opportunities, enhance customer satisfaction, optimize operational efficiency, and support sustainable business growth.",
      summaryCards: [
        {
          icon: Heart,
          title: "Customer Satisfaction",
          text: "Delivering memorable sweet experiences.",
          value: "90%",
        },
        {
          icon: UsersRound,
          title: "Customer Growth",
          text: "Expanding our community through innovation.",
          value: "20%",
        },
        {
          icon: Sparkles,
          title: "Innovation Success",
          text: "Creating better products and digital experiences.",
          value: "85%",
        },
      ],
      kpis: [
        {
          type: "circle",
          icon: Heart,
          title: "Customer Satisfaction",
          target: "Target ≥ 90%",
          value: 90,
          desc: "Measure customer satisfaction based on product quality, taste, packaging, service quality, and overall customer experience.",
        },
        {
          type: "line",
          icon: TrendingUp,
          title: "Customer Growth",
          target: "Target ≥ 20% Annual Growth",
          desc: "Measure annual customer acquisition, customer growth, and market expansion.",
        },
        {
          type: "bar",
          icon: RotateCcw,
          title: "Repeat Purchase Rate",
          target: "Target ≥ 40%",
          value: 40,
          desc: "Measure customer loyalty through repeat purchases and long-term customer retention.",
        },
        {
          type: "gauge",
          icon: Gauge,
          title: "Operational Efficiency",
          target: "Maintain efficient operational performance",
          value: 78,
          desc: "Measure production efficiency, order fulfillment, resource utilization, and operational consistency.",
        },
        {
          type: "circle",
          icon: Sparkles,
          title: "Innovation Success Rate",
          target: "Target ≥ 85%",
          value: 85,
          desc: "Measure the successful implementation of healthier product innovation, QR Code digital features, and continuous service improvement.",
        },
      ],
      impact: {
        title: "Social & Environmental Impact",
        target: "Sustainability Focus",
        items: [
          {
            icon: Leaf,
            title: "Eco-friendly Packaging",
          },
          {
            icon: Handshake,
            title: "Support for Local Suppliers",
          },
          {
            icon: Recycle,
            title: "Waste Reduction Initiative",
          },
        ],
        desc: "Moobits is committed to sustainable business practices by using environmentally friendly packaging, supporting local suppliers, and continuously reducing production waste while creating positive value for the community.",
      },
    },
  };

  const text = copy[currentLang];

  useEffect(() => {
    const items = document.querySelectorAll(".pd-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, [currentLang]);

  const renderChart = (item) => {
    if (item.type === "circle") {
      return (
        <div className="pd-circle-chart" style={{ "--value": item.value }}>
          <svg viewBox="0 0 120 120">
            <circle className="pd-circle-bg" cx="60" cy="60" r="48" />
            <circle className="pd-circle-fill" cx="60" cy="60" r="48" />
          </svg>
          <div className="pd-circle-value">{item.value}%</div>
        </div>
      );
    }

    if (item.type === "line") {
      return (
        <div className="pd-line-chart">
          <svg viewBox="0 0 220 92" preserveAspectRatio="none">
            <path
              className="pd-line-area"
              d="M0,72 C32,66 42,42 72,48 C108,55 116,20 150,28 C180,34 190,14 220,18 L220,92 L0,92 Z"
            />
            <path
              className="pd-line-path"
              d="M0,72 C32,66 42,42 72,48 C108,55 116,20 150,28 C180,34 190,14 220,18"
            />
          </svg>
          <div className="pd-line-dots">
            <span />
            <span />
            <span />
          </div>
        </div>
      );
    }

    if (item.type === "bar") {
      return (
        <div className="pd-bar-chart">
          <div className="pd-bar-track">
            <div className="pd-bar-fill" style={{ width: `${item.value}%` }} />
          </div>
          <span>{item.value}%</span>
        </div>
      );
    }

    if (item.type === "gauge") {
      return (
        <div className="pd-gauge">
          <div className="pd-gauge-arc">
            <div className="pd-gauge-fill" />
            <div className="pd-gauge-cover" />
            <div className="pd-gauge-needle" />
          </div>
          <span>{item.value}%</span>
        </div>
      );
    }

    return null;
  };

  return (
    <section className="pd-section" data-testid="performance-dashboard-section">
      <div className="pd-bg" aria-hidden="true">
        <div className="pd-blob pd-blob-one" />
        <div className="pd-blob pd-blob-two" />
      </div>

      <div className="pd-container">
        <div className="pd-header pd-reveal">
          <div className="pd-eyebrow">
            <span />
            {text.eyebrow}
          </div>

          <h2>{text.title}</h2>
          <p>{text.description}</p>
        </div>

        <div className="pd-overview pd-reveal">
          <BarChart3 size={15} />
          {text.overview}
        </div>

        <div className="pd-summary-grid">
          {text.summaryCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                className="pd-summary-card pd-reveal"
                key={card.title}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="pd-summary-icon">
                  <Icon size={24} />
                </div>

                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>

                <strong>{card.value}</strong>
              </article>
            );
          })}
        </div>

        <div className="pd-section-head pd-reveal">
          <div>
            <span>KPIs</span>
            <h3>{text.kpiTitle}</h3>
          </div>
        </div>

        <div className="pd-kpi-grid">
          {text.kpis.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="pd-kpi-card pd-reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="pd-kpi-top">
                  <div className="pd-kpi-icon">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <span>{item.target}</span>
                  </div>
                </div>

                <div className="pd-chart-wrap">{renderChart(item)}</div>

                <p>{item.desc}</p>
              </article>
            );
          })}

          <article className="pd-impact-card pd-reveal">
            <div className="pd-kpi-top">
              <div className="pd-kpi-icon">
                <Leaf size={21} />
              </div>

              <div>
                <h4>{text.impact.title}</h4>
                <span>{text.impact.target}</span>
              </div>
            </div>

            <div className="pd-impact-grid">
              {text.impact.items.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="pd-impact-mini" key={item.title}>
                    <Icon size={18} />
                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>

            <p>{text.impact.desc}</p>
          </article>
        </div>

        <div className="pd-final pd-reveal">
          <div className="pd-final-icon">
            <Sparkles size={18} />
          </div>

          <div>
            <span>{text.summaryTitle}</span>
            <p>{text.summary}</p>
          </div>
        </div>
      </div>

      <style>{`
        .pd-section {
          position: relative;
          overflow: hidden;
          background: #FDFBF7;
          padding: 84px 0;
          color: #121212;
        }

        .pd-section * {
          box-sizing: border-box;
        }

        .pd-bg {
          pointer-events: none;
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .pd-blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(54px);
          opacity: 0.5;
        }

        .pd-blob-one {
          top: -150px;
          right: -120px;
          width: 360px;
          height: 360px;
          background: rgba(252, 211, 77, 0.22);
        }

        .pd-blob-two {
          bottom: -170px;
          left: -130px;
          width: 340px;
          height: 340px;
          background: rgba(141, 91, 76, 0.1);
        }

        .pd-container {
          position: relative;
          z-index: 1;
          width: min(100%, 1120px);
          margin: 0 auto;
          padding: 0 20px;
        }

        .pd-header {
          max-width: 850px;
        }

        .pd-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #8D5B4C;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .pd-eyebrow span {
          width: 28px;
          height: 4px;
          border-radius: 999px;
          background: #8D5B4C;
        }

        .pd-header h2 {
          margin: 16px 0 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.04;
          letter-spacing: -0.04em;
          font-weight: 850;
          color: #121212;
        }

        .pd-header p {
          margin: 18px 0 0;
          color: #525252;
          font-size: 16px;
          line-height: 1.8;
        }

        .pd-overview {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 34px;
          border-radius: 999px;
          background: #ffffff;
          padding: 11px 16px;
          color: #8D5B4C;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 16px 38px -34px rgba(141, 91, 76, 0.38);
        }

        .pd-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-top: 28px;
        }

        .pd-summary-card,
        .pd-kpi-card,
        .pd-impact-card {
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(0, 0, 0, 0.055);
          box-shadow: 0 18px 52px -46px rgba(141, 91, 76, 0.48);
          transition:
            transform 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease;
        }

        .pd-summary-card:hover,
        .pd-kpi-card:hover,
        .pd-impact-card:hover {
          transform: translateY(-6px);
          border-color: rgba(141, 91, 76, 0.12);
          box-shadow: 0 24px 64px -46px rgba(141, 91, 76, 0.58);
        }

        .pd-summary-card {
          position: relative;
          overflow: hidden;
          border-radius: 1.8rem;
          padding: 24px;
          min-height: 210px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .pd-summary-icon,
        .pd-kpi-icon,
        .pd-final-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 1.1rem;
          background: rgba(252, 211, 77, 0.22);
          color: #8D5B4C;
          border: 1px solid rgba(141, 91, 76, 0.08);
        }

        .pd-summary-icon {
          width: 58px;
          height: 58px;
        }

        .pd-summary-card h3 {
          margin: 18px 0 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 23px;
          line-height: 1.1;
          letter-spacing: -0.03em;
          font-weight: 800;
        }

        .pd-summary-card p {
          margin: 9px 0 0;
          color: #525252;
          font-size: 14.5px;
          line-height: 1.65;
        }

        .pd-summary-card strong {
          align-self: flex-start;
          margin-top: 18px;
          border-radius: 999px;
          background: #FDFBF7;
          padding: 8px 12px;
          color: #8D5B4C;
          font-size: 13px;
          font-weight: 850;
          border: 1px solid rgba(0, 0, 0, 0.055);
        }

        .pd-section-head {
          margin-top: 52px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .pd-section-head span {
          color: #8D5B4C;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .pd-section-head h3 {
          margin: 8px 0 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(28px, 3.4vw, 42px);
          line-height: 1.08;
          letter-spacing: -0.035em;
          font-weight: 850;
        }

        .pd-kpi-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-top: 24px;
        }

        .pd-kpi-card,
        .pd-impact-card {
          border-radius: 1.8rem;
          padding: 24px;
        }

        .pd-kpi-top {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .pd-kpi-icon {
          width: 48px;
          height: 48px;
          flex: 0 0 auto;
        }

        .pd-kpi-top h4 {
          margin: 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 21px;
          line-height: 1.14;
          letter-spacing: -0.03em;
          font-weight: 800;
        }

        .pd-kpi-top span {
          display: inline-flex;
          margin-top: 8px;
          border-radius: 999px;
          background: #FDFBF7;
          padding: 6px 10px;
          color: #8D5B4C;
          font-size: 11.5px;
          font-weight: 800;
          border: 1px solid rgba(0, 0, 0, 0.055);
        }

        .pd-chart-wrap {
          margin-top: 22px;
          min-height: 132px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 1.35rem;
          background: #FDFBF7;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .pd-kpi-card > p,
        .pd-impact-card > p {
          margin: 18px 0 0;
          color: #525252;
          font-size: 14.5px;
          line-height: 1.65;
        }

        .pd-circle-chart {
          position: relative;
          width: 122px;
          height: 122px;
        }

        .pd-circle-chart svg {
          width: 122px;
          height: 122px;
          transform: rotate(-90deg);
        }

        .pd-circle-bg,
        .pd-circle-fill {
          fill: none;
          stroke-width: 10;
        }

        .pd-circle-bg {
          stroke: rgba(141, 91, 76, 0.12);
        }

        .pd-circle-fill {
          stroke: #FCD34D;
          stroke-linecap: round;
          stroke-dasharray: 302;
          stroke-dashoffset: calc(302 - (302 * var(--value)) / 100);
          animation: pdCircle 1.2s ease both;
        }

        .pd-circle-value {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 27px;
          font-weight: 850;
          color: #121212;
        }

        .pd-line-chart {
          position: relative;
          width: min(100%, 250px);
          height: 108px;
        }

        .pd-line-chart svg {
          width: 100%;
          height: 100%;
        }

        .pd-line-area {
          fill: rgba(252, 211, 77, 0.22);
        }

        .pd-line-path {
          fill: none;
          stroke: #8D5B4C;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 360;
          stroke-dashoffset: 360;
          animation: pdLine 1.25s ease forwards;
        }

        .pd-line-dots {
          position: absolute;
          inset: 0;
        }

        .pd-line-dots span {
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 999px;
          background: #FCD34D;
          border: 2px solid #fff;
          box-shadow: 0 6px 18px -10px rgba(0, 0, 0, 0.4);
        }

        .pd-line-dots span:nth-child(1) {
          left: 32%;
          top: 45%;
        }

        .pd-line-dots span:nth-child(2) {
          left: 67%;
          top: 23%;
        }

        .pd-line-dots span:nth-child(3) {
          right: 0;
          top: 12%;
        }

        .pd-bar-chart {
          width: min(100%, 260px);
        }

        .pd-bar-track {
          height: 16px;
          border-radius: 999px;
          background: rgba(141, 91, 76, 0.1);
          overflow: hidden;
        }

        .pd-bar-fill {
          height: 100%;
          border-radius: 999px;
          background: #FCD34D;
          animation: pdBar 1.1s ease both;
        }

        .pd-bar-chart span {
          display: block;
          margin-top: 12px;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 26px;
          font-weight: 850;
          color: #121212;
          text-align: center;
        }

        .pd-gauge {
          width: 170px;
          text-align: center;
        }

        .pd-gauge-arc {
          position: relative;
          height: 86px;
          overflow: hidden;
          border-radius: 100px 100px 0 0;
          background: rgba(141, 91, 76, 0.1);
        }

        .pd-gauge-fill {
          position: absolute;
          inset: 0;
          background: conic-gradient(from 270deg, #FCD34D 0deg 140deg, transparent 140deg 180deg);
        }

        .pd-gauge-cover {
          position: absolute;
          left: 22px;
          right: 22px;
          bottom: -64px;
          height: 128px;
          border-radius: 999px;
          background: #FDFBF7;
        }

        .pd-gauge-needle {
          position: absolute;
          left: 50%;
          bottom: 0;
          width: 4px;
          height: 72px;
          border-radius: 999px;
          background: #8D5B4C;
          transform-origin: bottom center;
          transform: translateX(-50%) rotate(35deg);
        }

        .pd-gauge span {
          display: block;
          margin-top: 12px;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 26px;
          font-weight: 850;
          color: #121212;
        }

        .pd-impact-card {
          grid-column: 1 / -1;
        }

        .pd-impact-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-top: 22px;
        }

        .pd-impact-mini {
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 1.25rem;
          background: #FDFBF7;
          border: 1px solid rgba(0, 0, 0, 0.055);
          padding: 15px;
          color: #121212;
          font-weight: 750;
          font-size: 14px;
        }

        .pd-impact-mini svg {
          color: #8D5B4C;
          flex: 0 0 auto;
        }

        .pd-final {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          margin-top: 24px;
          border-radius: 1.9rem;
          padding: 30px;
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 20px 56px -48px rgba(141, 91, 76, 0.42);
        }

        .pd-final-icon {
          width: 46px;
          height: 46px;
          flex: 0 0 auto;
        }

        .pd-final span {
          display: block;
          color: #8D5B4C;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          line-height: 1.2;
        }

        .pd-final p {
          margin: 10px 0 0;
          max-width: 870px;
          color: #121212;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(20px, 2.2vw, 30px);
          line-height: 1.32;
          letter-spacing: -0.028em;
          font-weight: 750;
        }

        .pd-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 0.68s ease,
            transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .pd-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes pdCircle {
          from {
            stroke-dashoffset: 302;
          }
        }

        @keyframes pdLine {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pdBar {
          from {
            width: 0;
          }
        }

        @media (max-width: 980px) {
          .pd-summary-grid,
          .pd-kpi-grid {
            grid-template-columns: 1fr;
          }

          .pd-impact-grid {
            grid-template-columns: 1fr;
          }

          .pd-impact-card {
            grid-column: auto;
          }
        }

        @media (max-width: 640px) {
          .pd-section {
            padding: 56px 0;
          }

          .pd-container {
            padding: 0 16px;
          }

          .pd-overview {
            white-space: normal;
            border-radius: 1rem;
            line-height: 1.5;
          }

          .pd-summary-card,
          .pd-kpi-card,
          .pd-impact-card,
          .pd-final {
            border-radius: 1.55rem;
            padding: 22px;
          }

          .pd-final {
            flex-direction: column;
          }

          .pd-summary-card {
            min-height: auto;
          }

          .pd-chart-wrap {
            min-height: 118px;
          }

          .pd-final p {
            font-size: 21px;
            line-height: 1.35;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pd-reveal,
          .pd-summary-card,
          .pd-kpi-card,
          .pd-impact-card {
            transition: none;
          }

          .pd-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}