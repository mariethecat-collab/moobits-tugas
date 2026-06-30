import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../components/ui/accordion";
import { useLang } from "../i18n/LanguageContext";
import { buildGenericWa } from "../data/products";
import FAQServiceSections from "../components/FAQServiceSections";

export default function FAQ() {
  const { lang } = useLang();

  const faqCopy = {
    id: {
      eyebrow: "FAQ",
      title: "Pertanyaan yang sering ditanya",
      sub: "Semua yang perlu kamu tahu sebelum order Moobits.",
      stillCurious: "Masih penasaran?",
      askAdmin: "Tanya langsung ke admin Moobits.",
      waHelp: "Kami siap bantu kamu lewat WhatsApp.",
      orderNow: "Order Now",
      items: [
        [
          "Apakah Moobits ready stock?",
          "Beberapa produk tersedia ready stock, tetapi sebagian besar dibuat fresh by order agar kualitas, tekstur, dan rasa tetap terjaga saat sampai ke customer.",
        ],
        [
          "Apakah bisa order untuk hari yang sama?",
          "Bisa, selama slot produksi dan pengiriman masih tersedia. Untuk pesanan dalam jumlah banyak atau custom request, kami sarankan pre-order H-1.",
        ],
        [
          "Apa yang membuat Moobits lebih sehat?",
          "Moobits menggunakan bahan yang lebih baik, seperti tepung ketan hitam untuk brownies dan cakes, serta tepung singkong untuk cookies dan scoopable cookies. Produk juga menggunakan stevia dan zero-calorie sweetener tanpa pemanis buatan.",
        ],
        [
          "Apakah rasa Moobits tetap manis dan enak?",
          "Iya. Moobits tetap dirancang sebagai dessert yang rich, satisfying, dan homemade, tetapi dengan pendekatan bahan yang lebih mindful.",
        ],
        [
          "Apakah Moobits menggunakan pemanis buatan?",
          "Tidak. Moobits menggunakan stevia dan zero-calorie sweetener, tanpa pemanis buatan.",
        ],
        [
          "Apakah ada informasi nutrisi atau bahan produk?",
          "Moobits sedang mengembangkan pengalaman digital melalui QR code pada kemasan, sehingga customer bisa melihat informasi seperti bahan, nutrition facts, proses produksi, dan informasi produk lainnya.",
        ],
        [
          "Berapa lama produk Moobits bisa bertahan?",
          "Karena dibuat homemade dan fresh, produk sebaiknya dikonsumsi segera setelah diterima. Untuk penyimpanan lebih lama, simpan di wadah tertutup dan ikuti instruksi penyimpanan dari admin.",
        ],
        [
          "Apakah Moobits bisa dikirim ke luar Jabodetabek?",
          "Untuk saat ini, pengiriman utama Moobits masih difokuskan di area Jabodetabek agar kualitas produk tetap terjaga sampai ke customer.",
        ],
        [
          "Bagaimana kalau pesanan saya rusak, salah item, atau terlambat?",
          "Silakan laporkan kendala maksimal 24 jam setelah pesanan diterima melalui form feedback atau WhatsApp admin. Sertakan nomor order, detail masalah, dan foto atau video sebagai bukti.",
        ],
        [
          "Apakah Moobits menyediakan refund atau replacement?",
          "Ya, Moobits dapat memberikan solusi berupa refund, free replacement, atau voucher kompensasi sesuai hasil review tim terhadap kendala pesanan.",
        ],
      ],
    },

    en: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      sub: "Everything you need to know before ordering Moobits.",
      stillCurious: "Still curious?",
      askAdmin: "Ask Moobits admin directly.",
      waHelp: "We're ready to help via WhatsApp.",
      orderNow: "Order Now",
      items: [
        [
          "Is Moobits ready stock?",
          "Some products may be available as ready stock, but most Moobits products are freshly made by order to maintain quality, texture, and taste.",
        ],
        [
          "Can I order for the same day?",
          "Yes, as long as production and delivery slots are still available. For bulk orders or custom requests, we recommend pre-ordering one day in advance.",
        ],
        [
          "What makes Moobits healthier?",
          "Moobits uses better-for-you ingredients, such as black glutinous rice flour for brownies and cakes, and cassava flour for cookies and scoopable cookies. We also use stevia and zero-calorie sweetener with no artificial sweeteners.",
        ],
        [
          "Does Moobits still taste sweet and satisfying?",
          "Yes. Moobits is designed to remain rich, satisfying, and homemade while using a more mindful ingredient approach.",
        ],
        [
          "Does Moobits use artificial sweeteners?",
          "No. Moobits uses stevia and zero-calorie sweetener, with no artificial sweeteners.",
        ],
        [
          "Can I see product nutrition or ingredient information?",
          "Moobits is developing a QR-based digital experience on packaging so customers can access ingredients, nutrition facts, production videos, and other product information.",
        ],
        [
          "How long do Moobits products last?",
          "Because Moobits products are homemade and freshly made, they are best enjoyed soon after receiving them. For longer storage, keep them in a sealed container and follow the storage instructions from our admin.",
        ],
        [
          "Does Moobits deliver outside Jabodetabek?",
          "For now, Moobits delivery is mainly focused within the Jabodetabek area to help maintain product quality until it reaches the customer.",
        ],
        [
          "What should I do if my order is damaged, wrong, or late?",
          "Please report the issue within 24 hours after receiving your order through the feedback form or WhatsApp admin. Include your order number, issue details, and photo or video evidence.",
        ],
        [
          "Does Moobits offer refunds or replacements?",
          "Yes. Moobits may offer a refund, free replacement, or voucher compensation depending on the team’s review of the order issue.",
        ],
      ],
    },
  };

  const copy = faqCopy[lang] || faqCopy.en;

  return (
    <div data-testid="page-faq" className="fade-up">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-[#FCD34D]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 pt-12 md:pt-20 pb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8D5B4C]">
            <span className="h-1 w-6 rounded-full bg-[#8D5B4C]" />
            {copy.eyebrow}
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#121212]">
            {copy.title}
          </h1>

          <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-[#525252]">
            {copy.sub}
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Accordion
            type="single"
            collapsible
            className="w-full rounded-[2rem] bg-[#FDFBF7] ring-1 ring-black/5 overflow-hidden"
            data-testid="faq-accordion"
          >
            {copy.items.map(([q, a], i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-b border-black/5 last:border-0 px-5 sm:px-7"
              >
                <AccordionTrigger
                  data-testid={`faq-trigger-${i}`}
                  className="text-left text-[15.5px] sm:text-[16px] font-semibold text-[#121212] hover:no-underline py-5"
                >
                  {q}
                </AccordionTrigger>

                <AccordionContent className="text-[14.5px] leading-relaxed text-[#525252] pb-5">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 rounded-[2rem] bg-[#0A0A0A] text-white p-8 sm:p-10 text-center">
            <div className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#FCD34D]">
              {copy.stillCurious}
            </div>

            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold">
              {copy.askAdmin}
            </h2>

            <p className="mt-3 text-white/70 text-[14.5px]">
              {copy.waHelp}
            </p>

            <a
              href={buildGenericWa(lang)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="faq-wa-cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#121212] hover:bg-[#FCD34D] transition-colors"
            >
              {copy.orderNow}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <FAQServiceSections />
    </div>
  );
}