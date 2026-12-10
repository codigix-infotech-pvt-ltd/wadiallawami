import type { NextConfig } from "next";

// Static export: `npm run build` creates the `out` folder to upload to the host.
// Enquiry emails are sent by public/api/enquiry.php (copied into `out/api/`), not by Next.js.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
