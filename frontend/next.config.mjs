/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000", // 🔥 Apne frontend ka port allow karo
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5991", // Backend ka port
      },
      // ... baaki patterns same rakho
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api-images/:path*",
        destination: "http://localhost:5991/images/:path*",
      },
      {
        source: "/images/uploads/:path*",
        destination: "http://localhost:5991/images/uploads/:path*",
      },
    ];
  },
};

export default nextConfig;