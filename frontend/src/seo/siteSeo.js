// Fonte única do SEO do site: usada pelo componente <Seo> no navegador e por
// scripts/prerender.mjs, que gera o HTML pronto de cada página, o sitemap.xml
// e o llms.txt no build.
import catalog from "../data/catalog";
import faq from "../data/faq";

// Domínio sem "www": é para onde o www redireciona (301) no Firebase Hosting.
export const SITE_URL = "https://iaranoivas.com.br";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_ALT = "Iara Noivas, loja de vestidos de noiva, festa e ternos em Pouso Alegre, MG";

export const BUSINESS = {
  name: "Iara Noivas",
  description:
    "Loja especializada em vestidos de noiva, aluguel de vestidos de festa (madrinha, mãe de noiva e formatura) e de ternos, e confecção sob medida em Pouso Alegre, Minas Gerais, desde 2003.",
  telephone: "+55 35 99812-7656",
  email: "iaranoivas2023@gmail.com",
  street: "Av. Doutor Lisboa, 231 - Centro",
  city: "Pouso Alegre",
  region: "MG",
  postalCode: "37550-109",
  map: "https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Lisboa+231+Pouso+Alegre+MG",
  sameAs: ["https://www.instagram.com/iaranoivas/", "https://www.facebook.com/iaranoivapa"],
};

export const CATEGORY_CONTENT = {
  noivas: {
    label: "Vestidos de Noiva",
    heading: "Vestidos de noiva em Pouso Alegre",
    intro:
      "Conheça os vestidos de noiva da Iara Noivas, em modelos como princesa, sereia e evasê. Gostou de algum? Envie o código pelo WhatsApp e agende sua prova em nossa loja, em Pouso Alegre, MG.",
    title: "Vestidos de Noiva em Pouso Alegre, MG | Iara Noivas",
    description:
      "Vestidos de noiva princesa, sereia, evasê e mais em Pouso Alegre, MG. Veja os modelos da Iara Noivas, escolha pelo código e agende sua prova pelo WhatsApp.",
  },
  ternos: {
    label: "Ternos",
    heading: "Aluguel de ternos em Pouso Alegre",
    intro:
      "Aluguel de ternos para noivos, padrinhos e eventos especiais na Iara Noivas, em Pouso Alegre, MG. Fale com a nossa equipe pelo WhatsApp para saber mais sobre os modelos.",
    title: "Aluguel de Ternos para Casamento em Pouso Alegre, MG | Iara Noivas",
    description:
      "Aluguel de ternos para noivos, padrinhos e eventos especiais em Pouso Alegre, MG. Conheça os modelos da Iara Noivas e agende seu atendimento pelo WhatsApp.",
  },
  festa: {
    label: "Vestidos de Festa",
    heading: "Aluguel de vestidos de festa, madrinha e formatura em Pouso Alegre",
    intro:
      "Aluguel de vestidos longos para madrinhas, mães de noiva, formandas e convidadas, em várias cores e modelos. Filtre por cor, modelo ou código e agende sua prova na Iara Noivas, em Pouso Alegre, MG.",
    title: "Aluguel de Vestidos de Festa e Madrinha em Pouso Alegre | Iara Noivas",
    description:
      "Aluguel de vestidos de festa longos para madrinha, mãe de noiva e formatura em Pouso Alegre, MG. Escolha por cor e modelo e agende sua prova pelo WhatsApp.",
  },
};

const STATIC_PAGES = {
  "/": {
    title: "Iara Noivas | Vestidos de Noiva, Aluguel de Festa e Ternos em Pouso Alegre",
    description:
      "Vestidos de noiva, aluguel de vestidos de festa e ternos e confecção sob medida em Pouso Alegre, MG, há mais de 20 anos. Agende sua prova pelo WhatsApp.",
  },
  "/collections": {
    label: "Coleções",
    title: "Coleções: Vestidos de Noiva, Festa e Ternos | Iara Noivas",
    description:
      "Coleções da Iara Noivas em Pouso Alegre, MG: vestidos de noiva, aluguel de vestidos de festa para madrinhas e formandas e aluguel de ternos para cada ocasião.",
  },
  "/about": {
    label: "Sobre",
    title: "Sobre a Iara Noivas | Loja de Noivas em Pouso Alegre desde 2003",
    description:
      "Conheça a história da Iara Noivas, loja de vestidos de noiva e festa em Pouso Alegre, MG, desde 2003, com confecção sob medida e atendimento personalizado.",
  },
  "/contact": {
    label: "Contato",
    title: "Contato e Endereço | Iara Noivas em Pouso Alegre, MG",
    description:
      "Fale com a Iara Noivas pelo WhatsApp (35) 99812-7656 ou visite a loja na Av. Doutor Lisboa, 231, Centro, Pouso Alegre, MG. Veja horários e dúvidas frequentes.",
  },
  "/moodboard": {
    title: "Meus Favoritos | Iara Noivas",
    description: "Sua lista de vestidos favoritos na Iara Noivas.",
    noindex: true,
  },
};

// Produtos ainda sem foto real (placeholder .svg) não contam nem vão ao sitemap.
const productsWithPhoto = (category) =>
  catalog
    .filter((collection) => collection.category === category)
    .flatMap((collection) => collection.products)
    .filter((product) => /\.(webp|jpe?g|png)$/.test(product.image));

// Páginas que entram no sitemap.
export const INDEXABLE_PATHS = [
  "/",
  "/collections",
  ...Object.keys(CATEGORY_CONTENT).map((slug) => `/collections/${slug}`),
  "/about",
  "/contact",
];

// Todas as páginas com HTML gerado no build. As páginas por id de coleção
// repetem o conteúdo da categoria, então ficam fora do sitemap e apontam o
// canonical para ela.
export const PRERENDER_PATHS = [
  ...INDEXABLE_PATHS,
  "/moodboard",
  ...catalog.map((collection) => `/collections/${collection.id}`),
];

export const getSeo = (path) => {
  const slug = path.match(/^\/collections\/([^/]+)$/)?.[1];
  const category = CATEGORY_CONTENT[slug] ? slug : catalog.find((col) => col.id === slug)?.category;

  if (category && CATEGORY_CONTENT[category]) {
    return { ...CATEGORY_CONTENT[category], canonical: `${SITE_URL}/collections/${category}` };
  }

  const page = STATIC_PAGES[path];
  if (!page) return { ...STATIC_PAGES["/"], canonical: `${SITE_URL}/`, noindex: true };
  return { ...page, canonical: `${SITE_URL}${path}` };
};

const storeSchema = () => ({
  "@type": "ClothingStore",
  "@id": `${SITE_URL}/#loja`,
  name: BUSINESS.name,
  url: `${SITE_URL}/`,
  description: BUSINESS.description,
  foundingDate: "2003",
  image: OG_IMAGE,
  logo: `${SITE_URL}/logo512.png`,
  telephone: BUSINESS.telephone,
  email: BUSINESS.email,
  paymentAccepted: "Cartão de crédito, PIX",
  currenciesAccepted: "BRL",
  areaServed: [
    { "@type": "City", name: "Pouso Alegre" },
    { "@type": "AdministrativeArea", name: "Sul de Minas" },
  ],
  hasMap: BUSINESS.map,
  sameAs: BUSINESS.sameAs,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.postalCode,
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
  ],
});

export const getJsonLd = (path) => {
  const seo = getSeo(path);
  const graph = [
    storeSchema(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: BUSINESS.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#loja` },
    },
    {
      "@type": path.startsWith("/collections") ? "CollectionPage" : "WebPage",
      "@id": seo.canonical,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#site` },
      about: { "@id": `${SITE_URL}/#loja` },
    },
  ];

  if (seo.label) {
    const trail = [{ name: "Início", item: `${SITE_URL}/` }];
    if (seo.canonical.startsWith(`${SITE_URL}/collections/`)) {
      trail.push({ name: "Coleções", item: `${SITE_URL}/collections` });
    }
    trail.push({ name: seo.label, item: seo.canonical });
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
    });
  }

  if (path === "/contact") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

export const getSitemapXml = () => {
  const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const urls = INDEXABLE_PATHS.map((path) => {
    const images = productsWithPhoto(path.replace("/collections/", "")).map(
      (product) => `\n    <image:image><image:loc>${escapeXml(SITE_URL + product.image)}</image:loc></image:image>`
    );
    return `  <url>\n    <loc>${SITE_URL}${path}</loc>${images.join("")}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
};

export const getLlmsTxt = () => {
  const links = Object.entries(CATEGORY_CONTENT).map(([slug, item]) => {
    const total = productsWithPhoto(slug).length;
    const count = total > 0 ? ` (${total} modelos no site)` : "";
    return `- [${item.label}](${SITE_URL}/collections/${slug}): ${item.description}${count}`;
  });
  return `# ${BUSINESS.name}

> ${BUSINESS.description}

- Endereço: ${BUSINESS.street}, ${BUSINESS.city} - ${BUSINESS.region}, CEP ${BUSINESS.postalCode}, Brasil
- WhatsApp e telefone: ${BUSINESS.telephone}
- E-mail: ${BUSINESS.email}
- Horário: segunda a sexta, das 9h às 18h; sábado, das 9h às 13h
- Redes sociais: ${BUSINESS.sameAs.join(" e ")}

Cada vestido do site tem um código (por exemplo, F0065). O link ${SITE_URL}/collections/festa?codigo=F0065 abre direto no vestido.

## Coleções

${links.join("\n")}

## A loja

- [Sobre a Iara Noivas](${SITE_URL}/about): ${STATIC_PAGES["/about"].description}
- [Contato e endereço](${SITE_URL}/contact): ${STATIC_PAGES["/contact"].description}

## Dúvidas frequentes

${faq.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`;
};
