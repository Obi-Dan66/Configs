import type { Config } from 'tailwindcss'

export default {
  content: ['./src/app/**/*.{html,js,jsx,ts,tsx}', './index.html'],
  theme: {
    extend: {
      colors: {
        'owner-purple': '#8B5CF6',
      },
    },
  },
  prefix: 'tw-',
  corePlugins: {
    preflight: false,
  },
  plugins: [],
} satisfies Config
