// Security headers sent with every page. None of them limits which scripts can run (no script-src),
// so analytics, Google Analytics and the 3D canvas keep working.
const securityHeaders = [
  // Browsers must not guess file types (stops a file being run as a script by mistake).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // No other site may show these pages inside a frame (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  },
  // Other sites see only the domain a visitor came from, not the full page address.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never uses the camera, microphone or location.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
