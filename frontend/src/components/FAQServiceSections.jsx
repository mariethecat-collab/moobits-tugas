import { useEffect } from "react";
import { useLang } from "../i18n/LanguageContext";

export default function FaqServiceSections() {
  const { lang } = useLang();

  const copy = {
    id: {
      marketingEyebrow: "Marketing, Sales & Delivery",
      marketingTitle: "Dari pertama lihat sampai pesanan sampai.",
      marketingSub:
        "Moobits ingin proses order terasa mudah, hangat, dan jelas. Dari lihat menu, pilih produk, sampai menerima sweet treats di tangan, semuanya dibuat supaya customer merasa aman dan nyaman.",

      discoverTitle: "Discover",
      discoverDesc:
        "Customer menemukan Moobits lewat konten social media, katalog produk, rekomendasi teman, dan platform order.",
      orderTitle: "Order",
      orderDesc:
        "Customer bisa memilih menu favorit dan melakukan order lewat WhatsApp atau channel pemesanan yang tersedia.",
      deliveryTitle: "Delivery",
      deliveryDesc:
        "Pesanan diproses dengan rapi, dikemas aman, lalu dikirim agar produk tetap sampai dalam kondisi terbaik.",

      afterEyebrow: "After-Sales Services",
      afterTitle: "Ada kendala? Moobits bantu beresin.",
      afterSub:
        "Kami peduli dengan pengalaman customer setelah pesanan diterima. Kalau ada masalah, ceritakan ke kami supaya tim Moobits bisa bantu mencari solusi terbaik.",

      formTitle: "Complaint & Feedback Form",
      formSub: "Ceritakan kendala pesanan kamu supaya kami bisa bantu lebih cepat.",
      name: "Nama",
      email: "Email",
      orderNumber: "Nomor Order",
      issueCategory: "Kategori Masalah",
      selectIssue: "Pilih masalah",
      wrongItem: "Produk Salah",
      melted: "Meleleh / Rusak",
      lateDelivery: "Pengiriman Terlambat",
      other: "Lainnya",
      rating: "Rating",
      message: "Pesan",
      submit: "Kirim Feedback",
      thankTitle: "Makasih sudah cerita!",
      thankDesc:
        "Feedback kamu sudah kami terima. Tim Moobits akan review dan bantu cari solusi terbaik secepatnya.",

      policyTitle: "Warranty & Guarantee Policy",
      policySub: "Ikuti alur ini supaya kendala kamu bisa kami proses dengan jelas.",
      flow: [
        {
          icon: "!",
          title: "Report Issue",
          desc: "Laporkan kendala maksimal 24 jam setelah pesanan diterima.",
        },
        {
          icon: "📷",
          title: "Send Photo Evidence",
          desc: "Kirim foto atau video produk sebagai bukti kondisi pesanan.",
        },
        {
          icon: "🔎",
          title: "Team Reviews",
          desc: "Tim Moobits akan mengecek kendala dan menentukan solusi terbaik.",
        },
        {
          icon: "✨",
          title: "Resolution",
          desc: "Solusi bisa berupa refund, replacement, atau voucher kompensasi.",
        },
      ],

      recoveryTitle: "Service Recovery Options",
      recovery: [
        {
          icon: "↩",
          title: "Full Refund",
          desc: "Refund penuh tersedia untuk kendala terverifikasi yang tidak bisa diselesaikan dengan replacement.",
        },
        {
          icon: "🍪",
          title: "Free Replacement",
          desc: "Moobits dapat mengganti produk jika kendala sudah dikonfirmasi oleh tim kami.",
        },
        {
          icon: "🎟",
          title: "Voucher Compensation",
          desc: "Untuk kendala ringan, Moobits dapat memberikan voucher untuk order berikutnya.",
        },
      ],
    },

    en: {
      marketingEyebrow: "Marketing, Sales & Delivery",
      marketingTitle: "From first look to doorstep delivery.",
      marketingSub:
        "Moobits wants every order journey to feel easy, warm, and clear. From browsing the menu to receiving your sweet treats, every step is designed to make customers feel safe and cared for.",

      discoverTitle: "Discover",
      discoverDesc:
        "Customers find Moobits through social media content, product catalogs, friend recommendations, and ordering platforms.",
      orderTitle: "Order",
      orderDesc:
        "Customers can choose their favorite menu and place orders through WhatsApp or available ordering channels.",
      deliveryTitle: "Delivery",
      deliveryDesc:
        "Orders are prepared carefully, packed safely, and delivered to keep the products in their best possible condition.",

      afterEyebrow: "After-Sales Services",
      afterTitle: "Something went wrong? Moobits will help.",
      afterSub:
        "We care about the customer experience after the order arrives. If something goes wrong, tell us what happened so the Moobits team can help find the best solution.",

      formTitle: "Complaint & Feedback Form",
      formSub: "Tell us what happened so we can help you faster.",
      name: "Name",
      email: "Email",
      orderNumber: "Order Number",
      issueCategory: "Issue Category",
      selectIssue: "Select issue",
      wrongItem: "Wrong Item",
      melted: "Melted / Damaged",
      lateDelivery: "Late Delivery",
      other: "Other",
      rating: "Star Rating",
      message: "Message",
      submit: "Submit Feedback",
      thankTitle: "Thank you for sharing!",
      thankDesc:
        "Your feedback has been received. The Moobits team will review it and help find the best possible solution soon.",

      policyTitle: "Warranty & Guarantee Policy",
      policySub: "Follow these steps so we can process your issue clearly.",
      flow: [
        {
          icon: "!",
          title: "Report Issue",
          desc: "Report the issue within 24 hours after receiving your order.",
        },
        {
          icon: "📷",
          title: "Send Photo Evidence",
          desc: "Share clear photos or videos of the product condition.",
        },
        {
          icon: "🔎",
          title: "Team Reviews",
          desc: "The Moobits team checks the issue and confirms the best solution.",
        },
        {
          icon: "✨",
          title: "Resolution",
          desc: "Get a refund, replacement, or compensation voucher.",
        },
      ],

      recoveryTitle: "Service Recovery Options",
      recovery: [
        {
          icon: "↩",
          title: "Full Refund",
          desc: "Available for verified issues that cannot be solved through replacement.",
        },
        {
          icon: "🍪",
          title: "Free Replacement",
          desc: "Moobits can replace the affected product once the issue is confirmed by our team.",
        },
        {
          icon: "🎟",
          title: "Voucher Compensation",
          desc: "For smaller issues, Moobits may offer a voucher for your next order.",
        },
      ],
    },
  };

  const text = copy[lang] || copy.en;

  useEffect(() => {
    const root = document.querySelector("#moobits-faq-services");
    if (!root) return;

    const stars = root.querySelectorAll(".afs-star");
    const ratingInput = root.querySelector("#afs-rating-value");
    const form = root.querySelector("#afs-feedback-form");
    const thankYou = root.querySelector(".afs-thankyou");

    const handleStarClick = (event) => {
      const value = Number(event.currentTarget.dataset.rating);
      if (ratingInput) ratingInput.value = value;

      stars.forEach((item) => {
        const itemValue = Number(item.dataset.rating);
        const active = itemValue <= value;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", active ? "true" : "false");
      });
    };

    const handleSubmit = (event) => {
      event.preventDefault();
      form.classList.add("is-hidden");
      thankYou.classList.add("is-visible");
    };

    stars.forEach((star) => {
      star.addEventListener("click", handleStarClick);
    });

    if (form && thankYou) {
      form.addEventListener("submit", handleSubmit);
    }

    return () => {
      stars.forEach((star) => {
        star.removeEventListener("click", handleStarClick);
      });

      if (form) {
        form.removeEventListener("submit", handleSubmit);
      }
    };
  }, [lang]);

  return (
    <section id="moobits-faq-services" className="afs-section">
      {/* Marketing, Sales & Delivery */}
      <section className="afs-block afs-msd">
        <div className="afs-heading">
          <span className="afs-eyebrow">{text.marketingEyebrow}</span>
          <h2>{text.marketingTitle}</h2>
          <p>{text.marketingSub}</p>
        </div>

        <div className="afs-msd-grid">
          <article className="afs-mini-card">
            <div className="afs-mini-icon">📱</div>
            <h3>{text.discoverTitle}</h3>
            <p>{text.discoverDesc}</p>
          </article>

          <article className="afs-mini-card">
            <div className="afs-mini-icon">🛒</div>
            <h3>{text.orderTitle}</h3>
            <p>{text.orderDesc}</p>
          </article>

          <article className="afs-mini-card">
            <div className="afs-mini-icon">🛵</div>
            <h3>{text.deliveryTitle}</h3>
            <p>{text.deliveryDesc}</p>
          </article>
        </div>
      </section>

      {/* After-Sales Services */}
      <section className="afs-block afs-after-sales">
        <div className="afs-heading">
          <span className="afs-eyebrow">{text.afterEyebrow}</span>
          <h2>{text.afterTitle}</h2>
          <p>{text.afterSub}</p>
        </div>

        <div className="afs-main-grid">
          {/* Complaint & Feedback Form */}
          <div className="afs-card afs-form-card">
            <div className="afs-card-head">
              <span>01</span>
              <div>
                <h3>{text.formTitle}</h3>
                <p>{text.formSub}</p>
              </div>
            </div>

            <form id="afs-feedback-form" className="afs-form">
              <div className="afs-form-row">
                <label>
                  {text.name}
                  <input type="text" name="name" placeholder={text.name} required />
                </label>

                <label>
                  {text.email}
                  <input type="email" name="email" placeholder="your@email.com" required />
                </label>
              </div>

              <div className="afs-form-row">
                <label>
                  {text.orderNumber}
                  <input
                    type="text"
                    name="orderNumber"
                    placeholder="e.g. MBT-1024"
                    required
                  />
                </label>

                <label>
                  {text.issueCategory}
                  <select name="issueCategory" required defaultValue="">
                    <option value="" disabled>
                      {text.selectIssue}
                    </option>
                    <option value="Wrong Item">{text.wrongItem}</option>
                    <option value="Melted / Damaged">{text.melted}</option>
                    <option value="Late Delivery">{text.lateDelivery}</option>
                    <option value="Other">{text.other}</option>
                  </select>
                </label>
              </div>

              <div className="afs-rating-wrap">
                <span>{text.rating}</span>
                <div className="afs-stars" role="group" aria-label={text.rating}>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      className="afs-star"
                      data-rating={rating}
                      aria-label={`${rating} star`}
                      aria-pressed="false"
                    >
                      ★
                    </button>
                  ))}
                </div>
                <input id="afs-rating-value" type="hidden" name="rating" value="" readOnly />
              </div>

              <label>
                {text.message}
                <textarea
                  name="message"
                  rows="4"
                  placeholder={lang === "id" ? "Ceritakan detail kendalanya..." : "Tell us the details..."}
                  required
                />
              </label>

              <button type="submit" className="afs-submit-btn">
                {text.submit}
              </button>
            </form>

            <div className="afs-thankyou" aria-live="polite">
              <div>🍪</div>
              <h3>{text.thankTitle}</h3>
              <p>{text.thankDesc}</p>
            </div>
          </div>

          {/* Warranty & Guarantee Policy */}
          <div className="afs-card afs-flow-card">
            <div className="afs-card-head">
              <span>02</span>
              <div>
                <h3>{text.policyTitle}</h3>
                <p>{text.policySub}</p>
              </div>
            </div>

            <div className="afs-flow">
              {text.flow.map((item, index) => (
                <article className="afs-flow-step" key={item.title}>
                  <div className="afs-flow-icon">{item.icon}</div>

                  <div>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Service Recovery Cards */}
        <div className="afs-recovery">
          <div className="afs-section-title">
            <span>03</span>
            <h3>{text.recoveryTitle}</h3>
          </div>

          <div className="afs-recovery-grid">
            {text.recovery.map((item) => (
              <article className="afs-recovery-card" key={item.title}>
                <div className="afs-recovery-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        #moobits-faq-services {
          --afs-black: #121212;
          --afs-brown: #8D5B4C;
          --afs-yellow: #FCD34D;
          --afs-cream: #FDFBF7;
          --afs-muted: #525252;
          --afs-border: rgba(0, 0, 0, 0.06);

          color: var(--afs-black);
        }

        #moobits-faq-services * {
          box-sizing: border-box;
        }

        #moobits-faq-services .afs-block {
          position: relative;
          overflow: hidden;
          padding: 56px 24px;
        }

        #moobits-faq-services .afs-block::before {
          content: "";
          position: absolute;
          top: -160px;
          right: -160px;
          width: 360px;
          height: 360px;
          border-radius: 999px;
          background: rgba(252, 211, 77, 0.13);
          filter: blur(42px);
          pointer-events: none;
        }

        #moobits-faq-services .afs-msd {
          background: #ffffff;
        }

        #moobits-faq-services .afs-after-sales {
          background: var(--afs-cream);
        }

        #moobits-faq-services .afs-heading,
        #moobits-faq-services .afs-main-grid,
        #moobits-faq-services .afs-msd-grid,
        #moobits-faq-services .afs-recovery {
          width: min(100%, 1120px);
          margin-left: auto;
          margin-right: auto;
          position: relative;
          z-index: 1;
        }

        #moobits-faq-services .afs-heading {
          max-width: 760px;
          margin-bottom: 30px;
        }

        #moobits-faq-services .afs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--afs-brown);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        #moobits-faq-services .afs-eyebrow::before {
          content: "";
          width: 26px;
          height: 4px;
          border-radius: 999px;
          background: var(--afs-brown);
        }

        #moobits-faq-services h2,
        #moobits-faq-services h3,
        #moobits-faq-services h4 {
          margin: 0;
          font-family: "Outfit", "Plus Jakarta Sans", sans-serif;
          letter-spacing: -0.025em;
          color: var(--afs-black);
        }

        #moobits-faq-services .afs-heading h2 {
          margin-top: 14px;
          font-size: clamp(32px, 5vw, 52px);
          line-height: 1.06;
          font-weight: 800;
        }

        #moobits-faq-services .afs-heading p {
          margin: 16px 0 0;
          color: var(--afs-muted);
          font-size: 16px;
          line-height: 1.8;
        }

        #moobits-faq-services .afs-msd-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        #moobits-faq-services .afs-mini-card,
        #moobits-faq-services .afs-card,
        #moobits-faq-services .afs-recovery-card {
          border: 1px solid var(--afs-border);
          background: #ffffff;
          border-radius: 1.8rem;
          box-shadow: 0 18px 44px -38px rgba(141, 91, 76, 0.35);
          transition: transform 0.28s ease, box-shadow 0.28s ease, background 0.28s ease;
        }

        #moobits-faq-services .afs-mini-card {
          padding: 24px;
        }

        #moobits-faq-services .afs-mini-card:hover,
        #moobits-faq-services .afs-card:hover,
        #moobits-faq-services .afs-recovery-card:hover {
          transform: translateY(-6px);
          background: #fffaf0;
          box-shadow: 0 26px 56px -42px rgba(141, 91, 76, 0.55);
        }

        #moobits-faq-services .afs-mini-icon,
        #moobits-faq-services .afs-flow-icon,
        #moobits-faq-services .afs-recovery-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: 1.2rem;
          background: rgba(252, 211, 77, 0.24);
          color: var(--afs-brown);
          font-size: 22px;
          font-weight: 900;
          margin-bottom: 18px;
        }

        #moobits-faq-services .afs-mini-card h3 {
          font-size: 23px;
          font-weight: 800;
        }

        #moobits-faq-services .afs-mini-card p,
        #moobits-faq-services .afs-card-head p,
        #moobits-faq-services .afs-flow-step p,
        #moobits-faq-services .afs-recovery-card p {
          color: var(--afs-muted);
          line-height: 1.7;
        }

        #moobits-faq-services .afs-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
          gap: 22px;
          align-items: start;
        }

        #moobits-faq-services .afs-card {
          padding: 26px;
        }

        #moobits-faq-services .afs-card-head {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          margin-bottom: 22px;
        }

        #moobits-faq-services .afs-card-head > span,
        #moobits-faq-services .afs-section-title span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          height: 30px;
          border-radius: 999px;
          background: var(--afs-yellow);
          color: var(--afs-black);
          font-size: 12px;
          font-weight: 900;
        }

        #moobits-faq-services .afs-card-head h3,
        #moobits-faq-services .afs-section-title h3 {
          font-size: 27px;
          line-height: 1.1;
          font-weight: 800;
        }

        #moobits-faq-services .afs-card-head p {
          margin: 8px 0 0;
          font-size: 14.5px;
        }

        #moobits-faq-services .afs-form {
          display: grid;
          gap: 16px;
        }

        #moobits-faq-services .afs-form.is-hidden {
          display: none;
        }

        #moobits-faq-services .afs-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        #moobits-faq-services label,
        #moobits-faq-services .afs-rating-wrap > span {
          display: grid;
          gap: 8px;
          color: var(--afs-black);
          font-size: 13.5px;
          font-weight: 800;
        }

        #moobits-faq-services input,
        #moobits-faq-services select,
        #moobits-faq-services textarea {
          width: 100%;
          border: 1px solid rgba(0, 0, 0, 0.09);
          border-radius: 1rem;
          background: #ffffff;
          padding: 13px 14px;
          color: var(--afs-black);
          font: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        #moobits-faq-services input:focus,
        #moobits-faq-services select:focus,
        #moobits-faq-services textarea:focus {
          border-color: var(--afs-brown);
          box-shadow: 0 0 0 4px rgba(141, 91, 76, 0.1);
        }

        #moobits-faq-services textarea {
          resize: vertical;
        }

        #moobits-faq-services .afs-stars {
          display: flex;
          gap: 6px;
        }

        #moobits-faq-services .afs-star {
          border: 0;
          background: transparent;
          color: rgba(18, 18, 18, 0.22);
          cursor: pointer;
          font-size: 26px;
          line-height: 1;
          padding: 0;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        #moobits-faq-services .afs-star:hover,
        #moobits-faq-services .afs-star.is-active {
          color: var(--afs-yellow);
          transform: scale(1.08);
        }

        #moobits-faq-services .afs-submit-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          border: 0;
          border-radius: 999px;
          background: var(--afs-yellow);
          color: var(--afs-black);
          padding: 14px 20px;
          font: inherit;
          font-weight: 900;
          cursor: pointer;
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
        }

        #moobits-faq-services .afs-submit-btn:hover {
          transform: translateY(-2px);
          background: var(--afs-black);
          color: #ffffff;
        }

        #moobits-faq-services .afs-thankyou {
          display: none;
          text-align: center;
          padding: 34px 20px;
          border-radius: 1.5rem;
          background: #ffffff;
          border: 1px solid var(--afs-border);
        }

        #moobits-faq-services .afs-thankyou.is-visible {
          display: block;
        }

        #moobits-faq-services .afs-thankyou div {
          font-size: 44px;
          margin-bottom: 12px;
        }

        #moobits-faq-services .afs-thankyou h3 {
          font-size: 28px;
        }

        #moobits-faq-services .afs-thankyou p {
          max-width: 440px;
          margin: 12px auto 0;
          color: var(--afs-muted);
          line-height: 1.7;
        }

        #moobits-faq-services .afs-flow {
          display: grid;
          gap: 14px;
        }

        #moobits-faq-services .afs-flow-step {
          display: grid;
          grid-template-columns: 58px 1fr;
          gap: 14px;
          align-items: start;
          padding: 16px;
          border-radius: 1.4rem;
          background: #ffffff;
          border: 1px solid var(--afs-border);
        }

        #moobits-faq-services .afs-flow-icon {
          margin-bottom: 0;
        }

        #moobits-faq-services .afs-flow-step span {
          color: var(--afs-brown);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.14em;
        }

        #moobits-faq-services .afs-flow-step h4 {
          margin-top: 4px;
          font-size: 18px;
        }

        #moobits-faq-services .afs-flow-step p {
          margin: 6px 0 0;
          font-size: 14px;
        }

        #moobits-faq-services .afs-recovery {
          margin-top: 24px;
        }

        #moobits-faq-services .afs-section-title {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }

        #moobits-faq-services .afs-recovery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        #moobits-faq-services .afs-recovery-card {
          padding: 24px;
        }

        #moobits-faq-services .afs-recovery-card h4 {
          font-size: 22px;
          font-weight: 800;
        }

        #moobits-faq-services .afs-recovery-card p {
          margin: 10px 0 0;
          font-size: 14.5px;
        }

        @media (max-width: 980px) {
          #moobits-faq-services .afs-msd-grid,
          #moobits-faq-services .afs-main-grid,
          #moobits-faq-services .afs-recovery-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          #moobits-faq-services .afs-block {
            padding: 46px 16px;
          }

          #moobits-faq-services .afs-form-row {
            grid-template-columns: 1fr;
          }

          #moobits-faq-services .afs-card {
            padding: 20px;
            border-radius: 1.5rem;
          }

          #moobits-faq-services .afs-card-head {
            flex-direction: column;
          }

          #moobits-faq-services .afs-heading h2 {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}