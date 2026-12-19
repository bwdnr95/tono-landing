import { defineConfig, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { findPage, paths } from './src/site'

export default defineConfig(({ mode }) => {
  let dev: ViteDevServer
  return {
    appType: 'mpa',
    plugins: [
      react(),
      {
        name: 'tono-html',
        apply: 'serve',
        configureServer(server) {
          dev = server
          server.middlewares.use((req, res, next) => {
            const path = (req.url || '/').split('?')[0]
            if (path === '/robots.txt') {
              res.setHeader('Content-Type', 'text/plain')
              res.end('User-agent: *\nDisallow: /\n')
              return
            }
            if (findPage(path)) req.url = '/index.html'
            next()
          })
        },
        async transformIndexHtml(html, ctx) {
          const url = (ctx.originalUrl || ctx.path).split('?')[0]
          const { render } = await dev.ssrLoadModule('/src/entry-server.tsx')
          return render(html, findPage(url) ? url : paths.home, true)
        },
      },
      {
        name: 'tono-clean-urls',
        configurePreviewServer(server) {
          server.middlewares.use((req, _res, next) => {
            const path = (req.url || '/').split('?')[0]
            if (findPage(path)) req.url = path === '/' ? '/index.html' : path + '/index.html'
            next()
          })
        },
      },
    ],
    build: { sourcemap: false },
    esbuild: { drop: mode === 'production' ? ['console', 'debugger'] : [] },
    server: {
      host: '127.0.0.1',
      port: 5177,
      proxy: { '/api': { target: 'http://localhost:8003', changeOrigin: true } },
    },
  }
})
