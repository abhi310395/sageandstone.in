import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The redesigned home page is a static file in public/home.html,
  // with its words in public/content.js and pictures in public/img.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/ai-app-checks", destination: "/ai-app-checks.html" },
        { source: "/", destination: "/home.html" },
        { source: "/prtg-exit-calculator", destination: "/prtg-exit-calculator.html" },
        { source: "/drupal-upgrade", destination: "/drupal-upgrade.html" },
        { source: "/design-review", destination: "/design-review.html" },
        { source: "/privacy", destination: "/privacy.html" },
        { source: "/terms", destination: "/terms.html" },
        { source: "/refunds", destination: "/refunds.html" },
        { source: "/contact", destination: "/contact.html" },
        { source: "/ai-agents", destination: "/ai-agents.html" },
        { source: "/blog/ai-agent-tests", destination: "/blog/ai-agent-tests.html" },
      ],
    };
  },
};

export default nextConfig;
