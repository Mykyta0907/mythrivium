import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dvcngotdn/**",
      },
    ],
  },
};

export default nextConfig;
