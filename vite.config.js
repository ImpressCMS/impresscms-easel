import { defineConfig } from 'vite'
import icmsTheme from '@impresscms/vite-plugin-icms-theme'

export default defineConfig({
    plugins: [
        icmsTheme({
            entries: ['js/theme.js'],
            exclude: ['index.html'],
        }),
    ],
})
