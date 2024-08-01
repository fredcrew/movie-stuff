// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: [
//       "image.tmdb.org",
//       "newsapi.org",
//       "gizmodo.com",
//       "ichef.bbci.co.uk",
//       "i.insider.com",
//       "cdn.vox-cdn.com",
//       "firebasestorage.googleapis.com",
//       "movie-stuff.vercel.app",
//     ],
//   },
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
      {
        protocol: "https",
        hostname: "api.themoviedb.org",
      },
      {
        protocol: "https",
        hostname: "themoviedb.org",
      },
      {
        protocol: "https",
        hostname: "tmdb.org",
      },
      {
        protocol: "https",
        hostname: "newsapi.org",
      },
      {
        protocol: "https",
        hostname: "gizmodo.com",
      },
      {
        protocol: "https",
        hostname: "ichef.bbci.co.uk",
      },
      {
        protocol: "https",
        hostname: "i.insider.com",
      },
      {
        protocol: "https",
        hostname: "cdn.vox-cdn.com",
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "movie-stuff.vercel.app",
      },
      {
        protocol: "https",
        hostname: "media.wired.com",
      },
    ],
  },
};

export default nextConfig;
