/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        navy: {
          950: '#050A18',
          900: '#0A1128',
          800: '#0F172A',
        },
        neon: {
          cyan: '#22D3EE',
          blue: '#3B82F6',
        },
        // DESIGN.md(Miro 브랜드 시스템)의 실제 색상 토큰으로 치환한 다크 테마 액센트.
        // 기존 클래스명(cyan/rose/emerald/amber/blue/indigo)은 그대로 두고 팔레트만 브랜드 색상으로 교체한다.
        cyan: {
          100: '#E3E7FF',
          200: '#BDC8FF',
          300: '#5B76FE', // brand blue-450
          400: '#4262FF', // brand-blue
          500: '#2A41B6', // brand blue-pressed
        },
        rose: {
          200: '#FFC6C6', // brand coral-light
          300: '#FF9999', // brand-coral
          400: '#CF6B6B',
          500: '#A84545',
          950: '#600000', // brand coral-dark
        },
        emerald: {
          300: '#59CEA4',
          400: '#00B473', // brand success-accent
        },
        amber: {
          300: '#FFD02F', // brand-yellow
          400: '#FCB900', // brand yellow-deep
        },
        blue: {
          300: '#63D3CC',
          400: '#0FBCB0', // brand-teal
          600: '#187574', // brand moss-dark
        },
        indigo: {
          600: '#8C7786', // brand-rose를 어둡게 눌러 블롭 글로우용으로 사용
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(66, 98, 255, 0.35)',
        'glow-lg': '0 0 40px rgba(66, 98, 255, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
