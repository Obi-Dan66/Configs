const { hash } = require('crypto')
const path = require('path')
const withNextIntl = require('next-intl/plugin')('./i18n.ts')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
})

const svgoOverrides = {
    // disable plugins
    removeViewBox: false,
    cleanupIds: false,
    cleanupAttrs: false,
    convertTransform: false,
    removeHiddenElems: false,
    removeNonInheritableGroupAttrs: false,
    removeEmptyContainers: false,
    moveGroupAttrsToElems: false,
    moveElemsAttrsToGroup: false,
    mergePaths: false,
    convertShapeToPath: false,
    collapseGroups: false,
    cleanupNumericValues: false,
    convertPathData: false,
    convertEllipseToCircle: false,
    cleanupEnableBackground: false,
    convertColors: false,
    mergeStyles: false,
    minifyStyles: false,
    removeUnknownsAndDefaults: false,
    removeUnusedNS: false,
    removeUselessDefs: false,
    removeUselessStrokeAndFill: false,
    removeXMLProcInst: false,
    removeTitle: false,
    removeDesc: false,
    removeComments: false,
    removeDoctype: false,
    removeEditorsNSData: false,
    removeEmptyAttrs: false,
    removeEmptyText: false,
    removeMetadata: false,
}

const svgoConfig = {
    plugins: [
        {
            name: 'preset-default',
            params: {
                overrides: svgoOverrides,
            },
        },
        // Put prefixIds as a separate plugin so it's applied by SVGO
        {
            name: 'prefixIds',
            params: {
                prefixIds: true,
                prefixClassNames: false,
            },
        },
    ],
}

// Same config but without prefixIds — useful for SVGs that must keep their IDs intact
const svgoConfigNoPrefix = {
    plugins: [
        {
            name: 'preset-default',
            params: {
                overrides: svgoOverrides,
            },
        },
    ],
}

/** @type {import('next').NextConfig} */
const nextConfig = withNextIntl({
    output: 'standalone',
    outputFileTracingIncludes: {
        // Copy geoip-lite data files into the standalone bundle so they are
        // available at runtime inside the container.
        '/**': ['./node_modules/geoip-lite/data/**'],
    },
    reactStrictMode: false,
    productionBrowserSourceMaps: false,
    turbopack: {
        rules: {
            '*.svg': [
                {
                    as: '*.js',
                    // Preserve IDs for this exact SVG file
                    condition: {
                        any: [
                            {
                                path: /.*\/assets\/images\/fox\/login-avatar.svg/,
                            },
                        ],
                    },
                    loaders: [
                        {
                            loader: '@svgr/webpack',
                            options: {
                                svgoConfig: svgoConfigNoPrefix,
                            },
                        },
                    ],
                },
                {
                    as: '*.js',
                    // Fallback: prefix IDs for all other SVGs to avoid collisions
                    loaders: [
                        {
                            loader: '@svgr/webpack',
                            options: {
                                svgoConfig,
                            },
                        },
                    ],
                },
            ],
        },
    },
})

let finalConfig = withBundleAnalyzer(nextConfig)

if (process.env.SENTRY_AUTH_TOKEN) {
    const { withSentryConfig } = require('@sentry/nextjs')

    finalConfig = withSentryConfig(finalConfig, {
        org: 'foxentry-app',
        project: 'frontend',
        sentryUrl: 'https://glitchtip.dev.fxtr.fun/',

        silent: !process.env.CI,
        widenClientFileUpload: true,
        reactComponentAnnotation: { enabled: true },

        tunnelRoute: '/api/monitoring',

        errorHandler: (err) => {
            console.warn('[Sentry] build will continue – failed to reach Sentry:', err.message)
        },
    })
}

module.exports = finalConfig
