/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Configure the content paths to include all your component files.
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#2E7D6F',
                    light: '#4DB3A4',
                    dark: '#1E5A4F',
                },
                secondary: '#8BC4B8',
                accent: {
                    DEFAULT: '#C8E6C9',
                    soft: '#E8F5E9',
                },
                background: '#F5FAF8',
                surface: '#FFFFFF',
                text: {
                    DEFAULT: '#1A3C34',
                    light: '#4A6B62',
                    muted: '#7A9B92',
                },
                border: '#D4E5E0',
            },
            fontFamily: {
                // We'll rely on default system fonts for now, or custom fonts if needed later
                sans: ['Inter_400Regular', 'System'],
            },
        },
    },
    plugins: [],
}
