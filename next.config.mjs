import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicApi = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3002/api/v1")

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // The catalog moved from /shop and /product/:slug to /products and
  // /products/:id. Permanent redirects keep old bookmarks, shared links and
  // search-engine rankings working; the query string is carried over.
  async redirects() {
    return [
      { source: "/shop", destination: "/products", permanent: true },
      {
        source: "/product/:slug",
        destination: "/products/:slug",
        permanent: true,
      },
      // The customer account moved under /dashboard; old links keep working.
      { source: "/orders", destination: "/dashboard/orders", permanent: true },
      { source: "/orders/:id", destination: "/dashboard/orders/:id", permanent: true },
      { source: "/addresses", destination: "/dashboard/addresses", permanent: true },
      { source: "/profile", destination: "/dashboard/profile", permanent: true },
    ]
  },
  turbopack: {
    root: __dirname,
  },
  experimental: {
    serverActions: {
      // Image uploads go through Server Actions (default cap: 1 MB). Must
      // stay above the largest limit in lib/upload-rules.ts (5 MB) plus
      // multipart overhead.
      bodySizeLimit: "6mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: publicApi.protocol.slice(0, -1),
        hostname: publicApi.hostname,
        port: publicApi.port,
        pathname: `${publicApi.pathname.replace(/\/$/, "")}/storage/**`,
      },
    ],
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
}

export default nextConfig
