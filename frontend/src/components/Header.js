import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useMoodboard } from "../context/MoodboardContext";
import { FaRegHeart } from "react-icons/fa";
import { List, X } from "phosphor-react";
import monogram from "../assets/images/monograma.webp";
import { STORE_PHONE_NUMBER, buildWhatsAppUrl, getScheduleMessage } from "../utils/whatsapp";

const NAV_LINKS = [
  { to: "/", label: "Início" },
  { to: "/collections", label: "Coleções" },
  { to: "/about", label: "Sobre" },
  { to: "/contact", label: "Contato" },
];

const SCHEDULE_URL = buildWhatsAppUrl(STORE_PHONE_NUMBER, getScheduleMessage());

// Depois de rolar isto, o círculo "IN" some e o cabeçalho fixo fica mais baixo.
const SCROLL_THRESHOLD = 40;

const isActive = (pathname, to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

const Header = () => {
  const { moodboardItems } = useMoodboard();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFavoriteClick = () => {
    if (window.clarity) {
      window.clarity("set", "botao_favorito", "clicou");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  const favoritesLink = (
    <Link
      to="/moodboard"
      onClick={handleFavoriteClick}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center"
      aria-label={`Meus favoritos (${moodboardItems.length})`}
    >
      <FaRegHeart className="h-5 w-5 text-ink transition-colors hover:text-accent" aria-hidden="true" />
      {moodboardItems.length > 0 && (
        <span className="absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-surface">
          {moodboardItems.length}
        </span>
      )}
    </Link>
  );

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-hairline bg-surface">
      <div
        className={`mx-auto grid h-[72px] max-w-6xl grid-cols-[44px_1fr_44px] items-center px-4 transition-[height] duration-300 md:grid-cols-[1fr_auto_1fr] md:px-6 ${
          scrolled ? "md:h-16" : "md:h-[108px]"
        }`}
      >
        <div className="flex items-center">
          <button
            className="flex h-11 w-11 items-center justify-center text-ink md:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
          </button>
          <span className="hidden font-label text-[11px] uppercase tracking-[0.24em] text-festa md:inline">
            Pouso Alegre · MG
          </span>
        </div>

        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Iara Noivas, página inicial"
          className="flex flex-col items-center justify-self-center"
        >
          <span
            data-testid="header-monogram"
            className={`block h-8 w-8 overflow-hidden transition-all duration-300 ${
              scrolled ? "md:h-0 md:w-11 md:opacity-0" : "md:h-11 md:w-11"
            }`}
          >
            {/* Logo no topo de todas as páginas: carregar já, sem lazy-load. */}
            <img src={monogram} alt="" className="h-full w-full object-contain" fetchpriority="high" />
          </span>
          {/* O espaçamento entre letras também sobra depois do último "S":
              o padding à esquerda compensa e mantém o nome no centro. */}
          <span
            className={`mt-1 pl-[0.28em] font-display text-[15px] font-normal uppercase leading-none tracking-[0.28em] text-accent transition-all duration-300 md:pl-[0.32em] md:text-2xl md:tracking-[0.32em] ${
              scrolled ? "md:mt-0" : "md:mt-2"
            }`}
          >
            Iara Noivas
          </span>
        </Link>

        <div className="flex items-center justify-end gap-5">
          <a
            href={SCHEDULE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden border border-accent px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-surface md:inline-block"
          >
            Agendar prova
          </a>
          {favoritesLink}
        </div>
      </div>

      <nav aria-label="Menu principal" className="hidden h-11 items-center justify-center gap-11 border-t border-bone md:flex">
        {NAV_LINKS.map((link) => {
          const active = isActive(pathname, link.to);
          return (
            <Link
              key={link.to}
              to={link.to}
              aria-current={active ? "page" : undefined}
              className={`border-b py-1 font-label text-xs uppercase tracking-[0.14em] transition-colors hover:text-accent ${
                active ? "border-accent text-accent" : "border-transparent text-ink"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <nav
        id="menu-celular"
        aria-label="Menu do celular"
        className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col border-y border-hairline bg-surface px-4 py-2 shadow-lg md:hidden`}
      >
        {NAV_LINKS.map((link) => {
          const active = isActive(pathname, link.to);
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              aria-current={active ? "page" : undefined}
              className={`py-3 font-label text-sm uppercase tracking-[0.14em] ${active ? "text-accent" : "text-ink"}`}
            >
              {link.label}
            </Link>
          );
        })}
        <a
          href={SCHEDULE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="my-2 border border-accent py-3 text-center font-label text-sm uppercase tracking-[0.14em] text-accent"
        >
          Agendar prova
        </a>
      </nav>
    </header>
  );
};

export default Header;
