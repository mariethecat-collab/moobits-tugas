import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Cookie,
  HeartPulse,
  Leaf,
  LineChart,
  QrCode,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wheat,
  Zap,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function MarketInsight() {
  const { lang } = useLang();
  const currentLang = lang === "id" ? "id" : "en";

  const sectionRef = useRef(null);
  const [startAnimation, setStartAnimation] = useState(false);
  const [counterProgress, setCounterProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setStartAnimation(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!startAnimation) return;

    let frame;
    let start;
    const duration = 1300;

    const animate = (time) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      setCounterProgress(progress);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [startAnimation, currentLang]);

  const copy = {
    id: {
      eyebrow: "Market Insight",
      title: "Opportunity & Customer Insight",
      subtitle:
        "Memahami meningkatnya kebutuhan konsumen terhadap camilan yang lebih sehat dan lebih cerdas.",

      opportunityTitle: "Market Opportunity",
      opportunityDesc:
        "Perubahan gaya hidup membuat customer semakin selektif dalam memilih camilan. Produk yang enak tetap penting, tetapi bahan, transparansi, dan pengalaman digital mulai menjadi faktor pembelian.",
      insights: [
        {
          title: "Demand Camilan Sehat Naik",
          desc: "Permintaan camilan sehat terus meningkat secara global",
        },
        {
          title: "Low Sugar Jadi Tren",
          desc: "Produk rendah gula dan bebas gula semakin menjadi tren utama",
        },
        {
          title: "Bahan Lebih Fungsional",
          desc: "Konsumen semakin mencari bahan yang lebih sehat dan fungsional",
        },
        {
          title: "Tepung Alternatif Bertumbuh",
          desc: "Produk dengan tepung alternatif dan gluten-free berkembang pesat",
        },
      ],
      stats: [
        {
          value: 56,
          suffix: "%",
          label: "Konsumen mengonsumsi camilan sehat setiap hari",
        },
        {
          value: 28,
          suffix: "%",
          label: "Konsumen mencari produk rendah gula",
        },
        {
          value: 70,
          suffix: "%",
          label: "Konsumen membaca informasi bahan sebelum membeli",
        },
      ],

      growthTitle: "Pertumbuhan Industri Camilan Sehat Global",
      growthHighlight:
        "Pasar camilan sehat global diproyeksikan mencapai $144,6 miliar pada tahun 2030 dengan pertumbuhan CAGR sebesar 6,2% pada periode 2024–2030.",
      supportingInsight:
        "Pertumbuhan didorong oleh meningkatnya kesadaran hidup sehat, permintaan produk rendah gula, penggunaan bahan alternatif, dan perubahan gaya hidup masyarakat.",
      businessInsight:
        "Moobits hadir pada pasar yang sedang berkembang, di mana bahan yang lebih sehat dan pengalaman digital menjadi prioritas konsumen.",
      cagr: "CAGR 6,2%",
      pillars: [
        "Healthy Food",
        "Low Sugar",
        "Functional Ingredients",
        "Digital Innovation",
      ],

      trendTitle: "Trend Analysis",
      trendNote:
        "Konsumen tidak lagi membeli produk hanya karena rasa, tetapi juga mencari nutrisi, pengalaman, dan transparansi.",
      trends: [
        "Gaya Hidup Sehat",
        "Makanan Fungsional",
        "Tren Rendah Gula",
        "Pengalaman Digital",
      ],

      personaTitle: "Customer Personas",
      personas: [
        {
          name: "Sarah",
          photo: "/assets/personas/Sarah.png",
          age: "20–24",
          occupation: "Mahasiswa",
          goals: "Camilan sehat tanpa rasa bersalah",
          pain: "Camilan biasa tinggi gula",
          needs: "Produk sehat yang tetap terjangkau",
        },
        {
          name: "Rina",
          photo: "/assets/personas/Rini.png",
          age: "25–35",
          occupation: "Young Professional",
          goals: "Camilan sehat saat bekerja",
          pain: "Pilihan sehat masih terbatas",
          needs: "Makanan praktis dan bernutrisi",
        },
        {
          name: "Maya",
          photo: "/assets/personas/Maya.png",
          age: "30–45",
          occupation: "Ibu",
          goals: "Makanan lebih sehat untuk keluarga",
          pain: "Sulit menemukan bakery yang lebih sehat",
          needs: "Bahan aman dan informasi nutrisi jelas",
        },
      ],
      goals: "Goals",
      pain: "Pain",
      needs: "Needs",

      painTitle: "Customer Pain Points",
      painSubtitle: "Masalah umum yang dihadapi konsumen camilan modern.",
      painPoints: [
        {
          title: "Gula Berlebih",
          desc: "Terlalu banyak gula pada camilan biasa",
          icon: Cookie,
        },
        {
          title: "Info Nutrisi Tidak Jelas",
          desc: "Kurangnya informasi nutrisi yang jelas",
          icon: HeartPulse,
        },
        {
          title: "Harga Healthy Snack Mahal",
          desc: "Harga camilan sehat sering mahal",
          icon: TrendingUp,
        },
        {
          title: "Transparansi Bahan",
          desc: "Asal bahan baku sering tidak diketahui",
          icon: Leaf,
        },
        {
          title: "Experience Kurang Interaktif",
          desc: "Kurangnya pengalaman interaktif pelanggan",
          icon: Sparkles,
        },
      ],

      solutionTitle: "Customer Needs → Moobits Solution",
      needLabel: "Customer Need",
      solutionLabel: "Moobits Solution",
      solutions: [
        {
          need: "Bahan yang lebih sehat",
          solution: [
            "Brownies & cakes menggunakan tepung ketan hitam",
            "Cookies menggunakan tepung singkong",
            "Stevia + zero-calorie powdered sugar",
          ],
        },
        {
          need: "Transparansi",
          solution: [
            "QR Code pada packaging",
            "Video produksi",
            "Nutrition facts",
            "Sertifikasi halal",
            "Asal bahan baku",
            "Reward points",
          ],
        },
        {
          need: "Pengalaman digital",
          solution: ["Interaksi customer berbasis QR yang lebih modern"],
        },
      ],

      finalCta:
        "Moobits bukan sekadar camilan. Ini adalah pengalaman sehat yang didukung inovasi.",
      button: "Jelajahi Moobits",
    },

    en: {
      eyebrow: "Market Insight",
      title: "Opportunity & Customer Insight",
      subtitle:
        "Understanding the growing demand for healthier and smarter snack experiences.",

      opportunityTitle: "Market Opportunity",
      opportunityDesc:
        "Lifestyle shifts are making customers more selective when choosing snacks. Taste still matters, but ingredients, transparency, and digital experience are becoming stronger purchase drivers.",
      insights: [
        {
          title: "Rising Healthy Snack Demand",
          desc: "Healthy snack demand continues to rise globally",
        },
        {
          title: "Low Sugar Goes Mainstream",
          desc: "Low-sugar and sugar-free products are becoming mainstream",
        },
        {
          title: "Functional Ingredients",
          desc: "Consumers increasingly prefer functional and healthier ingredients",
        },
        {
          title: "Alternative Flour Growth",
          desc: "Gluten-free and alternative flour products are rapidly growing",
        },
      ],
      stats: [
        {
          value: 56,
          suffix: "%",
          label: "Consumers eat healthy snacks daily",
        },
        {
          value: 28,
          suffix: "%",
          label: "Consumers actively seek lower sugar products",
        },
        {
          value: 70,
          suffix: "%",
          label: "Consumers read ingredient labels before purchasing",
        },
      ],

      growthTitle: "Global Healthy Snack Industry Growth",
      growthHighlight:
        "The global healthy snacks market is forecast to reach $144.6 billion by 2030, growing at a CAGR of 6.2% from 2024–2030.",
      supportingInsight:
        "The growth is driven by rising health awareness, increasing demand for low-sugar products, alternative ingredients, and healthier lifestyle choices.",
      businessInsight:
        "Moobits enters a growing market where healthier ingredients and digital experiences are becoming consumer priorities.",
      cagr: "CAGR 6.2%",
      pillars: [
        "Healthy Food",
        "Low Sugar",
        "Functional Ingredients",
        "Digital Innovation",
      ],

      trendTitle: "Trend Analysis",
      trendNote:
        "Consumers are no longer buying products only for taste. They also seek nutrition, experience, and transparency.",
      trends: [
        "Healthy Lifestyle",
        "Functional Foods",
        "Low Sugar Movement",
        "Digital Food Experience",
      ],

      personaTitle: "Customer Personas",
      personas: [
        {
          name: "Sarah",
          photo: "/assets/personas/Sarah.png",
          age: "20–24",
          occupation: "University Student",
          goals: "Healthy snacks without guilt",
          pain: "Regular snacks are high in sugar",
          needs: "Affordable healthy products",
        },
        {
          name: "Rina",
          photo: "/assets/personas/Rini.png",
          age: "25–35",
          occupation: "Young Professional",
          goals: "Healthy snack while working",
          pain: "Limited healthy options",
          needs: "Practical nutritious food",
        },
        {
          name: "Maya",
          photo: "/assets/personas/Maya.png",
          age: "30–45",
          occupation: "Mother",
          goals: "Healthier food for family",
          pain: "Difficulty finding healthier bakery products",
          needs: "Safe ingredients and nutrition information",
        },
      ],
      goals: "Goals",
      pain: "Pain",
      needs: "Needs",

      painTitle: "Customer Pain Points",
      painSubtitle: "Common problems faced by modern snack consumers.",
      painPoints: [
        {
          title: "High Sugar",
          desc: "Too much sugar in conventional snacks",
          icon: Cookie,
        },
        {
          title: "Unclear Nutrition Info",
          desc: "Lack of transparent nutritional information",
          icon: HeartPulse,
        },
        {
          title: "Expensive Healthy Snacks",
          desc: "Healthy snacks are often expensive",
          icon: TrendingUp,
        },
        {
          title: "Ingredient Transparency",
          desc: "Consumers rarely know ingredient origins",
          icon: Leaf,
        },
        {
          title: "Limited Customer Experience",
          desc: "Limited interactive customer experience",
          icon: Sparkles,
        },
      ],

      solutionTitle: "Customer Needs → Moobits Solution",
      needLabel: "Customer Need",
      solutionLabel: "Moobits Solution",
      solutions: [
        {
          need: "Healthier ingredients",
          solution: [
            "Brownies & cakes using black glutinous rice flour",
            "Cookies using cassava flour",
            "Stevia + zero-calorie powdered sugar",
          ],
        },
        {
          need: "Transparency",
          solution: [
            "QR Code on packaging",
            "Production videos",
            "Nutrition facts",
            "Halal certification",
            "Ingredient origin",
            "Reward points",
          ],
        },
        {
          need: "Digital experience",
          solution: ["Interactive QR-based customer engagement"],
        },
      ],

      finalCta:
        "Moobits is not just a snack. It's a healthier experience powered by innovation.",
      button: "Explore Moobits",
    },
  };

  const text = copy[currentLang];
  const solutionPairs =
    currentLang === "id"
      ? [
        {
          id: 1,
          needTitle: "Bahan yang lebih sehat",
          needEmoji: "🌾",
          solutionEmoji: "🍪",
          solutionBullets: [
            "Brownies & bolu menggunakan tepung ketan hitam",
            "Cookies menggunakan tepung singkong",
            "Stevia + gula halus nol kalori",
          ],
        },
        {
          id: 2,
          needTitle: "Transparansi produk",
          needEmoji: "🔍",
          solutionEmoji: "📱",
          solutionBullets: [
            "QR Code pada kemasan",
            "Video proses produksi",
            "Informasi nilai gizi",
            "Sertifikasi halal",
          ],
        },
        {
          id: 3,
          needTitle: "Mood booster",
          needEmoji: "✨",
          solutionEmoji: "😊",
          solutionBullets: [
            "Camilan manis untuk comfort harian",
            "Rasa homemade yang hangat",
            "Pengalaman produk yang playful",
          ],
        },
        {
          id: 4,
          needTitle: "Camilan harian yang terjangkau",
          needEmoji: "🛍️",
          solutionEmoji: "💛",
          solutionBullets: [
            "Harga tetap accessible",
            "Cocok untuk repeat purchase",
            "Praktis untuk konsumsi harian",
          ],
        },
        {
          id: 5,
          needTitle: "Reward & loyalitas",
          needEmoji: "🎁",
          solutionEmoji: "⭐",
          solutionBullets: [
            "Poin untuk repeat order",
            "Reward untuk pelanggan loyal",
            "Engagement digital melalui QR experience",
          ],
        },
      ]
      : [
        {
          id: 1,
          needTitle: "Healthier ingredients",
          needEmoji: "🌾",
          solutionEmoji: "🍪",
          solutionBullets: [
            "Brownies & cakes using black glutinous rice flour",
            "Cookies using cassava flour",
            "Stevia + zero-calorie powdered sugar",
          ],
        },
        {
          id: 2,
          needTitle: "Transparency",
          needEmoji: "🔍",
          solutionEmoji: "📱",
          solutionBullets: [
            "QR Code on packaging",
            "Production videos",
            "Nutrition facts",
            "Halal certification",
          ],
        },
        {
          id: 3,
          needTitle: "Mood booster",
          needEmoji: "✨",
          solutionEmoji: "😊",
          solutionBullets: [
            "Sweet treats designed for daily comfort",
            "Warm homemade taste",
            "Playful product experience",
          ],
        },
        {
          id: 4,
          needTitle: "Affordable daily treats",
          needEmoji: "🛍️",
          solutionEmoji: "💛",
          solutionBullets: [
            "Accessible price range",
            "Suitable for repeat purchase",
            "Practical for daily snacking",
          ],
        },
        {
          id: 5,
          needTitle: "Reward & loyalty",
          needEmoji: "🎁",
          solutionEmoji: "⭐",
          solutionBullets: [
            "Points for repeat orders",
            "Customer loyalty rewards",
            "Digital engagement through QR experience",
          ],
        },
      ];

  const statCards = useMemo(() => {
    return text.stats.map((stat) => ({
      ...stat,
      display: Math.round(stat.value * counterProgress),
    }));
  }, [text.stats, counterProgress]);

  const marketValue = 95.6 + (144.6 - 95.6) * counterProgress;
  const insightIcons = [Leaf, Cookie, Wheat, Zap];
  const trendIcons = [HeartPulse, Wheat, TrendingUp, LineChart];
  const pillarIcons = [Leaf, ShieldCheck, Wheat, QrCode];

  return (
    <div data-testid="page-market-insight">
      <section
        ref={sectionRef}
        className={`mi2-page ${startAnimation ? "is-ready" : ""}`}
      >
        <div className="mi2-bg-cookie mi2-bg-cookie-left" aria-hidden="true" />
        <div className="mi2-bg-cookie mi2-bg-cookie-right" aria-hidden="true" />

        <div className="mi2-shell">
          {/* HERO */}
          <section className="mi2-hero mi2-reveal">
            <Link to="/about" className="mi2-back-link">
              <ArrowLeft size={16} />
              {currentLang === "id" ? "Kembali ke About" : "Back to About"}
            </Link>

            <div className="mi2-hero-content">
              <div className="mi2-eyebrow">
                <span />
                {text.eyebrow}
              </div>

              <h1>{text.title}</h1>
              <p>{text.subtitle}</p>
            </div>
          </section>

          {/* MARKET OPPORTUNITY */}
          <section className="mi2-block mi2-reveal">
            <div className="mi2-section-head">
              <span>01</span>
              <h2>{text.opportunityTitle}</h2>
              <p>{text.opportunityDesc}</p>
            </div>

            <div className="mi2-opportunity-layout">
              <div className="mi2-insight-grid">
                {text.insights.map((item, index) => {
                  const Icon = insightIcons[index];

                  return (
                    <article className="mi2-insight-card" key={item.title}>
                      <div className="mi2-insight-top">
                        <div className="mi2-icon-box">
                          <Icon size={20} />
                        </div>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                      </div>

                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>

                      <div className="mi2-card-line" />
                    </article>
                  );
                })}
              </div>

              <div className="mi2-stat-stack">
                {statCards.map((stat, index) => (
                  <article className="mi2-stat-card" key={stat.label}>
                    <div className="mi2-mini-chart">
                      <i style={{ height: `${32 + index * 8}%` }} />
                      <i style={{ height: `${46 + index * 8}%` }} />
                      <i style={{ height: `${62 + index * 7}%` }} />
                      <i style={{ height: `${78 + index * 5}%` }} />
                    </div>

                    <strong>
                      +{stat.display}
                      {stat.suffix}
                    </strong>
                    <p>{stat.label}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* MARKET SIZE */}
          <section className="mi2-growth mi2-reveal">
            <div className="mi2-growth-copy">
              <div className="mi2-section-head mi2-section-head-dark">
                <span>02</span>
                <h2>{text.growthTitle}</h2>
                <p>{text.growthHighlight}</p>
              </div>

              <div className="mi2-growth-number">
                <strong>{`$${marketValue.toFixed(1)}B`}</strong>
                <span>{text.cagr}</span>
              </div>

              <p className="mi2-growth-range">$95.6B → $144.6B</p>
              <p className="mi2-supporting">{text.supportingInsight}</p>
              <p className="mi2-business-note">{text.businessInsight}</p>

              <div className="mi2-pill-row">
                {text.pillars.map((pillar, index) => {
                  const Icon = pillarIcons[index];

                  return (
                    <div key={pillar}>
                      <Icon size={17} />
                      {pillar}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mi2-chart-panel">
              <div className="mi2-chart-head">
                <span>2024</span>
                <strong>2030</strong>
              </div>

              <svg viewBox="0 0 520 260" className="mi2-line-chart">
                <path
                  className="mi2-chart-area"
                  d="M30 210 C120 188 158 154 220 158 C294 164 316 108 374 96 C434 84 464 56 490 38 L490 230 L30 230 Z"
                />
                <path
                  className="mi2-chart-line"
                  d="M30 210 C120 188 158 154 220 158 C294 164 316 108 374 96 C434 84 464 56 490 38"
                />
                <circle cx="30" cy="210" r="7" />
                <circle cx="490" cy="38" r="9" />
              </svg>

              <div className="mi2-chart-foot">
                <span>$95.6B</span>
                <strong>$144.6B</strong>
              </div>
            </div>
          </section>

          {/* TREND */}
          <section className="mi2-block mi2-reveal">
            <div className="mi2-section-head">
              <span>03</span>
              <h2>{text.trendTitle}</h2>
              <p>{text.trendNote}</p>
            </div>

            <div className="mi2-trend-row">
              {text.trends.map((trend, index) => {
                const Icon = trendIcons[index];

                return (
                  <article className="mi2-trend-card" key={trend}>
                    <div className="mi2-icon-box">
                      <Icon size={20} />
                    </div>
                    <h3>{trend}</h3>
                  </article>
                );
              })}
            </div>
          </section>

          {/* PERSONAS */}
          <section className="mi2-block mi2-reveal">
            <div className="mi2-section-head">
              <span>04</span>
              <h2>{text.personaTitle}</h2>
            </div>

            <div className="mi2-persona-grid">
              {text.personas.map((persona) => (
                <article className="mi2-persona-card" key={persona.name}>
                  <div className="mi2-avatar">
                    <img
                      src={persona.photo}
                      alt={persona.name}
                      className="mi2-avatar-img"
                    />
                  </div>

                  <h3>{persona.name}</h3>
                  <p className="mi2-persona-meta">
                    {persona.age} · {persona.occupation}
                  </p>

                  <div className="mi2-persona-info">
                    <span>{text.goals}</span>
                    <p>{persona.goals}</p>
                  </div>

                  <div className="mi2-persona-info">
                    <span>{text.pain}</span>
                    <p>{persona.pain}</p>
                  </div>

                  <div className="mi2-persona-info">
                    <span>{text.needs}</span>
                    <p>{persona.needs}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PAIN POINTS */}
          <section className="mi2-pain mi2-reveal">
            <div className="mi2-pain-pattern" aria-hidden="true" />
            <div className="mi2-pain-glow mi2-pain-glow-left" aria-hidden="true" />
            <div className="mi2-pain-glow mi2-pain-glow-right" aria-hidden="true" />
            <span className="mi2-crumb mi2-crumb-a" aria-hidden="true" />
            <span className="mi2-crumb mi2-crumb-b" aria-hidden="true" />

            <div className="mi2-pain-head">
              <span>05</span>
              <h2>{text.painTitle}</h2>
              <p>{text.painSubtitle}</p>
            </div>

            <div className="mi2-pain-grid">
              <span className="mi2-dotted-line mi2-dotted-line-a" aria-hidden="true" />
              <span className="mi2-dotted-line mi2-dotted-line-b" aria-hidden="true" />

              {text.painPoints.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className={`mi2-pain-card ${index === 4 ? "mi2-pain-card-center" : ""
                      }`}
                  >
                    <div className="mi2-pain-card-top">
                      <div className="mi2-pain-icon">
                        <Icon size={24} strokeWidth={2.1} />
                      </div>

                      <strong>{String(index + 1).padStart(2, "0")}</strong>
                    </div>

                    <div className="mi2-pain-copy">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SOLUTION */}
          <section className="mi2-block mi2-solution-flow mi2-reveal">
            <div className="mi2-section-head mi2-solution-head">
              <span>06</span>
              <h2>
                {currentLang === "id" ? "Kebutuhan Pelanggan" : "Customer Needs"}
                <strong>→</strong>
                {currentLang === "id" ? "Solusi Moobits" : "Moobits Solution"}
              </h2>
            </div>

            <div className="mi2-solution-flow-list">
              {solutionPairs.map((item) => (
                <article className="mi2-solution-flow-row" key={item.id}>
                  <div className="mi2-flow-need-card">
                    <div className="mi2-flow-card-top">
                      <div className="mi2-flow-emoji">{item.needEmoji}</div>

                      <div>
                        <span className="mi2-flow-label">
                          {currentLang === "id" ? "Kebutuhan Pelanggan" : "Customer Need"}
                        </span>
                        <h3>{item.needTitle}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="mi2-flow-connector" aria-hidden="true">
                    <span />
                    <strong>→</strong>
                    <span />
                  </div>

                  <div className="mi2-flow-solution-card">
                    <div className="mi2-flow-card-top">
                      <div className="mi2-flow-emoji mi2-flow-emoji-yellow">
                        {item.solutionEmoji}
                      </div>

                      <div>
                        <span className="mi2-flow-label mi2-flow-label-yellow">
                          {currentLang === "id" ? "Solusi Moobits" : "Moobits Solution"}
                        </span>
                        <h3>
                          {currentLang === "id"
                            ? "Cara Moobits menjawabnya"
                            : "How Moobits answers it"}
                        </h3>
                      </div>
                    </div>

                    <ul className="mi2-flow-bullets">
                      {item.solutionBullets.map((bullet) => (
                        <li key={bullet}>
                          <span>✓</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="mi2-final-cta mi2-reveal">
            <h2>{text.finalCta}</h2>
            <Link to="/menu" className="mi2-cta-button">
              {text.button}
              <ArrowUpRight size={16} />
            </Link>
          </section>
        </div>

        <style>{`
          .mi2-page {
            --mi-black: #121212;
            --mi-brown: #8D5B4C;
            --mi-green: #86A789;
            --mi-yellow: #FCD34D;
            --mi-red: #9B2C2C;
            --mi-cream: #FDFBF7;
            --mi-muted: #525252;
            --mi-border: rgba(0, 0, 0, 0.06);

            position: relative;
            overflow: hidden;
            min-height: 100vh;
            padding: 56px 0 72px;
            background: #ffffff;
            color: var(--mi-black);
          }

          .mi2-page * {
            box-sizing: border-box;
          }

          .mi2-page::before {
            content: "";
            position: absolute;
            top: -190px;
            right: -160px;
            width: 420px;
            height: 420px;
            border-radius: 999px;
            background: rgba(141, 91, 76, 0.1);
            filter: blur(42px);
            pointer-events: none;
          }

          .mi2-page::after {
            content: "";
            position: absolute;
            top: 360px;
            left: -190px;
            width: 380px;
            height: 380px;
            border-radius: 999px;
            background: rgba(252, 211, 77, 0.16);
            filter: blur(48px);
            pointer-events: none;
          }

          .mi2-bg-cookie {
            position: absolute;
            width: 190px;
            height: 190px;
            border-radius: 999px;
            border: 1px dashed rgba(141, 91, 76, 0.08);
            pointer-events: none;
          }

          .mi2-bg-cookie-left {
            left: -80px;
            top: 780px;
          }

          .mi2-bg-cookie-right {
            right: -70px;
            top: 1180px;
          }

          .mi2-shell {
            position: relative;
            z-index: 1;
            width: min(100% - 40px, 1120px);
            margin: 0 auto;
          }

          .mi2-hero {
  padding: 8px 0 36px;
  max-width: 900px;
}

.mi2-hero-content {
  margin-top: 42px;
}

          .mi2-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  color: var(--mi-muted);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: color 0.25s ease, transform 0.25s ease;
}

.mi2-back-link:hover {
  color: var(--mi-brown);
  transform: translateX(-3px);
}

          .mi2-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            color: var(--mi-brown);
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.22em;
            text-transform: uppercase;
          }

          .mi2-eyebrow span {
            width: 26px;
            height: 4px;
            border-radius: 999px;
            background: var(--mi-brown);
          }

          .mi2-hero h1,
          .mi2-page h2,
          .mi2-page h3 {
            font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
            color: var(--mi-black);
            letter-spacing: -0.025em;
          }

          .mi2-hero h1 {
            margin: 18px 0 0;
            font-size: clamp(40px, 6vw, 66px);
            line-height: 1.02;
            font-weight: 800;
          }

          .mi2-hero p {
            max-width: 720px;
            margin: 18px 0 0;
            color: var(--mi-muted);
            font-size: 16.5px;
            line-height: 1.8;
          }

          .mi2-block,
          .mi2-growth,
          .mi2-pain,
          .mi2-final-cta {
            margin-top: 28px;
            border-radius: 2rem;
          }

          .mi2-block {
            padding: 30px;
            background: var(--mi-cream);
            border: 1px solid var(--mi-border);
          }

          .mi2-section-head {
            max-width: 760px;
            margin-bottom: 26px;
          }

          .mi2-section-head > span {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 30px;
            min-width: 42px;
            border-radius: 999px;
            background: var(--mi-yellow);
            color: var(--mi-black);
            font-size: 12px;
            font-weight: 900;
          }

          .mi2-section-head h2 {
            margin: 14px 0 0;
            font-size: clamp(28px, 4vw, 44px);
            line-height: 1.08;
            font-weight: 800;
          }

          .mi2-section-head p {
            margin: 14px 0 0;
            color: var(--mi-muted);
            font-size: 15.5px;
            line-height: 1.75;
          }

          .mi2-opportunity-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
            gap: 20px;
          }

          .mi2-insight-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }

          .mi2-insight-card {
            position: relative;
            overflow: hidden;
            min-height: 180px;
            border-radius: 1.6rem;
            padding: 20px;
            background:
              radial-gradient(circle at top right, rgba(252, 211, 77, 0.18), transparent 36%),
              #ffffff;
            border: 1px solid var(--mi-border);
            transition: all 0.28s ease;
          }

          .mi2-insight-card:hover,
          .mi2-stat-card:hover,
          .mi2-trend-card:hover,
          .mi2-persona-card:hover {
            transform: translateY(-6px);
            background:
              radial-gradient(circle at top right, rgba(252, 211, 77, 0.24), transparent 38%),
              #fffaf0;
          }

          .mi2-insight-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 22px;
          }

          .mi2-insight-top span,
          .mi2-pain-card-top strong {
            font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
            font-size: 13px;
            font-weight: 900;
            color: rgba(141, 91, 76, 0.42);
            letter-spacing: 0.16em;
          }

          .mi2-icon-box {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            border-radius: 1rem;
            background: rgba(141, 91, 76, 0.1);
            color: var(--mi-brown);
            flex-shrink: 0;
          }

          .mi2-insight-card h3 {
            margin: 0 0 10px;
            font-size: 21px;
            line-height: 1.15;
            font-weight: 800;
          }

          .mi2-insight-card p,
          .mi2-stat-card p,
          .mi2-persona-info p,
          .mi2-pain-copy p {
            margin: 0;
            color: var(--mi-muted);
            line-height: 1.65;
          }

          .mi2-card-line {
            position: absolute;
            left: 20px;
            right: 20px;
            bottom: 18px;
            height: 3px;
            border-radius: 999px;
            background: linear-gradient(90deg, var(--mi-yellow), rgba(141, 91, 76, 0.24));
            transform: scaleX(0.35);
            transform-origin: left;
            transition: transform 0.28s ease;
          }

          .mi2-insight-card:hover .mi2-card-line {
            transform: scaleX(1);
          }

          .mi2-stat-stack {
            display: grid;
            gap: 14px;
          }

          .mi2-stat-card {
            border-radius: 1.6rem;
            padding: 22px;
            background: #ffffff;
            border: 1px solid var(--mi-border);
            transition: all 0.28s ease;
          }

          .mi2-mini-chart {
            display: flex;
            align-items: end;
            gap: 5px;
            height: 52px;
            margin-bottom: 14px;
          }

          .mi2-mini-chart i {
            display: block;
            width: 12px;
            border-radius: 999px 999px 2px 2px;
            background: linear-gradient(180deg, var(--mi-yellow), var(--mi-brown));
            animation: mi2BarRise 1.1s ease both;
          }

          .mi2-stat-card strong {
            display: block;
            color: var(--mi-brown);
            font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
            font-size: 42px;
            line-height: 1;
            letter-spacing: -0.04em;
          }

          .mi2-stat-card p {
            margin-top: 10px;
            font-weight: 650;
          }

          .mi2-growth {
            position: relative;
            overflow: hidden;
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(360px, 0.9fr);
            gap: 28px;
            align-items: center;
            padding: 34px;
            background: #121212;
          }

          .mi2-growth::before {
            content: "";
            position: absolute;
            top: -120px;
            right: -100px;
            width: 280px;
            height: 280px;
            border-radius: 999px;
            background: rgba(252, 211, 77, 0.18);
            filter: blur(36px);
          }

          .mi2-growth-copy,
          .mi2-chart-panel {
            position: relative;
            z-index: 1;
          }

          .mi2-section-head-dark h2,
          .mi2-growth-number strong {
            color: #ffffff;
          }

          .mi2-section-head-dark p,
          .mi2-supporting,
          .mi2-business-note {
            color: rgba(255, 255, 255, 0.72);
          }

          .mi2-growth-number {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 14px;
            margin: 22px 0;
          }

          .mi2-growth-number strong {
  font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
  font-size: clamp(42px, 6vw, 68px);
  font-weight: 900;
  letter-spacing: -0.035em;
  white-space: nowrap;
}

.mi2-growth-range {
  margin: -8px 0 18px;
  color: rgba(255, 255, 255, 0.62);
  font-size: 14px;
  font-weight: 700;
}
  
          .mi2-growth-number span {
            border-radius: 999px;
            padding: 10px 14px;
            background: var(--mi-yellow);
            color: var(--mi-black);
            font-weight: 900;
            box-shadow: 0 0 30px rgba(252, 211, 77, 0.35);
            animation: mi2Glow 2.2s ease-in-out infinite;
          }

          .mi2-supporting,
          .mi2-business-note {
            line-height: 1.75;
          }

          .mi2-business-note {
            border-left: 4px solid var(--mi-yellow);
            padding-left: 16px;
            font-weight: 700;
          }

          .mi2-pill-row {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
          }

          .mi2-pill-row div {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            border-radius: 999px;
            padding: 10px 12px;
            background: rgba(255, 255, 255, 0.08);
            color: #ffffff;
            font-size: 12.5px;
            font-weight: 750;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }

          .mi2-chart-panel {
            border-radius: 1.7rem;
            padding: 22px;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.12);
          }

          .mi2-chart-head,
          .mi2-chart-foot {
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: rgba(255, 255, 255, 0.62);
            font-weight: 850;
          }

          .mi2-chart-head strong,
          .mi2-chart-foot strong {
            color: var(--mi-yellow);
          }

          .mi2-line-chart {
            width: 100%;
            height: auto;
            margin: 18px 0;
            overflow: visible;
          }

          .mi2-line-chart circle {
            fill: var(--mi-yellow);
          }

          .mi2-chart-line {
            fill: none;
            stroke: #FCD34D;
            stroke-width: 8;
            stroke-linecap: round;
            stroke-dasharray: 620;
            stroke-dashoffset: 620;
            animation: mi2DrawLine 1.4s ease 0.3s both;
          }

          .mi2-chart-area {
            fill: rgba(252, 211, 77, 0.14);
            opacity: 0;
            animation: mi2FadeIn 0.8s ease 0.9s both;
          }

          .mi2-trend-row {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
          }

          .mi2-trend-card,
          .mi2-persona-card {
            border-radius: 1.6rem;
            padding: 22px;
            background: #ffffff;
            border: 1px solid var(--mi-border);
            transition: all 0.28s ease;
          }

          .mi2-trend-card h3 {
            margin: 18px 0 0;
            font-size: 19px;
            line-height: 1.2;
          }

          .mi2-persona-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 18px;
          }

          .mi2-avatar {
  width: 68px;
  height: 68px;
  border-radius: 1.3rem;
  overflow: hidden;
  background: #fffaf0;
  border: 1px solid var(--mi-border);
  box-shadow: 0 14px 30px -24px rgba(141, 91, 76, 0.55);
}

.mi2-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

          .mi2-persona-card h3 {
            margin: 18px 0 4px;
            font-size: 26px;
          }

          .mi2-persona-meta {
            margin: 0 0 18px;
            color: var(--mi-brown);
            font-weight: 800;
          }

          .mi2-persona-info {
            border-top: 1px solid var(--mi-border);
            padding-top: 13px;
            margin-top: 13px;
          }

          .mi2-persona-info span {
            display: block;
            margin-bottom: 4px;
            color: var(--mi-brown);
            font-size: 11px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.14em;
          }

          .mi2-pain {
            position: relative;
            overflow: hidden;
            padding: 34px;
            background:
              radial-gradient(circle at 8% 18%, rgba(252, 211, 77, 0.08), transparent 22%),
              radial-gradient(circle at 88% 80%, rgba(141, 91, 76, 0.06), transparent 24%),
              linear-gradient(180deg, #fffdf8 0%, #f9f4ec 100%);
            border: 1px solid #e9d9c7;
          }

          .mi2-pain-pattern {
            position: absolute;
            inset: 0;
            opacity: 0.28;
            pointer-events: none;
            background-image:
              radial-gradient(circle, rgba(141, 91, 76, 0.09) 1px, transparent 1px),
              radial-gradient(circle at 20% 25%, rgba(213, 156, 99, 0.08) 14px, transparent 15px),
              radial-gradient(circle at 80% 36%, rgba(141, 91, 76, 0.06) 12px, transparent 13px);
            background-size: 24px 24px, 240px 240px, 280px 280px;
          }

          .mi2-pain-glow {
            position: absolute;
            border-radius: 999px;
            filter: blur(44px);
            pointer-events: none;
          }

          .mi2-pain-glow-left {
            width: 260px;
            height: 260px;
            left: -90px;
            top: 130px;
            background: rgba(234, 215, 194, 0.75);
          }

          .mi2-pain-glow-right {
            width: 230px;
            height: 230px;
            right: -70px;
            bottom: 90px;
            background: rgba(252, 211, 77, 0.16);
          }

          .mi2-crumb {
            position: absolute;
            z-index: 0;
            width: 10px;
            height: 10px;
            border-radius: 999px;
            background: rgba(213, 156, 99, 0.35);
          }

          .mi2-crumb::before,
          .mi2-crumb::after {
            content: "";
            position: absolute;
            border-radius: 999px;
            background: rgba(141, 91, 76, 0.22);
          }

          .mi2-crumb::before {
            width: 6px;
            height: 6px;
            top: -10px;
            left: 14px;
          }

          .mi2-crumb::after {
            width: 5px;
            height: 5px;
            top: 12px;
            left: 8px;
          }

          .mi2-crumb-a {
            right: 130px;
            top: 100px;
          }

          .mi2-crumb-b {
            left: 100px;
            bottom: 95px;
          }

          .mi2-pain-head {
            position: relative;
            z-index: 1;
            max-width: 680px;
            margin-bottom: 32px;
          }

          .mi2-pain-head > span {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 58px;
            height: 34px;
            padding: 0 16px;
            border-radius: 999px;
            background: linear-gradient(135deg, #fcd34d, #fff1b8);
            color: #121212;
            font-size: 12px;
            font-weight: 900;
            box-shadow: 0 14px 28px -22px rgba(141, 91, 76, 0.55);
          }

          .mi2-pain-head h2 {
            margin: 18px 0 0;
            font-size: clamp(34px, 5vw, 54px);
            line-height: 1.04;
            font-weight: 800;
            letter-spacing: -0.035em;
          }

          .mi2-pain-head p {
            margin: 14px 0 0;
            color: var(--mi-muted);
            font-size: 16px;
            line-height: 1.75;
          }

          .mi2-pain-grid {
            position: relative;
            z-index: 1;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 26px;
          }

          .mi2-dotted-line {
            position: absolute;
            z-index: 0;
            border-top: 1.5px dashed rgba(141, 91, 76, 0.18);
            pointer-events: none;
          }

          .mi2-dotted-line-a {
            top: 25%;
            left: 28%;
            width: 44%;
          }

          .mi2-dotted-line-b {
            top: 62%;
            left: 28%;
            width: 44%;
          }

          .mi2-pain-card {
            position: relative;
            z-index: 1;
            min-height: 218px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            border-radius: 20px;
            padding: 24px;
            background: linear-gradient(180deg, #fffdf8 0%, #f9f4ec 100%);
            border: 1px solid #e9d9c7;
            box-shadow: 0 18px 44px -34px rgba(139, 94, 60, 0.32);
            transition:
              transform 0.28s ease,
              box-shadow 0.28s ease,
              border-color 0.28s ease,
              background 0.28s ease;
          }

          .mi2-pain-card:hover {
            transform: translateY(-6px);
            border-color: var(--mi-brown);
            background: linear-gradient(180deg, #ffffff 0%, #fff7ec 100%);
            box-shadow: 0 26px 58px -36px rgba(139, 94, 60, 0.45);
          }

          .mi2-pain-card-center {
            grid-column: 1 / -1;
            width: min(100%, calc(50% - 13px));
            justify-self: center;
          }

          .mi2-pain-card-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 18px;
          }

          .mi2-pain-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 68px;
            height: 68px;
            border-radius: 999px;
            background: linear-gradient(180deg, #f7eee4 0%, #efe1d0 100%);
            border: 1px solid #e9d9c7;
            color: var(--mi-brown);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
          }

          .mi2-pain-copy {
            margin-top: 24px;
          }

          .mi2-pain-copy h3 {
            margin: 0 0 10px;
            font-size: 24px;
            line-height: 1.12;
            font-weight: 800;
            letter-spacing: -0.02em;
          }

          .mi2-pain-copy p {
            font-size: 15px;
            font-weight: 500;
            line-height: 1.75;
          }

          .mi2-solution-flow {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(252, 211, 77, 0.16), transparent 34%),
    linear-gradient(135deg, #fffaf0 0%, #fdfbf7 46%, #ffffff 100%);
}

.mi2-solution-flow::before {
  content: "";
  position: absolute;
  right: -120px;
  top: -120px;
  width: 320px;
  height: 320px;
  border-radius: 999px;
  background: rgba(141, 91, 76, 0.08);
  filter: blur(34px);
  pointer-events: none;
}

.mi2-solution-head,
.mi2-solution-flow-list {
  position: relative;
  z-index: 1;
}

.mi2-solution-head h2 {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.mi2-solution-head h2 strong {
  color: var(--mi-brown);
  font-weight: 900;
}

.mi2-solution-flow-list {
  display: grid;
  gap: 18px;
  margin-top: 28px;
}

.mi2-solution-flow-row {
  display: grid;
  grid-template-columns: minmax(240px, 0.85fr) 86px minmax(320px, 1.25fr);
  align-items: stretch;
  gap: 16px;
  padding: 16px;
  border-radius: 2rem;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(18, 18, 18, 0.06);
  box-shadow: 0 20px 52px -44px rgba(141, 91, 76, 0.55);
  backdrop-filter: blur(14px);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, background 0.28s ease;
}

.mi2-solution-flow-row:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.92);
  border-color: rgba(252, 211, 77, 0.5);
  box-shadow:
    0 26px 70px -48px rgba(141, 91, 76, 0.72),
    0 0 0 6px rgba(252, 211, 77, 0.08);
}

.mi2-flow-need-card,
.mi2-flow-solution-card {
  min-height: 150px;
  border-radius: 1.6rem;
  padding: 22px;
  border: 1px solid rgba(18, 18, 18, 0.055);
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.mi2-flow-need-card {
  background: linear-gradient(145deg, rgba(253, 251, 247, 0.94), rgba(255, 255, 255, 0.88));
}

.mi2-flow-solution-card {
  background:
    radial-gradient(circle at top right, rgba(252, 211, 77, 0.28), transparent 34%),
    linear-gradient(145deg, #fff6d8 0%, #fffaf0 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.mi2-solution-flow-row:hover .mi2-flow-need-card,
.mi2-solution-flow-row:hover .mi2-flow-solution-card {
  transform: translateY(-2px);
}

.mi2-flow-card-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.mi2-flow-emoji {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: rgba(141, 91, 76, 0.1);
  border: 1px solid rgba(141, 91, 76, 0.13);
  box-shadow: 0 12px 28px -20px rgba(141, 91, 76, 0.6);
  font-size: 22px;
}

.mi2-flow-emoji-yellow {
  background: rgba(252, 211, 77, 0.28);
  border-color: rgba(252, 211, 77, 0.42);
}

.mi2-flow-label {
  display: inline-flex;
  width: fit-content;
  margin-bottom: 10px;
  border-radius: 999px;
  padding: 6px 10px;
  background: rgba(141, 91, 76, 0.08);
  color: var(--mi-brown);
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.mi2-flow-label-yellow {
  background: rgba(252, 211, 77, 0.34);
}

.mi2-flow-need-card h3,
.mi2-flow-solution-card h3 {
  margin: 0;
  color: var(--mi-black);
  font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
  font-size: clamp(20px, 2vw, 25px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.mi2-flow-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--mi-brown);
}

.mi2-flow-connector span {
  width: 20px;
  height: 2px;
  border-radius: 999px;
  background-image: linear-gradient(
    90deg,
    rgba(141, 91, 76, 0.15),
    rgba(252, 211, 77, 0.9)
  );
}

.mi2-flow-connector strong {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: var(--mi-yellow);
  color: var(--mi-black);
  font-size: 18px;
  box-shadow: 0 14px 28px -20px rgba(141, 91, 76, 0.65);
}

.mi2-flow-bullets {
  display: grid;
  gap: 10px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.mi2-flow-bullets li {
  display: grid;
  grid-template-columns: 24px 1fr;
  align-items: start;
  gap: 9px;
  color: #3f3f3f;
  font-size: 15px;
  line-height: 1.55;
}

.mi2-flow-bullets li span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.84);
  color: var(--mi-brown);
  font-size: 12px;
  font-weight: 900;
  box-shadow: 0 8px 20px -16px rgba(141, 91, 76, 0.55);
}

          .mi2-final-cta {
            padding: 34px 24px;
            text-align: center;
            background: #121212;
            color: white;
          }

          .mi2-final-cta h2 {
            max-width: 680px;
            margin: 0 auto;
            color: white;
            font-size: clamp(24px, 3.2vw, 38px);
            line-height: 1.16;
            font-weight: 800;
          }

          .mi2-cta-button {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin-top: 22px;
            border-radius: 999px;
            padding: 12px 20px;
            background: var(--mi-yellow);
            color: var(--mi-black);
            text-decoration: none;
            font-size: 14px;
            font-weight: 850;
            transition: all 0.25s ease;
          }

          .mi2-cta-button:hover {
            transform: translateY(-3px) scale(1.03);
            background: #ffffff;
          }

          .mi2-reveal {
            opacity: 1;
            transform: translateY(0);
            animation: mi2FadeUp 0.8s ease both;
          }

@media (max-width: 860px) {
  .mi2-solution-flow-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 14px;
  }

  .mi2-flow-connector {
    min-height: auto;
    padding: 2px 0;
    flex-direction: column;
    gap: 5px;
  }

  .mi2-flow-connector span {
    width: 2px;
    height: 16px;
    background-image: linear-gradient(
      180deg,
      rgba(141, 91, 76, 0.15),
      rgba(252, 211, 77, 0.9)
    );
  }

  .mi2-flow-connector strong {
    transform: rotate(90deg);
  }

  .mi2-flow-need-card,
  .mi2-flow-solution-card {
    min-height: auto;
    padding: 20px;
  }
}

@media (max-width: 520px) {
  .mi2-solution-head h2 {
    gap: 6px;
  }

  .mi2-flow-card-top {
    gap: 12px;
  }

  .mi2-flow-emoji {
    width: 42px;
    height: 42px;
    font-size: 19px;
  }

  .mi2-flow-label {
    font-size: 9px;
    letter-spacing: 0.12em;
    padding: 5px 8px;
  }

  .mi2-flow-need-card h3,
  .mi2-flow-solution-card h3 {
    font-size: 21px;
  }

  .mi2-flow-bullets li {
    font-size: 14px;
  }
}

          @keyframes mi2FadeUp {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes mi2BarRise {
            from {
              transform: scaleY(0.25);
              opacity: 0;
            }
            to {
              transform: scaleY(1);
              opacity: 1;
            }
          }

          @keyframes mi2DrawLine {
            to {
              stroke-dashoffset: 0;
            }
          }

          @keyframes mi2FadeIn {
            to {
              opacity: 1;
            }
          }

          @keyframes mi2Glow {
            0%, 100% {
              box-shadow: 0 0 20px rgba(252, 211, 77, 0.25);
            }
            50% {
              box-shadow: 0 0 36px rgba(252, 211, 77, 0.52);
            }
          }

          @media (max-width: 1024px) {
            .mi2-opportunity-layout,
            .mi2-growth {
              grid-template-columns: 1fr;
            }

            .mi2-insight-grid,
            .mi2-trend-row,
            .mi2-pain-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .mi2-persona-grid {
              grid-template-columns: 1fr;
            }

            .mi2-pain-card-center {
              width: min(100%, calc(50% - 13px));
            }
          }

          @media (max-width: 720px) {
            .mi2-shell {
              width: min(100% - 28px, 1120px);
            }

            .mi2-page {
              padding: 40px 0 52px;
            }

            .mi2-block,
            .mi2-growth,
            .mi2-pain {
              padding: 22px;
              border-radius: 1.6rem;
            }

            .mi2-hero h1 {
              font-size: 40px;
            }

            .mi2-insight-grid,
            .mi2-trend-row,
            .mi2-pain-grid,
            .mi2-solution-card {
              grid-template-columns: 1fr;
            }

            .mi2-pain-card-center {
              width: 100%;
            }

            .mi2-dotted-line {
              display: none;
            }

            .mi2-pain-card {
              min-height: auto;
              padding: 20px;
              border-radius: 18px;
            }

            .mi2-pain-icon {
              width: 62px;
              height: 62px;
            }

            .mi2-pain-copy h3 {
              font-size: 21px;
            }

            .mi2-final-cta {
              padding: 30px 20px;
              border-radius: 1.6rem;
            }

            .mi2-final-cta h2 {
              font-size: 24px;
              line-height: 1.2;
            }

            .mi2-cta-button {
              margin-top: 20px;
              padding: 11px 18px;
              font-size: 13.5px;
            }
          }
        `}</style>
      </section>
    </div>
  );
}