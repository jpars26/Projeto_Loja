// src/pages/Contact.js

import Seo from "../components/Seo";
import faq from "../data/faq";
import Layout from "../layout/Layout";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { useReveal } from "../hooks/useReveal";
import { BUSINESS } from "../seo/siteSeo";
import { STORE_PHONE_NUMBER, buildWhatsAppUrl } from "../utils/whatsapp";

const EMAIL_HREF = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Contato via site")}&body=${encodeURIComponent(
    "Olá, estou entrando em contato através do site e gostaria de saber mais."
)}`;

const Contact = () => {
    const heroRef = useReveal();
    const infoRef = useReveal();
    const faqRef = useReveal();
    const mapRef = useReveal();

    return (
        <Layout>
            <Seo path="/contact" />

            {/* 🔹 Hero Section com imagem impactante */}
            <section ref={heroRef} className="bg-ink px-4 py-16 text-center text-bone sm:px-6">
                <h1 className="font-display text-3xl font-medium sm:text-4xl">Vamos Conversar? </h1>
                <p className="mt-3 font-body text-sm text-bone/80 sm:text-base">
                    Estamos prontos para ajudar você a encontrar o vestido perfeito!
                </p>
                <a
                    href="https://wa.me/5535998127656"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Conversar pelo WhatsApp"
                    className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-xl text-bone transition-transform hover:scale-110"
                >
                    <FaWhatsapp />
                </a>
            </section>

            {/* 🔹 Seção de Informações de Contato */}
            <section ref={infoRef} aria-labelledby="formas-de-contato" className="mx-auto grid max-w-5xl grid-cols-1 gap-px bg-hairline px-4 py-12 sm:grid-cols-3 sm:px-6">
                <h2 id="formas-de-contato" className="sr-only">Formas de contato</h2>
                {/* Card Telefone/WhatsApp */}
                <a
                    href={buildWhatsAppUrl(STORE_PHONE_NUMBER, "Olá, gostaria de mais informações sobre os vestidos da Iara Noivas!")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-surface p-8 text-center transition-colors hover:bg-bone"
                >
                    <FaPhone className="mx-auto mb-3 text-2xl text-accent" />
                    <h3 className="font-display text-lg font-medium text-ink">Telefone / WhatsApp</h3>
                    <p className="mt-1 font-body text-sm text-ink/70">(35) 99812-7656</p>
                </a>

                {/* Card E-mail */}
                <a
                    href={EMAIL_HREF}
                    className="block bg-surface p-8 text-center transition-colors hover:bg-bone"
                >
                    <FaEnvelope className="mx-auto mb-3 text-2xl text-accent" />
                    <h3 className="font-display text-lg font-medium text-ink">E-mail</h3>
                    <p className="mt-1 font-body text-sm text-ink/70">iaranoivas2023@gmail.com</p>
                </a>

                {/* Card Endereço */}
                <a
                    href={BUSINESS.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-surface p-8 text-center transition-colors hover:bg-bone"
                >
                    <FaMapMarkerAlt className="mx-auto mb-3 text-2xl text-accent" />
                    <h3 className="font-display text-lg font-medium text-ink">Endereço</h3>
                    <p className="mt-1 font-body text-sm text-ink/70">Av. Doutor Lisboa, 231, Centro – Pouso Alegre, MG</p>
                </a>
            </section>

            {/* 🔹 Seção de Perguntas Frequentes */}
            <section ref={faqRef} className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
                <h2 className="text-center font-display text-2xl font-medium text-ink sm:text-3xl">
                    Dúvidas Frequentes
                </h2>
                <div className="mt-8 space-y-6">
                    {faq.map(({ question, answer }) => (
                        <div key={question} className="border-t border-hairline pt-4">
                            <h3 className="font-display text-base font-medium text-ink">{question}</h3>
                            <p className="mt-1 font-body text-sm text-ink/70">{answer}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 🔹 Mapa Interativo */}
            <section ref={mapRef} className="mx-auto max-w-5xl px-4 pb-16 text-center sm:px-6">
                <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">Nossa Localização</h2>
                <iframe
                    title="Mapa Iara Noivas"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3693.2023503143873!2d-45.93750692380367!3d-22.232400014119477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cbc7b120bbe1f7%3A0x63ca96a50f887b5b!2sAv.%20Dr.%20Lisboa%2C%20231%20-%20Pouso%20Alegre%2C%20MG%2C%2037550-000!5e0!3m2!1spt-BR!2sbr!4v1738947504078!5m2!1spt-BR!2sbr"
                    className="mt-6 h-[450px] w-full max-w-2xl border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </section>
        </Layout>
    );
};

export default Contact;
