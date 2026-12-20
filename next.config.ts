import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The redesigned home page is a static file in public/home.html,
  // with its words in public/content.js and pictures in public/img.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        { source: "/prtg-exit-calculator", destination: "/prtg-exit-calculator.html" },
        { source: "/privacy", destination: "/privacy.html" },
        { source: "/terms", destination: "/terms.html" },
      ],
    };
  },
};

export default nextConfig;
