/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090B10',
          sidebar: '#0D1017',
          surface: '#11151D',
          elevated: '#171C26',
          hover: '#1C2330',
          border: '#252C39',
          borderStrong: '#343D4D',
          text: '#F3F5F9',
          textSecondary: '#A3ADBD',
          textMuted: '#778397',
        },
        brand: {
          blue: '#6487FF',
          violet: '#A78BFA',
          cyan: '#64D8E8',
        },
        status: {
          success: '#55C99A',
          warning: '#E7B96A',
          error: '#F07883',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        'elevated': '0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 2px 6px -1px rgba(0, 0, 0, 0.2)',
        'modal': '0 20px 40px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'glow-blue': '0 0 30px -5px rgba(100, 135, 255, 0.15)',
      }
    },
  },
  plugins: [],
}
