/** @type {import('next').NextConfig} */
const nextConfig = {
    trailingSlash: false,
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'promopartnersmarketing.com',
                    },
                ],
                destination: 'https://www.promopartnersmarketing.com/:path*',
                permanent: true,
            },
            {
                source: '/careers',
                destination: '/about',
                permanent: true,
            },
            {
                source: '/work',
                destination: '/services',
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: '/',
                headers: [
                    {
                        key: 'Link',
                        value: '</llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt", </>; rel="alternate"; type="text/markdown"; title="Markdown"',
                    },
                    { key: 'Vary', value: 'Accept' },
                ],
            },
            {
                source: '/works',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                ],
            },
            {
                source: '/framer/:path*.html',
                headers: [
                    { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
                ],
            },
        ];
    },
};

export default nextConfig;
