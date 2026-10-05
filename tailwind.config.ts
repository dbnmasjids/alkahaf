import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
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
				'islamic-green': 'hsl(var(--islamic-green))',
				'islamic-green-light': 'hsl(var(--islamic-green-light))',
				'dark-red': 'hsl(var(--dark-red))',
				'dark-yellow': 'hsl(var(--dark-yellow))',
				
				// Themed section colors
				'insights': {
					primary: 'hsl(var(--insights-primary))',
					light: 'hsl(var(--insights-light))',
					accent: 'hsl(var(--insights-accent))',
				},
				'audio': {
					primary: 'hsl(var(--audio-primary))',
					light: 'hsl(var(--audio-light))',
					accent: 'hsl(var(--audio-accent))',
				},
				'welfare': {
					primary: 'hsl(var(--welfare-primary))',
					light: 'hsl(var(--welfare-light))',
					accent: 'hsl(var(--welfare-accent))',
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			backgroundImage: {
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-accent': 'var(--gradient-accent)',
			},
			boxShadow: {
				'elegant': 'var(--shadow-elegant)',
				'hover': 'var(--shadow-hover)',
			},
			transitionProperty: {
				'smooth': 'var(--transition-smooth)',
			},
			fontFamily: {
				'sans': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				'display': ['Fraunces', 'Georgia', 'serif'],
				'arabic': ['Noto Sans Arabic', 'sans-serif'],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				nudge: {
					'0%, 100%': { transform: 'translateY(0)' },
					'30%': { transform: 'translateY(-8px)' },
					'50%': { transform: 'translateY(0)' },
					'65%': { transform: 'translateY(-3px)' },
					'80%': { transform: 'translateY(0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				nudge: 'nudge 1s ease-in-out 3'
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
