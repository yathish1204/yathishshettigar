import type { NextConfig } from "next";

const cspHeader = `
  default-src 'self';

  script-src 'self' 'unsafe-eval' 'unsafe-inline'
    https://va.vercel-scripts.com
    https://vitals.vercel-insights.com
    https://www.googletagmanager.com
    https://tagmanager.google.com
    https://www.google.com/recaptcha/
    https://www.gstatic.com/recaptcha/;

  style-src 'self' 'unsafe-inline'
    https://www.googletagmanager.com
    https://tagmanager.google.com
    https://fonts.googleapis.com;

  img-src 'self' blob: data:
    https://res.cloudinary.com
    https://images.unsplash.com
    https://raw.githubusercontent.com
    https://avatars.githubusercontent.com
    https:;

  media-src 'self' blob: data:
    https://res.cloudinary.com
    https:;

  font-src 'self' data:
    https://fonts.gstatic.com;

  connect-src 'self'
    https://res.cloudinary.com
    https://vitals.vercel-insights.com
    https://va.vercel-scripts.com
    https://www.googletagmanager.com
    https://*.google-analytics.com
    https://*.google.com;

  frame-src 'self'
    https://www.googletagmanager.com
    https://www.google.com/recaptcha/
    https://recaptcha.google.com/recaptcha/;

  frame-ancestors 'self';
  form-action 'self';
  base-uri 'self';
  object-src 'none';
  upgrade-insecure-requests;
`.replace(/\s+/g, " ").trim();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  serverExternalPackages: ['nodemailer', 'mongoose'],
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'Content-Security-Policy',
          value: cspHeader,
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
        },
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on',
        },
      ],
    },
  ],
};

export default nextConfig;
