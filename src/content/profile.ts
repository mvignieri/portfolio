export const profile = {
  name: "Mario Vignieri",
  firstName: "Mario",
  lastName: "Vignieri",
  email: "vignieri.mario@gmail.com",
  linkedin: "https://www.linkedin.com/in/mario-vignieri-9791b6ab/",
  location: "Cusago (MI)",
  cv: { it: "/cv/Mario_Vignieri_CV_IT.pdf" },
  /**
   * Path under /public, e.g. "/photo.jpg". While null, the site shows a
   * generated monogram instead of the photo.
   */
  photo: null as string | null,
  /** Public URL of the site, used for SEO and social previews. */
  siteUrl: resolveSiteUrl(),
  /**
   * The site is indexed by search engines only once a real domain is set
   * (NEXT_PUBLIC_SITE_URL). Test deploys on *.vercel.app stay noindex.
   */
  indexable: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
};

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // Test address (e.g. a Cloudflare Tunnel): used for links and previews,
  // but the site stays noindex.
  if (process.env.SITE_URL) return process.env.SITE_URL;
  // Vercel system variables, available at build time.
  const vercel =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
