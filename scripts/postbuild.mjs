import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const routes = ['services', 'projects', 'studio', 'estimator', 'contact']
for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dist, route, 'index.html'))
}
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
if (!existsSync(join(dist, 'CNAME'))) copyFileSync('public/CNAME', join(dist, 'CNAME'))
writeFileSync(join(dist, '.nojekyll'), '')
console.log('Prepared GitHub Pages route fallbacks, CNAME and .nojekyll')
