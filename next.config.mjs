/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["@vercel/queue", "mysql2"],
  async headers() {
    return [
      {
        source: "/glb/:name.:version([a-f0-9]{12}).glb",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
