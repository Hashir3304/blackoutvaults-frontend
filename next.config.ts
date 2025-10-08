// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      rules: {}, // keep empty for now
    },
  },
  devIndicators: { appIsrStatus: false },
};

export default nextConfig;
