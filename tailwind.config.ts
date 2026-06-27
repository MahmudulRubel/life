import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        border: "hsl(var(--border))",
        muted: "hsl(var(--muted))",
        primary: {
          DEFAULT: "#16a34a",
          foreground: "#f0fdf4"
        },
        accent: {
          DEFAULT: "#f97316",
          foreground: "#fff7ed"
        }
      },
      boxShadow: {
        glow: "0 18px 60px rgba(22, 163, 74, 0.18)"
      }
    },
    typography: {
      DEFAULT: {
        css: {
          '--tw-prose-body': 'hsl(var(--foreground) / 0.8)',
          '--tw-prose-headings': 'hsl(var(--foreground))',
          '--tw-prose-links': '#16a34a',
          '--tw-prose-bold': 'hsl(var(--foreground))',
          '--tw-prose-quotes': 'hsl(var(--foreground) / 0.8)',
          '--tw-prose-quote-borders': '#16a34a',
          '--tw-prose-code': 'hsl(var(--foreground))',
          '--tw-prose-hr': 'hsl(var(--border))',
          '--tw-prose-th-borders': 'hsl(var(--border))',
          '--tw-prose-td-borders': 'hsl(var(--border))',
          maxWidth: 'none',
          img: {
            margin: '0',
          },
          a: {
            fontWeight: '500',
            textUnderlineOffset: '4px',
          },
          'a:hover': {
            opacity: '0.8',
          },
          h2: {
            scrollMarginTop: '6rem',
            fontWeight: '600',
            letterSpacing: '-0.025em',
          },
          h3: {
            scrollMarginTop: '6rem',
            fontWeight: '600',
            letterSpacing: '-0.025em',
          },
          ul: {
            li: {
              p: {
                margin: '0',
              },
            },
          },
          'code::before': { content: '""' },
          'code::after': { content: '""' },
          code: {
            fontWeight: '500',
            backgroundColor: 'hsl(var(--muted))',
            paddingLeft: '0.375rem',
            paddingRight: '0.375rem',
            paddingTop: '0.125rem',
            paddingBottom: '0.125rem',
            borderRadius: '0.375rem',
          },
          pre: {
            backgroundColor: 'hsl(var(--muted) / 0.5)',
            borderRadius: '0.75rem',
            border: '1px solid hsl(var(--border))',
          },
          'pre code': {
            backgroundColor: 'transparent',
            padding: '0',
          },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ]
};

export default config;
