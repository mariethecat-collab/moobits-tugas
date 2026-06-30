import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  FlaskConical,
  Gift,
  MessageCircleHeart,
  BarChart3,
  BadgeCheck,
  MapPinned,
  Rocket,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function OurJourney() {
  const { lang } = useLang();

  const copy = {
    id: {
      back: "Kembali ke About",
      eyebrow: "Our Journey",
      title: "Innovation Journey & Transformation Roadmap",
      sub: "Perjalanan Moobits dimulai dari satu masalah sederhana: banyak camilan lokal terasa enak, tetapi belum tentu lebih sehat dan transparan. Dari insight itu, Moobits berkembang menjadi konsep healthier dessert dengan bahan pilihan, pengalaman digital, dan roadmap pertumbuhan yang lebih terarah.",
      journeyTitle: "Innovation Journey",
      journeySub:
        "Lima tahap pengembangan ide Moobits dari peluang pasar sampai validasi kelayakan bisnis.",
      roadmapTitle: "Transformation Roadmap",
      roadmapSub:
        "Tahapan pertumbuhan Moobits untuk membangun fondasi, memperluas pasar, dan menyiapkan skala bisnis yang lebih besar.",
      ctaTitle: "Be part of Moobits' journey",
      ctaSub:
        "Ikuti perjalanan Moobits dalam menghadirkan sweet treats yang lebih mindful, transparan, dan tetap satisfying.",
      ctaButton: "Hubungi Moobits",
      stages: [
        {
          icon: Search,
          title: "Opportunity Identification",
          desc: 'Mengidentifikasi dilema “enak tapi kurang sehat” pada camilan lokal yang sering dikonsumsi sehari-hari.',
        },
        {
          icon: FlaskConical,
          title: "Opportunity Development",
          desc: "Mengembangkan konsep treats berbasis tepung ketan hitam dan tepung singkong dengan transparansi digital.",
        },
        {
          icon: Gift,
          title: "Value Proposition",
          desc: "Membangun proposisi nilai berupa mood-boosting snacks dengan QR-code traceability untuk nutrisi, sertifikasi halal, dan reward points.",
        },
        {
          icon: MessageCircleHeart,
          title: "Concept Validation",
          desc: "Melakukan prototype testing dan mengumpulkan feedback dari target consumer untuk memastikan produk relevan dengan kebutuhan pasar.",
        },
        {
          icon: BarChart3,
          title: "Business Case Analysis",
          desc: "Memvalidasi kelayakan bisnis Moobits melalui model B2C, potensi permintaan, biaya, dan peluang pertumbuhan.",
        },
      ],
      phases: [
        {
          icon: BadgeCheck,
          phase: "Phase 1",
          period: "Month 1–6",
          title: "Foundation Building",
          progress: "25%",
          desc: "PIRT/BPOM licensing, Halal MUI certification, dan membangun customer base awal di Jakarta.",
        },
        {
          icon: MapPinned,
          phase: "Phase 2",
          period: "Month 7–18",
          title: "Market Growth",
          progress: "60%",
          desc: "Ekspansi ke kota besar lain, pengembangan varian rasa baru, serta kolaborasi brand dan creator.",
        },
        {
          icon: Rocket,
          phase: "Phase 3",
          period: "Month 19–36",
          title: "Scale-Up & Diversification",
          progress: "100%",
          desc: "Pengembangan franchise model, diversifikasi lini produk, dan kemitraan distribusi yang lebih luas.",
        },
      ],
    },

    en: {
      back: "Back to About",
      eyebrow: "Our Journey",
      title: "Innovation Journey & Transformation Roadmap",
      sub: "Moobits started from a simple problem: many local snacks taste good, but are not always healthier or transparent. From that insight, Moobits grew into a healthier dessert concept with better ingredients, digital transparency, and a clearer growth roadmap.",
      journeyTitle: "Innovation Journey",
      journeySub:
        "Five development stages that shape Moobits from market opportunity to business feasibility validation.",
      roadmapTitle: "Transformation Roadmap",
      roadmapSub:
        "A growth roadmap designed to build foundation, expand the market, and prepare Moobits for larger business scale.",
      ctaTitle: "Be part of Moobits' journey",
      ctaSub:
        "Join Moobits as we create sweet treats that feel more mindful, transparent, and still deeply satisfying.",
      ctaButton: "Contact Moobits",
      stages: [
        {
          icon: Search,
          title: "Opportunity Identification",
          desc: 'Identifying the “tasty but not healthy” dilemma in everyday local snacks.',
        },
        {
          icon: FlaskConical,
          title: "Opportunity Development",
          desc: "Formulating black sticky rice and cassava flour-based treats with digital transparency.",
        },
        {
          icon: Gift,
          title: "Value Proposition",
          desc: "Mood-boosting snacks with QR-code traceability for nutrition, halal certification, and reward points.",
        },
        {
          icon: MessageCircleHeart,
          title: "Concept Validation",
          desc: "Prototype testing and feedback collection from target consumers to confirm market relevance.",
        },
        {
          icon: BarChart3,
          title: "Business Case Analysis",
          desc: "Validating Moobits’ business feasibility through the B2C model, demand potential, cost structure, and growth opportunity.",
        },
      ],
      phases: [
        {
          icon: BadgeCheck,
          phase: "Phase 1",
          period: "Month 1–6",
          title: "Foundation Building",
          progress: "25%",
          desc: "PIRT/BPOM licensing, Halal MUI certification, and building the initial customer base in Jakarta.",
        },
        {
          icon: MapPinned,
          phase: "Phase 2",
          period: "Month 7–18",
          title: "Market Growth",
          progress: "60%",
          desc: "Expansion to other major cities, new flavor variants, and brand or creator collaborations.",
        },
        {
          icon: Rocket,
          phase: "Phase 3",
          period: "Month 19–36",
          title: "Scale-Up & Diversification",
          progress: "100%",
          desc: "Franchise model, product line diversification, and wider distribution partnerships.",
        },
      ],
    },
  };

  const text = copy[lang] || copy.en;

  return (
    <div data-testid="page-our-journey" className="fade-up bg-[#FDFBF7]">
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full bg-[#FCD34D]/20 blur-3xl" />
          <div className="absolute bottom-10 -left-28 h-[360px] w-[360px] rounded-full bg-[#8D5B4C]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1216px] px-6 sm:px-8 lg:px-10">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#525252] transition-colors hover:text-[#8D5B4C]"
          >
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <div className="mt-14 max-w-[820px] text-left">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8D5B4C]">
              <span className="h-1 w-6 rounded-full bg-[#8D5B4C]" />
              {text.eyebrow}
            </div>

            <h1 className="mt-6 max-w-[820px] font-display text-5xl font-bold leading-[0.98] tracking-[-0.045em] text-[#121212] sm:text-6xl lg:text-[68px]">
              {text.title}
            </h1>

            <p className="mt-6 max-w-[760px] text-[16px] leading-[1.85] text-[#525252] sm:text-[17px]">
              {text.sub}
            </p>
          </div>

          {/* Innovation Journey */}
          <div className="mt-16">
            <div className="max-w-2xl">
              <div className="inline-flex rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8D5B4C] ring-1 ring-black/5">
                Section 01
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#121212] sm:text-4xl">
                {text.journeyTitle}
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-[#525252]">
                {text.journeySub}
              </p>
            </div>

            <div className="relative mt-10">
              <div className="absolute left-6 top-0 hidden h-full w-px bg-black/10 lg:block" />

              <div className="grid grid-cols-1 gap-5">
                {text.stages.map((stage, index) => {
                  const Icon = stage.icon;

                  return (
                    <article
                      key={stage.title}
                      className="group relative rounded-[2rem] bg-white p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-42px_rgba(141,91,76,0.55)] sm:p-7 lg:ml-16"
                    >
                      <div className="absolute -left-[4.35rem] top-7 hidden h-12 w-12 items-center justify-center rounded-2xl bg-[#FCD34D] text-[#121212] ring-8 ring-[#FDFBF7] lg:flex">
                        <span className="font-display text-sm font-bold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#8D5B4C]/10 text-[#8D5B4C] transition-colors group-hover:bg-[#FCD34D]/40 group-hover:text-[#121212]">
                          <Icon size={24} strokeWidth={2.2} />
                        </div>

                        <div>
                          <div className="mb-2 inline-flex rounded-full bg-[#FDFBF7] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8D5B4C] ring-1 ring-black/5">
                            Stage {String(index + 1).padStart(2, "0")}
                          </div>

                          <h3 className="font-display text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
                            {stage.title}
                          </h3>

                          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-[#525252] sm:text-[15.5px]">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Transformation Roadmap */}
          <div className="mt-20">
            <div className="max-w-2xl">
              <div className="inline-flex rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8D5B4C] ring-1 ring-black/5">
                Section 02
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#121212] sm:text-4xl">
                {text.roadmapTitle}
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-[#525252]">
                {text.roadmapSub}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {text.phases.map((phase) => {
                const Icon = phase.icon;

                return (
                  <article
                    key={phase.phase}
                    className="relative overflow-hidden rounded-[2rem] bg-white p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-42px_rgba(141,91,76,0.55)] sm:p-7"
                  >
                    <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#FCD34D]/20 blur-2xl" />

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCD34D]/30 text-[#121212]">
                          <Icon size={24} strokeWidth={2.2} />
                        </div>

                        <div className="rounded-full bg-[#121212] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                          {phase.period}
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8D5B4C]">
                          {phase.phase}
                        </div>

                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#121212]">
                          {phase.title}
                        </h3>

                        <p className="mt-3 text-[14.5px] leading-relaxed text-[#525252]">
                          {phase.desc}
                        </p>
                      </div>

                      <div className="mt-7">
                        <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#8D5B4C]">
                          <span>Progress</span>
                          <span>{phase.progress}</span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-[#FDFBF7] ring-1 ring-black/5">
                          <div
                            className="h-full rounded-full bg-[#FCD34D]"
                            style={{ width: phase.progress }}
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 overflow-hidden rounded-[2.5rem] bg-[#121212] p-8 text-center text-white sm:p-10 lg:p-12">
            <div className="mx-auto max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
                {text.ctaTitle}
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
                {text.ctaSub}
              </p>

              <Link
                to="/faq"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FCD34D] px-6 py-3.5 text-[15px] font-semibold text-[#121212] transition-all hover:bg-white active:scale-[0.97]"
              >
                {text.ctaButton}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}