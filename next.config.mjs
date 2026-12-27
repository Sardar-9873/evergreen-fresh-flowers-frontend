/** @type {import('next').NextConfig} */
const nextConfig = {
    cacheComponents: true,
    partialPrefetching: true,

    cacheLife: {
        thirtyMinutes: {
            stale: 300,
            revalidate: 60 * 30,
            expire: 60 * 60 * 24,
        },
    },
};

export default nextConfig;
