import { defineConfig } from 'vite';

// Forward API requests to Apache during local development.
export default defineConfig({
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost',
                changeOrigin: true,
                rewrite: path => path.replace(
                    /^\/api/,
                    '/student-skill-builder/backend'
                )
            }
        }
    }
});
