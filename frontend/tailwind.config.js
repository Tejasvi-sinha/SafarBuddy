/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: [
		'./index.html',
		'./src/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		extend: {
			colors: {
				sky: {
					DEFAULT: '#0ea5e9',
					light: '#38bdf8',
					dark: '#0284c7',
				},
				sunset: '#fb923c',
				sand: '#f5deb3',
			},
			fontFamily: {
				title: ['Playfair Display', 'serif'],
				body: ['Inter', 'sans-serif'],
			},
		},
	},
	plugins: [],
};
