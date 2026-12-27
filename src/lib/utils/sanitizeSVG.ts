import DOMPurify from 'dompurify';

const SVG_CONFIG = {
  USE_PROFILES: { svg: true, svgFilters: true }
};

const cleanSVG = (dirtySVG: string): string => {
  if (typeof window === 'undefined') {
    // Server/SSR fallback: avoid jsdom ERR_REQUIRE_ESM; on Vercel.
    // TODO: Replace with a server-safe sanitizer if untrusted SVG can be rendered on SSR.
    return dirtySVG;
  }

  return DOMPurify.sanitize(dirtySVG, SVG_CONFIG);
};

export default cleanSVG;
