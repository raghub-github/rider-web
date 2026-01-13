/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  head: {
    link: [
      {
        rel: 'icon',
        href: '/fav.png',
      },
    ],
  },
};

module.exports = nextConfig;
