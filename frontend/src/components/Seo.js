import { Helmet } from "react-helmet-async";
import { BUSINESS, OG_IMAGE, OG_IMAGE_ALT, getSeo } from "../seo/siteSeo";

// No build, scripts/prerender.mjs escreve estas mesmas tags direto no <head>.
const Seo = ({ path }) => {
  if (typeof window === "undefined") return null;

  const { title, description, canonical, noindex } = getSeo(path);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
};

export default Seo;
