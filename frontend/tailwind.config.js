/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Phoenix palette (Dec 21, 2026): fire orange scale anchored on the
        // Phoenix Websites AI brand colors, plus the obsidian background.
        fire: {
          50: '#FFF3EC', 100: '#FFE4D5', 200: '#FFC9AD', 300: '#FFA375',
          400: '#FF7A3D', 500: '#FF4D00', 600: '#EA580C', 700: '#C2410C',
          800: '#7C2D12', 900: '#431407', 950: '#240A02'
        },
        obsidian: '#020205'
      },
      // Design tokens (Dec 22, 2026): Material Design 3 adaptive layout
      // spec, distilled in DESIGN.md at the repo root. Spacing stays on
      // Tailwind's 4px base scale; only the missing steps and the named
      // scales below are added. Brand colors above do not change.
      spacing: {
        21: '5.25rem'
      },
      fontSize: {
        tiny: 'var(--fs-tiny)',
        'label-sm': 'var(--fs-label-sm)'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '3.5rem',
        '8xl': '4rem',
        'card-inner': '2.8rem'
      },
      letterSpacing: {
        'label-sm': '0.2em',
        label: '0.3em',
        'label-md': '0.35em',
        'label-lg': '0.4em',
        'label-xl': '0.5em'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          'from': { opacity: '0', transform: 'translateX(-30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          'from': { opacity: '0', transform: 'translateX(30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.92)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        }
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slideInLeft': 'slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slideInRight': 'slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scaleIn': 'scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }
    },
  },
  plugins: [],
}
