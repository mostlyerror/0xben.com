import type { NextConfig } from "next";

// The site is one page now. Old links go home instead of 404ing.
// Named one by one on purpose. Redirects run before /public files,
// so a catch-all would swallow the avatar and the icons.
const retired = ["/about", "/now", "/ships", "/why-i-took-time-off"];

const nextConfig: NextConfig = {
  reactCompiler: true,
  redirects() {
    return retired.map((source) => ({ source, destination: "/", permanent: false }));
  },
};

export default nextConfig;
