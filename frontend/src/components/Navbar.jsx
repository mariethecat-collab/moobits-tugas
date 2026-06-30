import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, ChevronDown } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { buildGenericWa, LOGO_URL } from "../data/products";
import { useCart } from "../cart/CartContext";

const NavItem = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    end={to === "/"}
    onClick={onClick}
    data-testid={`nav-link-${to.replace("/", "") || "home"}`}
    className={({ isActive }) =>
      `relative px-1 py-2 text-[15px] font-medium transition-colors duration-200 ${isActive ? "text-[#121212]" : "text-[#525252] hover:text-[#121212]"
      } group`
    }
  >
    {({ isActive }) => (
      <>
        {children}
        <span
          className={`pointer-events-none absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#FCD34D] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
            }`}
        />
      </>
    )}
  </NavLink>
);

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const { setIsOpen: setCartOpen, totals } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setAboutOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/75 backdrop-blur-xl border-b border-black/5"
        : "bg-white/40 backdrop-blur-md border-b border-transparent"
        }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 md:h-[72px] items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            data-testid="logo-link"
            className="flex items-center gap-2.5 group"
          >
            <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-black/5 bg-transperent flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img
                src={LOGO_URL}
                alt="Moobits"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-none">
              <div className="font-display text-[18px] font-bold tracking-tight text-[#121212]">
                Moobits
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#8D5B4C] mt-0.5">
                Sweet Treats
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
            <NavItem to="/">
              {lang === "id" ? "Beranda" : "Home"}
            </NavItem>

            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <Link
                to="/about"
                onClick={() => setAboutOpen(false)}
                className={`relative flex items-center gap-1 px-1 py-2 text-[15px] font-medium transition-colors duration-200 group ${location.pathname === "/about" ||
                  location.pathname === "/market-insight" ||
                  location.pathname === "/validation" ||
                  location.pathname === "/business-model" ||
                  location.pathname === "/performance" ||
                  location.pathname === "/our-team" ||
                  location.pathname === "/our-journey"
                  ? "text-[#121212]"
                  : "text-[#525252] hover:text-[#121212]"
                  }`}
              >
                {lang === "id" ? "Tentang" : "About"}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""
                    }`}
                />

                <span
                  className={`pointer-events-none absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[#FCD34D] transition-all duration-300 ${location.pathname === "/about" ||
                    location.pathname === "/market-insight" ||
                    location.pathname === "/validation" ||
                    location.pathname === "/business-model" ||
                    location.pathname === "/performance" ||
                    location.pathname === "/our-team" ||
                    location.pathname === "/our-journey"
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                    }`}
                />
              </Link>

              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-300 ${aboutOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
              >
                <div className="flex items-center gap-2 rounded-[1.5rem] border border-black/5 bg-white/95 px-3 py-3 shadow-[0_24px_70px_-36px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                  <Link
                    to="/market-insight"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {lang === "id" ? "Insight Pasar" : "Market Insight"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>

                  <Link
                    to="/validation"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {lang === "id" ? "Validasi" : "Validation"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>

                  <Link
                    to="/business-model"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {lang === "id" ? "Model Bisnis" : "Business Model"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>

                  <Link
                    to="/performance"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {lang === "id" ? "Performa" : "Performance"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>

                  <Link
                    to="/our-team"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {t.nav.ourTeam || "Our Team"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>

                  <Link
                    to="/our-journey"
                    className="group relative whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold text-[#525252] transition-all hover:bg-[#FDFBF7] hover:text-[#121212]"
                  >
                    {lang === "id" ? "Kisah Kami" : "Our Journey"}
                    <span className="pointer-events-none absolute left-4 right-4 bottom-1.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#FCD34D] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </Link>
                </div>
              </div>
            </div>

            <NavItem to="/products">
              {lang === "id" ? "Produk" : "Products"}
            </NavItem>
            <NavItem to="/order-guide">{t.nav.orderGuide}</NavItem>
            <NavItem to="/faq">{t.nav.faq}</NavItem>
            <NavItem to="/bulk-order">
              {lang === "id" ? "Pesanan Besar" : "Bulk Order"}
            </NavItem>
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              data-testid="navbar-cart-button"
              aria-label="Open order cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 ring-1 ring-black/10 text-[#121212] hover:bg-[#FCD34D] transition-colors"
            >
              <ShoppingBag size={16} />
              {totals.totalItems > 0 && (
                <span
                  data-testid="navbar-cart-count"
                  className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#9B2C2C] px-1 text-[10px] font-bold text-white ring-2 ring-white"
                >
                  {totals.totalItems}
                </span>
              )}
            </button>

            {/* Language toggle */}
            <button
              type="button"
              onClick={toggleLang}
              data-testid="language-toggle"
              aria-label="Toggle language"
              className="hidden sm:flex relative items-center rounded-full border border-black/10 bg-white/70 p-1 text-[12px] font-semibold overflow-hidden"
            >
              <span
                className={`absolute left-1 top-1 h-[26px] w-[36px] rounded-full bg-[#FCD34D] shadow-sm transition-transform duration-300 ease-out ${lang === "id" ? "translate-x-0" : "translate-x-[38px]"
                  }`}
              />

              <span
                className={`relative z-10 flex h-[26px] w-[36px] items-center justify-center rounded-full transition-colors duration-300 ${lang === "id" ? "text-[#121212]" : "text-[#525252]"
                  }`}
              >
                ID
              </span>

              <span
                className={`relative z-10 flex h-[26px] w-[36px] items-center justify-center rounded-full transition-colors duration-300 ${lang === "en" ? "text-[#121212]" : "text-[#525252]"
                  }`}
              >
                EN
              </span>
            </button>

            {/* Order CTA */}
            <a
              href={buildGenericWa(lang)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="navbar-order-cta"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FCD34D] px-4 lg:px-5 py-2.5 text-sm font-semibold text-[#121212] shadow-sm transition-all duration-200 hover:bg-[#121212] hover:text-white active:scale-[0.97]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#86A789] animate-pulse" />
              {t.nav.orderNow}
            </a>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              data-testid="mobile-menu-toggle"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-[#121212]"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden border-t border-black/5 transition-[max-height,opacity] duration-300 ease-out bg-white/95 backdrop-blur-xl ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <nav
          className="flex flex-col px-6 py-5 gap-1"
          data-testid="mobile-nav"
        >
          <Link
            to="/"
            data-testid="mobile-nav-link-home"
            className="py-3 text-[16px] font-medium text-[#121212] border-b border-black/5"
          >
            {lang === "id" ? "Beranda" : "Home"}
          </Link>

          <div className="border-b border-black/5 py-3">
            <Link
              to="/about"
              data-testid="mobile-nav-link-about"
              className="flex items-center justify-between text-[16px] font-medium text-[#121212]"
            >
              {lang === "id" ? "Tentang" : "About"}
              <ChevronDown size={15} />
            </Link>

            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to="/market-insight"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {lang === "id" ? "Insight Pasar" : "Market Insight"}
              </Link>

              <Link
                to="/validation"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {lang === "id" ? "Validasi" : "Validation"}
              </Link>

              <Link
                to="/business-model"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {lang === "id" ? "Model Bisnis" : "Business Model"}
              </Link>

              <Link
                to="/performance"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {lang === "id" ? "Performa" : "Performance"}
              </Link>

              <Link
                to="/our-team"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {t.nav.ourTeam || "Our Team"}
              </Link>

              <Link
                to="/our-journey"
                className="rounded-full bg-[#FDFBF7] px-3 py-2 text-[13px] font-semibold text-[#525252]"
              >
                {lang === "id" ? "Kisah Kami" : "Our Journey"}
              </Link>
            </div>
          </div>

          {[
            ["/products", lang === "id" ? "Produk" : "Products"],
            ["/order-guide", t.nav.orderGuide],
            ["/faq", t.nav.faq],
            ["/bulk-order", lang === "id" ? "Pesanan Besar" : "Bulk Order"],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              data-testid={`mobile-nav-link-${to.replace("/", "") || "home"}`}
              className="py-3 text-[16px] font-medium text-[#121212] border-b border-black/5 last:border-0"
            >
              {label}
            </Link>
          ))}

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={toggleLang}
              data-testid="mobile-language-toggle"
              className="flex items-center gap-1 rounded-full border border-black/10 bg-white px-1 py-1 text-[12px] font-semibold"
            >
              <span
                className={`px-2.5 py-1 rounded-full ${lang === "id"
                  ? "bg-[#121212] text-white"
                  : "text-[#525252]"
                  }`}
              >
                ID
              </span>
              <span
                className={`px-2.5 py-1 rounded-full ${lang === "en"
                  ? "bg-[#121212] text-white"
                  : "text-[#525252]"
                  }`}
              >
                EN
              </span>
            </button>
            <a
              href={buildGenericWa(lang)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-order-cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#121212] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t.nav.orderNow}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
