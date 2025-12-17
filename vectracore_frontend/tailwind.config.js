/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Manual dark mode support if needed, though design implies dark default mostly
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            },
            colors: {
                slate: {
                    950: '#0F172A', // Primary Background
                    800: '#1E293B', // Secondary Background
                    700: '#334155', // Card Background
                    600: '#475569', // Hover/Border
                    400: '#94A3B8', // Text Muted
                    300: '#CBD5E1', // Text Secondary
                    50: '#F1F5F9',  // Text Primary
                },
                cyan: {
                    500: '#06B6D4', // Accent (Primary CTA)
                    600: '#0891B2', // Hover
                    700: '#067A8E', // Active
                },
                emerald: {
                    500: '#10B981', // Success
                    600: '#059669',
                },
                amber: {
                    500: '#F59E0B', // Warning
                    600: '#D97706',
                },
                red: {
                    500: '#EF4444', // Error
                    600: '#DC2626',
                }
            },
            borderRadius: {
                'xl': '12px',
                '2xl': '16px',
            }
        },
    },
    plugins: [],
}
