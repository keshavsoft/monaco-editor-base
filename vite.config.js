import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    server: {
        open: '/samples/v1/single/'
    },
    worker: {
        format: 'es'
    }
});
