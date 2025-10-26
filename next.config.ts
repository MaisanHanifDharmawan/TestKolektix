import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/upload/:path*",
        destination: "https://api.kolektix.cloud/storage/uploads/creator/:path*",
      },
    ];
  },
};

export default nextConfig;
