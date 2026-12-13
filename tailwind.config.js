/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'var(--c-obsidian)',
        cream: 'var(--c-cream)',
        surface: 'var(--c-surface)',
        surface2: 'var(--c-surface-2)',
        'surface-2': 'var(--c-surface-2)',
        lime: 'var(--c-lime)',
        'lime-soft': 'var(--c-lime-soft)',
        'lime-deep': 'var(--c-lime-deep)',
        'lime-24': 'var(--c-lime-24)',
        'lime-08': 'var(--c-lime-08)',
        ink: 'var(--c-ink)',
        ink2: 'var(--c-ink-2)',
        muted: 'var(--c-muted)',
        line: 'var(--c-line)',
        'line-strong': 'var(--c-line-strong)',
        'accent-text': 'var(--c-accent-text)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        shell: '1320px',
        prose: '68ch',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
      },
      boxShadow: {
        soft: 'var(--c-shadow-sm)',
        lift: 'var(--c-shadow-lg)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'signal-dash': {
          to: { strokeDashoffset: '0' },
        },
        'pulse-node': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
        scan: {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(220%)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'qr-scan': {
          '0%': { transform: 'translateY(-20%)', opacity: '0' },
          '12%, 86%': { opacity: '1' },
          '100%': { transform: 'translateY(320%)', opacity: '0' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(10px,-14px,0) rotate(6deg)' },
        },
      },
      animation: {
        'signal-dash': 'signal-dash 2.4s linear infinite',
        'pulse-node': 'pulse-node 3s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
        blink: 'blink 1.05s step-end infinite',
        marquee: 'marquee 34s linear infinite',
        'float-y': 'float-y 7s ease-in-out infinite',
        'qr-scan': 'qr-scan 3.6s ease-in-out infinite',
        drift: 'drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
