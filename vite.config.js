import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

function bundleCompositionReport() {
    return {
        name: 'rademan-bundle-composition-report',
        apply: 'build',
        generateBundle(_options, bundle) {
            const chunks = Object.values(bundle)
                .filter((output) => output.type === 'chunk')
                .sort((left, right) => right.code.length - left.code.length);

            console.log('\n[bundle] Emitted JavaScript chunks (minified bytes)');
            for (const chunk of chunks) {
                console.log('\n[bundle] ' + chunk.fileName + ': ' + chunk.code.length.toLocaleString() + ' bytes');

                const modules = Object.entries(chunk.modules)
                    .map(([id, details]) => ({
                        id,
                        bytes: details.renderedLength ?? 0,
                    }))
                    .filter((module) => module.bytes > 0)
                    .sort((left, right) => right.bytes - left.bytes);

                const packages = new Map();
                for (const module of modules) {
                    const marker = '/node_modules/';
                    const markerIndex = module.id.lastIndexOf(marker);
                    const packageName = markerIndex >= 0
                        ? module.id.slice(markerIndex + marker.length).split('/').slice(0, 2).join('/')
                        : '[application source]';
                    packages.set(packageName, (packages.get(packageName) ?? 0) + module.bytes);
                }

                console.log('[bundle] Largest package/source groups:');
                for (const [name, bytes] of [...packages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) {
                    console.log('  ' + String(bytes).padStart(9) + '  ' + name);
                }

                console.log('[bundle] Largest individual modules:');
                for (const module of modules.slice(0, 12)) {
                    const displayPath = module.id.replaceAll(String.fromCharCode(92), '/').split('/').slice(-5).join('/');
                    console.log('  ' + String(module.bytes).padStart(9) + '  ' + displayPath);
                }
            }
            console.log('');
        },
    };
}

export default defineConfig(({ mode }) => {
    const lanDevelopment = mode === 'lan';
    const browserTest = mode === 'browser-test';
    const lanHost = process.env.VITE_DEV_LAN_HOST;
    const reportBundle = process.env.RADEMAN_BUNDLE_REPORT === '1';

    if (lanDevelopment && !lanHost) {
        throw new Error('The default development workflow must provide a detected private LAN IPv4 address.');
    }

    return {
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./resources/js', import.meta.url)),
            },
        },
        plugins: [
            laravel({
                input: ['resources/css/app.css', 'resources/js/app.jsx'],
                refresh: true,
            }),
            react(),
            ...(reportBundle ? [bundleCompositionReport()] : []),
        ],
        server: browserTest
            ? {
                host: '127.0.0.1',
                port: 5173,
                strictPort: true,
                origin: 'http://127.0.0.1:5173',
                hmr: {
                    host: '127.0.0.1',
                    protocol: 'ws',
                    clientPort: 5173,
                },
            }
            : lanDevelopment
                ? {
                // Caddy is the only network-facing listener. Vite stays private.
                host: '127.0.0.1',
                port: 5173,
                strictPort: true,
                // Laravel's hot file uses this origin for every browser, including rad.localhost.
                origin: `https://${lanHost}`,
                allowedHosts: [lanHost, 'rad.localhost', 'rad.home.arpa'],
                cors: {
                    origin: ['https://rad.localhost', 'https://rad.home.arpa', `https://${lanHost}`],
                },
                hmr: {
                    host: lanHost,
                    protocol: 'wss',
                    clientPort: 443,
                    path: '/__vite_hmr',
                },
            }
            : {},
    };
});
