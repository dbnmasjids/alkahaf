import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				gold: {
					DEFAULT: 'hsl(var(--gold))',
					deep: 'hsl(var(--gold-deep))',
				},
				'dark-yellow': 'hsl(var(--dark-yellow))',
				insights: { primary: 'hsl(var(--insights-primary))' },
				audio: { primary: 'hsl(var(--audio-primary))' },
				welfare: { primary: 'hsl(var(--welfare-primary))' },
			},
			fontFamily: {
				'sans': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				'display': ['Fraunces', 'Georgia', 'serif'],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				nudge: {
					'0%, 100%': { transform: 'translateY(0)' },
					'30%': { transform: 'translateY(-8px)' },
					'50%': { transform: 'translateY(0)' },
					'65%': { transform: 'translateY(-3px)' },
					'80%': { transform: 'translateY(0)' }
				},
				'ken-burns': {
					from: { transform: 'scale(1.15)' },
					to: { transform: 'scale(1)' }
				},
				rise: {
					from: { opacity: '0', transform: 'translateY(28px)', filter: 'blur(8px)' },
					to: { opacity: '1', transform: 'none', filter: 'blur(0)' }
				},
				'tracking-in': {
					from: { opacity: '0', letterSpacing: '0.5em', filter: 'blur(10px)' }
				},
				'draw-line': {
					from: { transform: 'scaleX(0)' },
					to: { transform: 'scaleX(1)' }
				},
				'drop-in': {
					from: { opacity: '0', transform: 'translateY(-100%)' },
					to: { opacity: '1', transform: 'none' }
				},
				'intro-logo': {
					from: { opacity: '0', transform: 'scale(0.82)', filter: 'blur(12px)' },
					to: { opacity: '1', transform: 'scale(1)', filter: 'blur(0)' }
				},
				'fade-in': {
					from: { opacity: '0' },
					to: { opacity: '1' }
				},
				sheen: {
					from: { transform: 'translateX(-100%) skewX(-20deg)' },
					to: { transform: 'translateX(400%) skewX(-20deg)' }
				}
			},
			animation: {
				nudge: 'nudge 1s ease-in-out 3',
				'ken-burns': 'ken-burns 9s cubic-bezier(0.22, 1, 0.36, 1) both',
				rise: 'rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
				'tracking-in': 'tracking-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
				'draw-line': 'draw-line 1s cubic-bezier(0.65, 0, 0.35, 1) both',
				'drop-in': 'drop-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
				'intro-logo': 'intro-logo 1s cubic-bezier(0.22, 1, 0.36, 1) both',
				'fade-in': 'fade-in 1s ease-out both',
				sheen: 'sheen 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.6s both'
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
