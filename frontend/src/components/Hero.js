import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroVideoLandscapeAv1 from "../assets/videos/videoCerto-av1.webm";
import heroVideoLandscapeWebm from "../assets/videos/videoCerto.webm";
import heroVideoPortraitMp4 from "../assets/videos/videoLoja-sem-texto.mp4";
import { useParallax } from "../hooks/useParallax";
import { STORE_PHONE_NUMBER, buildWhatsAppUrl, getScheduleMessage } from "../utils/whatsapp";

// Abaixo do breakpoint `sm` do Tailwind (640px), a seção usa o vídeo vertical
// em vez de deixar a escolha por suporte a formato (o que ignoraria a orientação).
const MOBILE_QUERY = "(max-width: 639px)";

// O vídeo do computador tem frases próprias, então o texto do site fica ao
// lado dele (embaixo, em telas menores), nunca por cima.
const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches
  );
  const parallaxRef = useParallax({ distance: 30 });

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // No HTML gerado no build não dá para saber se é celular ou computador;
  // sem esta checagem o navegador começaria a baixar o vídeo errado.
  const canRenderVideo = typeof window !== "undefined";

  return (
    <section className="bg-bone" data-testid="hero-section">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:py-20">
        <div>
          <p className="font-label text-xs uppercase tracking-[0.2em] text-accent">
            Iara Noivas · Pouso Alegre, MG
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Vestidos de noiva, aluguel de vestidos de festa e ternos em Pouso Alegre
          </h1>
          <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-ink/70 sm:text-base">
            Há mais de 20 anos contando histórias através de vestidos: noivas, madrinhas, formandas e
            ternos em coleções exclusivas, feitos para o seu grande dia.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="cta-glow-wrap cta-glow-wrap--on-light">
              <Link
                to="/collections"
                className="block bg-accent px-6 py-3 text-center font-label text-xs uppercase tracking-wide text-bone shadow-lg transition-transform hover:scale-105"
              >
                Ver Coleção
              </Link>
            </div>
            <a
              href={buildWhatsAppUrl(STORE_PHONE_NUMBER, getScheduleMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-accent px-6 py-3 text-center font-label text-xs uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-bone"
            >
              Agendar Prova
            </a>
          </div>
        </div>

        <div
          data-testid="hero-video-frame"
          className="relative mx-auto aspect-[9/16] max-h-[70vh] w-full overflow-hidden bg-ink/10 shadow-2xl shadow-ink/20 sm:aspect-video sm:max-h-none"
        >
          {canRenderVideo && (
            <video
              key={isMobile ? "mobile" : "desktop"}
              ref={parallaxRef}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
              onLoadedData={() => setIsLoaded(true)}
              className={`absolute inset-0 h-full w-full scale-110 object-cover object-center transition-opacity duration-700 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
            >
              {isMobile ? (
                <source src={heroVideoPortraitMp4} type="video/mp4" />
              ) : (
                <>
                  {/* AV1 tem a mesma qualidade com metade do tamanho; quem não
                      decodifica AV1 (Safari em Macs antigos) cai no VP9. */}
                  <source src={heroVideoLandscapeAv1} type='video/webm; codecs="av01.0.08M.08"' />
                  <source src={heroVideoLandscapeWebm} type='video/webm; codecs="vp9"' />
                  <source src={heroVideoPortraitMp4} type="video/mp4" />
                </>
              )}
              Seu navegador não suporta vídeos.
            </video>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
