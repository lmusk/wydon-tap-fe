import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import svgr from 'vite-plugin-svgr';
// import basicSsl from "@vitejs/plugin-basic-ssl";
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
    base: '/',
    plugins: [
        react(),
        svgr({ include: '**/*.svg' }),
        nodePolyfills({
            globals: {
                Buffer: true,
                process: true
            }
        })
    ],
    define: {
        global: {}
    },
    optimizeDeps: {
        include: ['buffer', 'process']
    },
    css: {
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler' // or "modern"
            }
        }
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            '@components': path.resolve(__dirname, 'src/components'),
            '@utils': path.resolve(__dirname, 'src/utils'),
            '@panels': path.resolve(__dirname, 'src/panels'),
            '@store': path.resolve(__dirname, 'src/store'),
            '@telegram': path.resolve(__dirname, 'src/telegram'),
            '@hooks': path.resolve(__dirname, 'src/hooks'),
            '@types': path.resolve(__dirname, 'src/types'),
            '@assets': path.resolve(__dirname, 'src/assets')
        }
    }
});
