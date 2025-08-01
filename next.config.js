/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: ['res.cloudinary.com', 'faiefzhkyqeeqjdomeje.supabase.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'faiefzhkyqeeqjdomeje.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async rewrites() {
    return [
      {
        source: '/images/cloudinary/:path*',
        destination: 'https://res.cloudinary.com/dxhpovyg1/:path*'
      }
    ]
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@mui/icons-material'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  poweredByHeader: false,
  compress: true,
  optimizeFonts: true,
}

module.exports = nextConfig