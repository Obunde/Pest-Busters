/**
 * Next.js static export configuration for PEST BUSTERS.
 *
 * When deploying with Next.js App Router:
 * - `output: 'export'` compiles all 15 Phase 1 routes to static HTML/CSS/JS in `out/`.
 * - `images: { unoptimized: true }` enables static image assets without a Node image server.
 * - `trailingSlash: true` produces clean `/services/index.html` directories for static hosting.
 */
export interface NextExportConfig {
  output: 'export';
  basePath: string;
  trailingSlash: boolean;
  images: {
    unoptimized: boolean;
  };
  reactStrictMode: boolean;
}

const nextConfig: NextExportConfig = {
  output: 'export',
  basePath: '/Pest-Busters',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
