import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    build: {
        manifest: true, // Asegúrate de que esté habilitado
      },
    plugins: [
        laravel({
            input: [
                'resources/sass/app.scss',
                'resources/js/app.jsx', // Asegúrate de que este archivo existe
            ],
            refresh: true,
        }),
        react(), // React debe estar habilitado aquí
    ],
});
