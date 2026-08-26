/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // VS Code inspired theme colors
        editor: {
          bg: 'var(--editor-bg)',
          fg: 'var(--editor-fg)',
          border: 'var(--editor-border)',
          accent: 'var(--editor-accent)',
          comment: 'var(--editor-comment)',
          keyword: 'var(--editor-keyword)',
          string: 'var(--editor-string)',
          number: 'var(--editor-number)',
          function: 'var(--editor-function)',
          class: 'var(--editor-class)',
          tag: 'var(--editor-tag)',
          attr: 'var(--editor-attr)',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'cursor-blink': 'cursor-blink 1s step-end infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'typewriter': 'typewriter 2s steps(40) forwards',
      },
      keyframes: {
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'typewriter': {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.editor.fg'),
            '--tw-prose-headings': theme('colors.editor.fg'),
            '--tw-prose-links': theme('colors.editor.accent'),
            '--tw-prose-code': theme('colors.editor.fg'),
            '--tw-prose-pre-bg': theme('colors.editor.bg'),
            '--tw-prose-pre-code': theme('colors.editor.fg'),
            '--tw-prose-quote-borders': theme('colors.editor.border'),
            '--tw-prose-hr-border': theme('colors.editor.border'),
            '--tw-prose-th-borders': theme('colors.editor.border'),
            '--tw-prose-td-borders': theme('colors.editor.border'),
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};