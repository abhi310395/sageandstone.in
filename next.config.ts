import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is a static file in public/. Add one line here for each new page.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/ai-app-checks", destination: "/ai-app-checks.html" },
        { source: "/", destination: "/home.html" },
        { source: "/services", destination: "/services.html" },
        { source: "/work", destination: "/work.html" },
        { source: "/tools", destination: "/tools.html" },
        { source: "/about", destination: "/about.html" },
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
