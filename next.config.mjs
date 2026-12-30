/** Pages of the old PHP site and where their content lives now. */
const OLD_PAGES = {
  '/index.php': '/',
  '/vision-mission.php': '/about',
  '/focus.php': '/about',
  '/organization-profile.php': '/about',
  '/divisional.php': '/about',
  '/management.php': '/about',
  '/directors.php': '/about',
  '/procurement-support.php': '/about',
  '/finance-planning-monitoring.php': '/about',
  '/profile/vonlan-profile-new-2018.pdf': '/about',
  '/infrastructure-construction.php': '/services',
  '/post-tensioning-system.php': '/services',
  '/system-formwork.php': '/services',
  '/trenchless-technology.php': '/services',
  '/projects.php': '/projects',
  '/projects/water_supply_sewerage.php': '/services/water-supply',
  '/projects/sewer_projects.php': '/services/water-supply',
  '/projects/highways_bridges.php': '/services/highways-bridges',
  '/projects/power_energy.php': '/services/power-energy',
  '/projects/buildings.php': '/services/buildings',
  '/achivements.php': '/credentials',
  '/csr.php': '/csr',
  '/contact.php': '/contact',
  '/contract-marketing.php': '/contact',
  '/register.php': '/careers',
  '/human-resources.php': '/careers',
};

/**
 * Next.js configuration for Vonlan Constructions.
 *
 * Note: the brief specified `next.config.ts`, but TypeScript config files are
 * only read by Next.js 15+. This project targets Next.js 14 (App Router), which
 * loads `next.config.mjs`. The behaviour requested — the /achivements -> /credentials
 * 301 redirect — is implemented below and is fully functional.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Our largest source art is ~2200px; drop the 3840 variant so ultra-wide
    // screens don't pull a needlessly huge image for 100vw heroes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Optimised images are keyed by their params — cache them hard.
    minimumCacheTTL: 2678400, // 31 days
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async redirects() {
    return [
      {
        source: '/achivements',
        destination: '/credentials',
        permanent: true,
      },
      ...Object.entries(OLD_PAGES).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
