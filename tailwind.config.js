import { nextui } from '@nextui-org/react';

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{js,ts,jsx,tsx}', './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontSize: {
                tiny: '0.65rem' // 10.4px
            }
        },
        screens: {
            'h-small': {
                raw: '(max-height: 670px)'
            }
        }
    },
    darkMode: 'class',
    plugins: [
        nextui({
            prefix: 'nextui', // prefix for themes variables
            addCommonColors: false, // override common colors (e.g. "blue", "green", "pink").
            defaultTheme: 'light', // default theme from the themes object
            defaultExtendTheme: 'dark', // default theme to extend on custom themes
            layout: {
                radius: {
                    medium: '16px',
                    small: '16px'
                }
            }, // common layout tokens (applied to all themes)
            themes: {
                light: {
                    layout: {}, // dark theme layout tokens
                    colors: {
                        content1: {
                            DEFAULT: '#EFEFEF'
                        },
                        primary: {
                            DEFAULT: '#252626'
                        },
                        secondary: {
                            DEFAULT: '#e9e'
                        },
                        default: {
                            100: '#FFFFFF66',
                            200: 'rgba(255,255,255,0.73)',
                            300: '#FFFFFF9C'
                        }
                    }
                }
            }
        })
    ]
};
