// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    integrations: [react()],
    fonts: [
        {
            name: 'Plus Jakarta Sans',
            cssVariable: '--font-plus-jakarta-sans',
            provider: fontProviders.google(),
            weights: [300, 400, 500, 600],
            styles: ['normal'],
        },
        {
            name: 'Syne',
            cssVariable: '--font-syne',
            provider: fontProviders.google(),
            weights: [700, 800],
            styles: ['normal'],
        },
    ],
    vite: {
        plugins: [tailwindcss()],
        optimizeDeps: {
            include: ['react', 'react-dom', 'react-dom/client'],
        },
    }
});