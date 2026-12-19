import { build } from 'vite'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// Build a complete response for each public URL. No client-side router or hydration required.
const preview = process.argv.includes('--preview') || process.env.VERCEL_ENV === 'preview'
const outDir = process.argv.includes('--preview') ? 'dist-review' : 'dist'
await build({ build: { outDir } })
await build({
  publicDir: false,
  build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', rollupOptions: { output: { format: 'es' } } },
  logLevel: 'warn',
})
const { urls, names, sitemap, render } = await import('./dist-ssr/entry-server.js')
if (new Set(urls).size !== urls.length) throw Error('Duplicate public route')
const template = await readFile(join(outDir, 'index.html'), 'utf8')
for (const path of urls) {
  const html = render(template, path, preview)
  const destination = join(outDir, path.slice(1))
  await mkdir(destination, { recursive: true })
  await writeFile(join(destination, 'index.html'), html)
}
if (preview) await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
else await writeFile(join(outDir, 'sitemap.xml'), sitemap)
console.log('Rendered', urls.length, preview ? 'private pages' : 'public pages and sitemap')

if (process.argv.includes('--preview')) {
  const switcher = (await readFile('review.html', 'utf8'))
    .replace('/*REVIEW_URLS*/[]', JSON.stringify(urls))
    .replace('/*REVIEW_NAMES*/[]', JSON.stringify(names))
  await writeFile(join(outDir, 'review.html'), switcher)
}
