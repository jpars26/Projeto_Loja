import { Link } from "react-router-dom";

// Texto da página inicial com as buscas que trazem clientes à loja ("vestido
// de noiva em Pouso Alegre", "aluguel de vestido de festa", "aluguel de terno")
// e links para cada coleção. Escrito para pessoas: sem repetir palavras-chave.
const HomeIntro = () => (
  <section className="bg-surface px-4 py-14 sm:px-6" aria-labelledby="home-intro-title">
    <div className="mx-auto max-w-3xl text-center">
      <h2 id="home-intro-title" className="font-display text-2xl font-medium text-ink sm:text-3xl">
        Loja de noivas em Pouso Alegre, no Sul de Minas
      </h2>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink/75 sm:text-base">
        Desde 2003, a Iara Noivas veste noivas, madrinhas, mães de noiva, formandas e convidadas
        no Centro de Pouso Alegre, MG. Na loja você encontra{" "}
        <Link to="/collections/noivas" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
          vestidos de noiva
        </Link>{" "}
        nos modelos princesa, sereia e evasê,{" "}
        <Link to="/collections/festa" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
          aluguel de vestidos de festa longos para madrinha e formatura
        </Link>{" "}
        em várias cores e{" "}
        <Link to="/collections/ternos" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
          aluguel de ternos para noivos e padrinhos
        </Link>
        . Também fazemos confecção sob medida, para quem quer um vestido exclusivo.
      </p>
      <p className="mt-4 font-body text-sm leading-relaxed text-ink/75 sm:text-base">
        Cada vestido do site tem um código. Escolha os seus favoritos, envie os códigos pelo
        WhatsApp e agende sua prova na Av. Doutor Lisboa, 231.
      </p>
    </div>
  </section>
);

export default HomeIntro;
