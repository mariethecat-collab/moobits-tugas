import { useEffect } from "react";
import {
  Banknote,
  Handshake,
  Boxes,
  Calculator,
  UsersRound,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function BusinessModelSection() {
  const { lang } = useLang();

  const copy = {
    id: {
      eyebrow: "Business Model",
      title: "Business Model",
      description:
        "Moobits menciptakan value dengan menggabungkan kualitas homemade, bahan yang lebih sehat, pengalaman digital untuk customer, strategic partnerships, dan resource management yang efisien untuk menghadirkan comforting sweet treats sekaligus mencapai pertumbuhan bisnis yang berkelanjutan.",
      overview: "Business Model Overview",
      insightTitle: "Business Insight",
      insight:
        "Innovation, healthier ingredients, digital experiences, and customer-centric values enable Moobits to build long-term relationships while achieving sustainable business growth.",
      cards: [
        {
          icon: Banknote,
          title: "Revenue Streams",
          desc: "Generate sustainable income through diverse product offerings and customer-oriented services.",
          points: [
            "Product Sales (Cookies, Bolu mini & big, Brownies)",
            "Bundle Packages",
            "Event & Corporate Orders",
            "Seasonal Limited Edition Products",
            "Membership & Reward Program",
          ],
        },
        {
          icon: Handshake,
          title: "Key Partners",
          desc: "Collaborate with trusted partners to maintain product quality and operational excellence.",
          points: [
            "Local Ingredient Suppliers",
            "Packaging Suppliers",
            "Digital Payment Partners",
            "Delivery Partners",
            "Event & Community Partners",
            "QR Code Technology Provider",
          ],
        },
        {
          icon: Boxes,
          title: "Key Resources",
          desc: "Leverage strategic resources to ensure consistent quality and business growth.",
          points: [
            "Production Team",
            "Finance & Operations Team",
            "Marketing & Creative Team",
            "Premium Ingredients",
            "Production Equipment",
            "QR Code Digital System",
            "Brand Identity",
          ],
        },
        {
          icon: Calculator,
          title: "Cost Structure",
          desc: "Manage operational costs efficiently while maintaining product quality.",
          points: [
            "Raw Materials",
            "Packaging",
            "Employee Salaries",
            "Marketing & Promotion",
            "Technology Maintenance",
            "Distribution & Logistics",
          ],
        },
        {
          icon: UsersRound,
          title: "Customer Segments",
          desc: "Focus on customer groups that value delicious, healthier, and comforting sweet treats.",
          points: [
            "Generation Z",
            "College Students",
            "Young Professionals",
            "Families",
            "Healthy Lifestyle Consumers",
            "Event & Corporate Customers",
          ],
        },
      ],
    },

    en: {
      eyebrow: "Business Model",
      title: "Business Model",
      description:
        "Moobits creates value by combining homemade quality, healthier ingredients, digital customer experiences, strategic partnerships, and efficient resource management to deliver comforting sweet treats while achieving sustainable business growth.",
      overview: "Business Model Overview",
      insightTitle: "Business Insight",
      insight:
        "Innovation, healthier ingredients, digital experiences, and customer-centric values enable Moobits to build long-term relationships while achieving sustainable business growth.",
      cards: [
        {
          icon: Banknote,
          title: "Revenue Streams",
          desc: "Generate sustainable income through diverse product offerings and customer-oriented services.",
          points: [
            "Product Sales (Cookies, Bolu mini & big, Brownies)",
            "Bundle Packages",
            "Event & Corporate Orders",
            "Seasonal Limited Edition Products",
            "Membership & Reward Program",
          ],
        },
        {
          icon: Handshake,
          title: "Key Partners",
          desc: "Collaborate with trusted partners to maintain product quality and operational excellence.",
          points: [
            "Local Ingredient Suppliers",
            "Packaging Suppliers",
            "Digital Payment Partners",
            "Delivery Partners",
            "Event & Community Partners",
            "QR Code Technology Provider",
          ],
        },
        {
          icon: Boxes,
          title: "Key Resources",
          desc: "Leverage strategic resources to ensure consistent quality and business growth.",
          points: [
            "Production Team",
            "Finance & Operations Team",
            "Marketing & Creative Team",
            "Premium Ingredients",
            "Production Equipment",
            "QR Code Digital System",
            "Brand Identity",
          ],
        },
        {
          icon: Calculator,
          title: "Cost Structure",
          desc: "Manage operational costs efficiently while maintaining product quality.",
          points: [
            "Raw Materials",
            "Packaging",
            "Employee Salaries",
            "Marketing & Promotion",
            "Technology Maintenance",
            "Distribution & Logistics",
          ],
        },
        {
          icon: UsersRound,
          title: "Customer Segments",
          desc: "Focus on customer groups that value delicious, healthier, and comforting sweet treats.",
          points: [
            "Generation Z",
            "College Students",
            "Young Professionals",
            "Families",
            "Healthy Lifestyle Consumers",
            "Event & Corporate Customers",
          ],
        },
      ],
    },
  };

  const text = copy[lang] || copy.en;

  useEffect(() => {
    const items = document.querySelectorAll(".bm-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  const iconColors = [
    {
      bg: "rgba(252, 211, 77, 0.24)",
      color: "#9B6A00",
    },
    {
      bg: "rgba(141, 91, 76, 0.13)",
      color: "#8D5B4C",
    },
    {
      bg: "rgba(134, 167, 137, 0.18)",
      color: "#5F8D68",
    },
    {
      bg: "rgba(155, 44, 44, 0.11)",
      color: "#9B2C2C",
    },
    {
      bg: "rgba(252, 211, 77, 0.2)",
      color: "#121212",
    },
  ];

  return (
    <section className="bm-section">
      <div className="bm-bg">
        <div className="bm-blob bm-blob-one" />
        <div className="bm-blob bm-blob-two" />
      </div>

      <div className="bm-container">
        <div className="bm-header bm-reveal">
          <div className="bm-eyebrow">
            <span />
            {text.eyebrow}
          </div>

          <h2>{text.title}</h2>
          <p>{text.description}</p>
        </div>

        <div className="bm-overview bm-reveal">
          <Sparkles size={16} />
          {text.overview}
        </div>

        <div className="bm-grid">
          {text.cards.map((card, index) => {
            const Icon = card.icon;
            const tone = iconColors[index % iconColors.length];

            return (
              <article
                key={card.title}
                className={`bm-card bm-reveal ${index === 4 ? "bm-card-wide" : ""}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div
                  className="bm-icon"
                  style={{
                    background: tone.bg,
                    color: tone.color,
                  }}
                >
                  <Icon size={25} strokeWidth={2.25} />
                </div>

                <h3>{card.title}</h3>
                <p className="bm-card-desc">{card.desc}</p>

                <ul>
                  {card.points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="bm-insight bm-reveal">
          <div className="bm-insight-glow" />

          <div className="bm-insight-icon">
            <Sparkles size={22} />
          </div>

          <div>
            <span>{text.insightTitle}</span>
            <p>{text.insight}</p>
          </div>
        </div>
      </div>

      <style>{`
        .bm-section {
          position: relative;
          overflow: hidden;
          background: #FDFBF7;
          padding: 84px 0;
          color: #121212;
        }

        .bm-bg {
          pointer-events: none;
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .bm-blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(48px);
          opacity: 0.75;
        }

        .bm-blob-one {
          top: -160px;
          right: -120px;
          width: 380px;
          height: 380px;
          background: rgba(252, 211, 77, 0.22);
        }

        .bm-blob-two {
          bottom: -170px;
          left: -140px;
          width: 360px;
          height: 360px;
          background: rgba(141, 91, 76, 0.11);
        }

        .bm-container {
          position: relative;
          z-index: 1;
          width: min(100%, 1120px);
          margin: 0 auto;
          padding: 0 20px;
        }

        .bm-header {
          max-width: 820px;
        }

        .bm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #8D5B4C;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .bm-eyebrow span {
          width: 28px;
          height: 4px;
          border-radius: 999px;
          background: #8D5B4C;
        }

        .bm-header h2 {
          margin: 16px 0 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.04;
          letter-spacing: -0.04em;
          font-weight: 850;
          color: #121212;
        }

        .bm-header p {
          margin: 18px 0 0;
          color: #525252;
          font-size: 16px;
          line-height: 1.8;
        }

        .bm-overview {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 34px;
          border-radius: 999px;
          background: #ffffff;
          padding: 12px 17px;
          color: #8D5B4C;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 18px 44px -34px rgba(141, 91, 76, 0.45);
        }

        .bm-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-top: 28px;
        }

        .bm-card {
          position: relative;
          overflow: hidden;
          border-radius: 2rem;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(0, 0, 0, 0.06);
          padding: 28px;
          box-shadow: 0 22px 62px -48px rgba(141, 91, 76, 0.55);
          transition:
            transform 0.28s ease,
            box-shadow 0.28s ease,
            border-color 0.28s ease,
            background 0.28s ease;
        }

        .bm-card::before {
          content: "";
          position: absolute;
          right: -80px;
          top: -80px;
          width: 180px;
          height: 180px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.14);
          opacity: 0;
          transition: opacity 0.28s ease;
        }

        .bm-card:hover {
          transform: translateY(-8px);
          background: #ffffff;
          border-color: rgba(141, 91, 76, 0.14);
          box-shadow: 0 30px 74px -44px rgba(141, 91, 76, 0.6);
        }

        .bm-card:hover::before {
          opacity: 1;
        }

        .bm-card-wide {
          grid-column: 1 / -1;
        }

        .bm-icon {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          border-radius: 1.3rem;
          margin-bottom: 22px;
        }

        .bm-card h3 {
          position: relative;
          z-index: 1;
          margin: 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: 25px;
          line-height: 1.08;
          letter-spacing: -0.03em;
          font-weight: 800;
          color: #121212;
        }

        .bm-card-desc {
          position: relative;
          z-index: 1;
          margin: 12px 0 0;
          color: #525252;
          font-size: 14.5px;
          line-height: 1.7;
        }

        .bm-card ul {
          position: relative;
          z-index: 1;
          display: grid;
          gap: 10px;
          margin: 22px 0 0;
          padding: 0;
          list-style: none;
        }

        .bm-card li {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: #3f3f3f;
          font-size: 14px;
          line-height: 1.45;
        }

        .bm-card li svg {
          flex: 0 0 auto;
          margin-top: 2px;
          color: #8D5B4C;
        }

        .bm-insight {
          position: relative;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          overflow: hidden;
          margin-top: 24px;
          border-radius: 2.2rem;
          padding: 30px;
          background:
            linear-gradient(135deg, rgba(252, 211, 77, 0.38), rgba(255, 255, 255, 0.72) 42%, rgba(141, 91, 76, 0.13)),
            rgba(255, 255, 255, 0.62);
          border: 1px solid rgba(255, 255, 255, 0.75);
          box-shadow:
            0 26px 70px -46px rgba(141, 91, 76, 0.7),
            inset 0 1px 0 rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(18px);
        }

        .bm-insight-glow {
          position: absolute;
          right: -80px;
          top: -80px;
          width: 220px;
          height: 220px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.38);
          filter: blur(30px);
        }

        .bm-insight-icon {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
          width: 56px;
          height: 56px;
          border-radius: 1.3rem;
          background: #121212;
          color: #FCD34D;
        }

        .bm-insight span {
          position: relative;
          z-index: 1;
          display: block;
          color: #8D5B4C;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .bm-insight p {
          position: relative;
          z-index: 1;
          max-width: 860px;
          margin: 8px 0 0;
          color: #121212;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          font-size: clamp(20px, 2.4vw, 30px);
          line-height: 1.25;
          letter-spacing: -0.03em;
          font-weight: 750;
        }

        .bm-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.72s ease,
            transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .bm-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 900px) {
          .bm-section {
            padding: 68px 0;
          }

          .bm-grid {
            grid-template-columns: 1fr;
          }

          .bm-card-wide {
            grid-column: auto;
          }
        }

        @media (max-width: 640px) {
          .bm-section {
            padding: 56px 0;
          }

          .bm-container {
            padding: 0 16px;
          }

          .bm-card {
            padding: 22px;
            border-radius: 1.6rem;
          }

          .bm-card h3 {
            font-size: 22px;
          }

          .bm-insight {
            flex-direction: column;
            padding: 24px;
            border-radius: 1.7rem;
          }

          .bm-overview {
            white-space: normal;
            border-radius: 1rem;
            line-height: 1.5;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bm-reveal,
          .bm-card,
          .bm-card::before {
            transition: none;
          }

          .bm-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}