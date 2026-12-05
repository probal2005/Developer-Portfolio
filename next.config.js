/** @type {import("next").NextConfig} */
module.exports = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
    }];
  },
};
