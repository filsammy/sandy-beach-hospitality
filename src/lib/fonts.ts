/**
 * Font Configuration
 * Centralized font imports using next/font/google
 */

import { Roboto, Roboto_Slab } from 'next/font/google';

export const roboto = Roboto({
    subsets: ['latin'],
    weight: ['100', '300', '400', '500', '700', '900'],
    variable: '--font-roboto',
    display: 'swap',
});

export const robotoSlab = Roboto_Slab({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
    variable: '--font-roboto-slab',
    display: 'swap',
});
