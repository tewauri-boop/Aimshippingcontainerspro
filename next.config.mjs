/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    '**.run.app',
    '**.aistudio.google.com',
    'aistudio.google.com',
    'aimshippingcontainerspro.com',
    '**.aimshippingcontainerspro.com',
    '127.0.0.1',
    '0.0.0.0',
  ],
  agentRules: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: false,
  },
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      '',
    NEXT_PUBLIC_WEB3FORMS_KEY:
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
      process.env.VITE_WEB3FORMS_KEY ||
      '',
  },
};

export default nextConfig;
