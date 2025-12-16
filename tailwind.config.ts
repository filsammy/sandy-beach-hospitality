import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "#FD883F", // Brand Orange
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#F6EFE8", // Brand Cream/Off-white
                    foreground: "#000000",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "#FD883F",
                    foreground: "#FFFFFF",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                'brand-orange': '#FD883F',
                ocean: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                    950: '#082f49',
                },
                sand: {
                    50: '#fdfbf7',
                    100: '#f9f5eb',
                    200: '#f1e8d5',
                    300: '#e8daba',
                    400: '#dec698',
                    500: '#d1ac72',
                    600: '#c29255',
                    700: '#a27643',
                    800: '#85603b',
                    900: '#6c4e33',
                },
            },
            fontFamily: {
                sans: ['var(--font-roboto)', 'system-ui', 'sans-serif'],
                serif: ['var(--font-roboto-slab)', 'Georgia', 'serif'],
                display: ['var(--font-roca)', 'serif'],
            },
        },
    },
    plugins: [],
};
export default config;
