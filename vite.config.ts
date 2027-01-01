import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** "npm run build:preview": bütün siteyi çift tıklayınca açılan tek bir HTML dosyasına koyar */
const singleFile: Plugin = {
  name: 'tek-dosya',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = Object.values(bundle).find((f) => f.fileName === 'index.html')
    if (html?.type !== 'asset') return
    let out = String(html.source)
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk') {
        const code = file.code.replace(/<\/script/g, '<\\/script')
        out = out.replace(/<script type="module"[^>]*><\/script>/, '')
        out = out.replace('</body>', () => `<script type="module">${code}</script>\n</body>`)
      } else if (file.fileName.endsWith('.css')) {
        out = out.replace(/<link rel="stylesheet" crossorigin[^>]*>/, () => `<style>${String(file.source)}</style>`)
      } else continue
      delete bundle[file.fileName]
    }
    html.source = out
  },
}

export default defineConfig(({ mode }) => {
  const preview = mode === 'onizleme'
  return {
    plugins: [react(), tailwindcss(), preview && singleFile],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    /* public/logo.png yüklenince sağ üstte kendiliğinden görünür */
    define: { __HAS_LOGO__: existsSync('public/logo.png') },
    publicDir: preview ? false : 'public',
    build: { outDir: preview ? 'onizleme' : 'dist', emptyOutDir: true, modulePreload: { polyfill: false },
      /* Önizleme tek dosya olduğu için sonradan yüklenen parçalar da içine konur */
      ...(preview && { rolldownOptions: { output: { codeSplitting: false } } }) },
  }
})
