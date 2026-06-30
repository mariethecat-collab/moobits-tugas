import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

export default function OurTeam() {
    const { lang } = useLang();

    const text = {
        id: {
            eyebrow: "Our Team",
            title: "Tim di Balik Setiap Gigitan Moobits",
            sub: "Kenalan dengan orang-orang yang membangun Moobits dari dapur, strategi, operasional, branding, hingga pengalaman digital.",
            back: "Kembali ke About",
            closingTitle: "Meet the People Behind Every Mood-Boosting Bite",
            closingBody:
                "Di balik setiap cookies, bolu, dan brownies Moobits, ada tim yang bekerja bersama untuk menjaga rasa, kualitas, visual brand, sistem order, dan pengalaman customer. Setiap peran saling melengkapi agar Moobits bisa terus tumbuh sebagai homemade sweet treats yang hangat, playful, dan dekat dengan keseharian customer.",
            viewOrder: "Cari & Pesan",
            roles: {
                ceo: "Memimpin arah bisnis, menjaga visi brand, dan memastikan setiap keputusan Moobits tetap sejalan dengan tujuan pertumbuhan jangka panjang.",
                cio: "Mengelola informasi bisnis, data, dan kebutuhan sistem digital agar proses internal Moobits berjalan lebih rapi dan terstruktur.",
                coo: "Bertanggung jawab pada operasional harian, alur produksi, kualitas produk, dan kelancaran pemenuhan pesanan customer.",
                cfo: "Mengatur keuangan, budgeting, pencatatan biaya, dan strategi harga agar bisnis tetap sehat dan berkelanjutan.",
                cmo: "Mengembangkan strategi marketing, branding, konten, dan komunikasi agar Moobits mudah dikenali dan dekat dengan customer.",
                cto: "Mendorong transformasi digital, pengembangan website, dan pemanfaatan teknologi untuk mendukung pengalaman order yang lebih modern.",
            },
        },
        en: {
            eyebrow: "Our Team",
            title: "The Team Behind Every Moobits Bite",
            sub: "Meet the people who build Moobits through kitchen operations, business strategy, branding, finance, and digital experience.",
            back: "Back to About",
            closingTitle: "Meet the People Behind Every Mood-Boosting Bite",
            closingBody:
                "Behind every Moobits cookie, bolu, and brownie is a team working together to maintain flavor, quality, brand visuals, order systems, and customer experience. Each role supports one another so Moobits can continue growing as a warm, playful, and everyday homemade sweet treats brand.",
            viewOrder: "Find Us & Order",
            roles: {
                ceo: "Leads the business direction, protects the brand vision, and ensures every decision supports Moobits’ long-term growth.",
                cio: "Manages business information, data, and digital system needs to keep Moobits’ internal process structured and organized.",
                coo: "Oversees daily operations, production flow, product quality, and smooth order fulfillment for customers.",
                cfo: "Handles finance, budgeting, cost tracking, and pricing strategy to keep the business healthy and sustainable.",
                cmo: "Builds marketing, branding, content, and communication strategies so Moobits stays recognizable and close to customers.",
                cto: "Drives digital transformation, website development, and technology use to support a more modern ordering experience.",
            },
        },
    };

    const copy = text[lang] || text.en;

    const teamMembers = [
        {
            name: "Rafidah Gadina Hafshoh",
            position: "Chief Executive Officer",
            shortPosition: "CEO",
            photo: "/assets/team/Rafidah.png",
            description: copy.roles.ceo,
        },
        {
            name: "Nayla Ramandhani",
            position: "Chief Information Officer",
            shortPosition: "CIO",
            photo: "/assets/team/Nayla.png",
            description: copy.roles.cio,
        },
        {
            name: "Marisha Ulfa",
            position: "Chief Operating Officer",
            shortPosition: "COO",
            photo: "/assets/team/Marisha.png",
            description: copy.roles.coo,
        },
        {
            name: "Naila Syabilla",
            position: "Chief Financial Officer",
            shortPosition: "CFO",
            photo: "/assets/team/Naila.png",
            description: copy.roles.cfo,
        },
        {
            name: "Bella Rahma Putri",
            position: "Chief Marketing Officer",
            shortPosition: "CMO",
            photo: "/assets/team/Bella.png",
            description: copy.roles.cmo,
        },
        {
            name: "Nisah Awalia",
            position: "Chief Technology Officer",
            shortPosition: "CTO",
            photo: "/assets/team/Nisah.png",
            description: copy.roles.cto,
        },
    ];

    return (
        <div data-testid="page-our-team" className="fade-up">
            <section className="relative overflow-hidden bg-white">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#8D5B4C]/10 blur-3xl" />
                    <div className="absolute top-1/3 -left-20 h-[360px] w-[360px] rounded-full bg-[#FCD34D]/15 blur-3xl" />
                </div>

                <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-12 md:pt-20 pb-12">
                    <Link
                        to="/about"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#525252] hover:text-[#8D5B4C] transition-colors"
                    >
                        <ArrowLeft size={16} />
                        {copy.back}
                    </Link>

                    <div className="mt-8 max-w-3xl">
                        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8D5B4C]">
                            <span className="h-1 w-6 rounded-full bg-[#8D5B4C]" />
                            {copy.eyebrow}
                        </div>

                        <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#121212]">
                            {copy.title}
                        </h1>

                        <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-[#525252]">
                            {copy.sub}
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-6 sm:px-10 lg:px-20 py-14 bg-[#FDFBF7]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teamMembers.map((member) => (
                            <article
                                key={member.shortPosition}
                                className="group bg-white border border-black/5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="aspect-square w-full overflow-hidden bg-[#FDFBF7]">
                                    <img
                                        src={member.photo}
                                        alt={`${member.name} - ${member.position}`}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-6">
                                    <div className="mb-4 inline-flex items-center rounded-full bg-[#FCD34D]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8D5B4C]">
                                        {member.shortPosition}
                                    </div>

                                    <h2 className="font-display text-2xl font-bold text-[#121212] leading-tight">
                                        {member.name}
                                    </h2>

                                    <p className="mt-2 text-sm font-semibold text-[#8D5B4C]">
                                        {member.position}
                                    </p>

                                    <p className="mt-4 text-[14.5px] leading-7 text-[#525252]">
                                        {member.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 rounded-[2rem] bg-[#121212] px-7 py-9 sm:px-10 sm:py-12 text-center">
                        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                            {copy.closingTitle}
                        </h2>

                        <p className="mt-5 mx-auto max-w-3xl text-white/75 leading-8">
                            {copy.closingBody}
                        </p>

                        <Link
                            to="/order-guide"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FCD34D] px-7 py-3.5 text-[15px] font-semibold text-[#121212] hover:bg-white active:scale-[0.97] transition-all"
                        >
                            {copy.viewOrder}
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}