import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
    fonts: {
        heading: `'Playfair Display', serif`,
        body: `'Inter', sans-serif`,
    },
    colors: {
        brand: {
            50: '#E8EBF2',
            100: '#D1D7E5',
            200: '#A5B2CE',
            300: '#8D9BB8',
            400: '#6B7DA3',
            500: '#000C5C',
            600: '#000A4A',
            700: '#000838',
            800: '#000526',
            900: '#000314',
        },
        surface: {
            light: '#F7ECE7',
            white: '#FFFFFF',
            glass: 'rgba(255, 255, 255, 0.08)',
        },
    },
    styles: {
        global: {
            body: {
                bg: '#A5B2CE',
                color: '#1a1a2e',
            },
        },
    },
    components: {
        Button: {
            variants: {
                brand: {
                    bg: '#000C5C',
                    color: 'white',
                    _hover: {
                        bg: '#001080',
                        transform: 'translateY(-1px)',
                        boxShadow: '0 4px 12px rgba(0, 12, 92, 0.3)',
                    },
                    transition: 'all 0.2s ease',
                },
                brandOutline: {
                    bg: 'transparent',
                    color: '#000C5C',
                    border: '2px solid #000C5C',
                    _hover: {
                        bg: '#000C5C',
                        color: 'white',
                        transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                },
            },
        },
    },
});

export default theme;
