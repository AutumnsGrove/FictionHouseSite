/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				// Grove green palette
				primary: {
					DEFAULT: 'hsl(142, 43%, 35%)',
					50: 'hsl(142, 43%, 95%)',
					100: 'hsl(142, 43%, 90%)',
					200: 'hsl(142, 43%, 80%)',
					300: 'hsl(142, 43%, 65%)',
					400: 'hsl(142, 43%, 50%)',
					500: 'hsl(142, 43%, 35%)',
					600: 'hsl(142, 43%, 28%)',
					700: 'hsl(142, 43%, 22%)',
					800: 'hsl(142, 43%, 16%)',
					900: 'hsl(142, 43%, 10%)'
				}
			},
			fontFamily: {
				sans: ['Lexend', 'system-ui', 'sans-serif'],
				serif: ['Merriweather', 'Georgia', 'serif']
			}
		}
	},
	plugins: []
};
