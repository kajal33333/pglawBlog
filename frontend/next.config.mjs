// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     dangerouslyAllowLocalIP: true,
//     remotePatterns: [
//       {
//         protocol: "http",
//         hostname: "localhost",
//         port: "3000", // 🔥 Apne frontend ka port allow karo
//       },
//       {
//         protocol: "http",
//         hostname: "localhost",
//         port: "5991", // Backend ka port
//       },
//       // ... baaki patterns same rakho
//     ],
//   },

//   async rewrites() {
//     return [
//       {
//         source: "/api-images/:path*",
//         destination: "http://localhost:5991/images/:path*",
//       },
//       {
//         source: "/images/uploads/:path*",
//         destination: "http://localhost:5991/images/uploads/:path*",
//       },
//     ];
//   },
// };

// export default nextConfig;



/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      // Local frontend
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
      // Local backend
      {
        protocol: "http",
        hostname: "localhost",
        port: "5991",
      },
      // Production website
      {
        protocol: "https",
        hostname: "pglaw.cybermatrixsolutions.com",
      },
    ],
  },

  async rewrites() {
    return [
      // Local backend images
      {
        source: "/api-images/:path*",
        destination: "http://localhost:5991/images/:path*",
      },
      {
        source: "/images/uploads/:path*",
        destination: "http://localhost:5991/images/uploads/:path*",
      },
      {
        source: "/uploads/:path*",
        destination: "http://localhost:5991/uploads/:path*",
      },

      // Production images
      {
        source: "/production-images/:path*",
        destination: "https://pglaw.cybermatrixsolutions.com/:path*",
      },
    ];
  },
};

export default nextConfig;
