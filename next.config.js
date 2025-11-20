/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Required for DuckDB-WASM to work properly
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
    };
    
    // Handle WASM files
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };

    return config;
  },
};

module.exports = nextConfig;


