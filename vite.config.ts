import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import tailwindcss from '@tailwindcss/vite';
import svgLoader from 'vite-svg-loader';
import dts from 'unplugin-dts/vite';
import { resolve } from 'node:path';
import { cpSync } from 'node:fs';

// https://vite.dev/config/
export default defineConfig({
  publicDir: false,
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    svgLoader(),
    // One bundled dist/vuefinder.d.ts that resolves under bundler and node16/nodenext (#268).
    dts({ processor: 'vue', tsconfigPath: './tsconfig.app.json', entryRoot: 'src', cleanVueFileName: true, bundleTypes: true }),
    {
      name: 'copy-locales',
      apply: 'build',
      writeBundle: () => cpSync('src/locales', 'dist/locales', { recursive: true }),
    },
  ],
  resolve: {
    // alias: {
    //   '@': fileURLToPath(new URL('./src', import.meta.url))
    // },
  },
  build: {
    lib: {
      entry: {
        vuefinder: resolve(import.meta.dirname, 'src/index.ts'),
      },
      formats: ['es'],
      name: 'VueFinder',
      fileName: (format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into the library
      external: [
        '@nanostores/vue',
        '@nanostores/persistent',
        '@tanstack/vue-query',
        '@uppy/core',
        '@uppy/xhr-upload',
        '@uppy/locales',
        '@viselect/vanilla',
        '@floating-ui/dom',
        'mitt',
        'nanostores',
        'overlayscrollbars',
        'vanilla-lazyload',
        'vue',
        'vue-advanced-cropper',
        'vue-sonner'
      ],
      output: {
        exports: 'named',
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
});
