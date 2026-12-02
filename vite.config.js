import { defineConfig } from 'vite';

export default defineConfig({
    root: 'src/v2',
    base: './',
    server: {
        open: '/'
    },
    worker: {
        format: 'es'
    },
    build: {
        outDir: '../../dist',
        emptyOutDir: true,
        sourcemap: true
    }
});
