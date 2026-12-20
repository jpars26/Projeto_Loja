import { FaInstagram, FaFacebookF, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import logo from "../assets/images/loguinho.webp";
import { BUSINESS, CATEGORY_CONTENT } from "../seo/siteSeo";
import { STORE_PHONE_NUMBER, buildWhatsAppUrl, getScheduleMessage } from "../utils/whatsapp";

const WHATSAPP_URL = buildWhatsAppUrl(STORE_PHONE_NUMBER, getScheduleMessage());

const Footer = () => {
  return (
    <footer className="bg-ink px-4 py-12 text-bone sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 border-b border-bone/15 pb-8 text-center">
        <LazyLoadImage src={logo} alt="Iara Noivas" className="h-24 w-auto" />
        <h2 className="font-display text-xl font-medium sm:text-2xl">
          VENHA SENTIR-SE ESPECIAL!
        </h2>
        <div className="flex gap-4 text-lg">
          <a href="https://www.instagram.com/iaranoivas/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-accent">
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com/iaranoivapa?locale=pt_BR" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="transition-colors hover:text-accent">
            <FaFacebookF />
          </a>
          <a href="https://www.linkedin.com/in/joaopaulo26/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
            <FaLinkedin />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="transition-colors hover:text-accent">
            <FaWhatsapp />
          </a>
        </div>
        <div className="font-label text-xs uppercase tracking-wide text-bone/60">
          <span className="text-bone">Português</span> | <span>Brasil</span>
        </div>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 py-8 text-center sm:grid-cols-3 sm:text-left">
        <div>
          <h3 className="font-label text-xs uppercase tracking-wide text-bone/60">Coleções</h3>
          {Object.entries(CATEGORY_CONTENT).map(([slug, item]) => (
            <Link
              key={slug}
              to={`/collections/${slug}`}
              className="mt-2 block font-body text-sm text-bone/90 transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block font-body text-sm text-bone/90 transition-colors hover:text-accent"
          >
            Solicite uma consulta
          </a>
        </div>
        <div>
          <h3 className="font-label text-xs uppercase tracking-wide text-bone/60">Empresa</h3>
          <Link to="/about" className="mt-2 block font-body text-sm text-bone/90 transition-colors hover:text-accent">
            Sobre nós
          </Link>
          <Link to="/contact" className="mt-1 block font-body text-sm text-bone/90 transition-colors hover:text-accent">
            Contato
          </Link>
        </div>
        <address className="not-italic">
          <h3 className="font-label text-xs uppercase tracking-wide text-bone/60">Loja</h3>
          <a
            href={BUSINESS.map}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block font-body text-sm text-bone/90 transition-colors hover:text-accent"
          >
            {BUSINESS.street}
            <br />
            {BUSINESS.city} - {BUSINESS.region}, CEP {BUSINESS.postalCode}
          </a>
          <a
            href={`tel:${BUSINESS.telephone.replace(/[^+\d]/g, "")}`}
            className="mt-2 block font-body text-sm text-bone/90 transition-colors hover:text-accent"
          >
            (35) 99812-7656
          </a>
          <p className="mt-2 font-body text-xs text-bone/60">Seg. a sex., 9h às 18h · Sáb., 9h às 13h</p>
        </address>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 border-t border-bone/15 pt-6 text-center font-body text-xs text-bone/50">
        <p>
          © {new Date().getFullYear()} Iara Noivas · Vestidos de noiva, festa e ternos em Pouso Alegre, MG
        </p>
        <p>
          Made by{" "}
          <a href="https://github.com/jpars26" className="underline transition-colors hover:text-accent">
            Jpars26
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
