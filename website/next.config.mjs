/** Static export: `npm run build` writes the whole site to out/ — deployed on Cloudflare Pages (https://kisukisu.pages.dev).
 *  Override NEXT_PUBLIC_BASE_PATH only when hosting under a repository subpath. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
