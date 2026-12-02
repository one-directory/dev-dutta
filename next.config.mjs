/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
    imageSizes: [64, 96, 128, 200, 280, 400],
    minimumCacheTTL: 2678400,
  },
  poweredByHeader: false,
}

export default nextConfig
