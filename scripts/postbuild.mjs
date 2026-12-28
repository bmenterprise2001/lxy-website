import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const SITE = 'https://lxyconstruction.in'
const OG_IMAGE = `${SITE}/og-lxy-studio.jpg`
const routes = {
  services: {
    title: 'Design & Build Services in Ahmedabad | LXY Studio',
    description:
      'Architecture, interiors, 3D visualization, space planning, construction, renovation and turnkey delivery from one Ahmedabad studio for local homes.',
    path: '/services/',
  },
  projects: {
    title: 'Signature Residence Project in Ahmedabad | LXY Studio',
    description:
      'Walk the Signature Residence in Ahmedabad: a 16-plate 3D grimoire, room gallery and blueprint-to-interior comparison by LXY Studio and Construction.',
    path: '/projects/',
  },
  studio: {
    title: 'Architecture Studio in Satellite Ahmedabad | LXY Studio',
    description:
      'LXY Studio & Construction is an architecture, interior and civil atelier at Nandanvan-5, Satellite, Ahmedabad, serving Gandhinagar and Bhavnagar.',
    path: '/studio/',
  },
  estimator: {
    title: 'Interior Cost Estimator for Ahmedabad | LXY Studio',
    description:
      'Estimate an indicative investment range for architecture, interiors or turnkey construction in Ahmedabad, Gandhinagar and Bhavnagar with LXY Studio.',
    path: '/estimator/',
  },
  contact: {
    title: 'Book a Studio Consultation in Ahmedabad | LXY Studio',
    description:
      'Book a private studio consultation with LXY Studio and Construction at 53/N, Nandanvan-5, Satellite, Ahmedabad. Call the studio on +91 90677 00301.',
    path: '/contact/',
  },
}

function applyMeta(html, meta) {
  const url = `${SITE}${meta.path}`
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${meta.description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${OG_IMAGE}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${meta.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${meta.description}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${OG_IMAGE}" />`)
    .replace(/\s*<link rel="preload" as="image" href="\/grimoire-poster\.webp" fetchpriority="high" \/>/, '')
    .replace(/\s*<img\s+id="lcp-poster"[\s\S]*?\/>/, '')
}

const homeHtml = readFileSync(join(dist, 'index.html'), 'utf8')
for (const [route, meta] of Object.entries(routes)) {
  mkdirSync(join(dist, route), { recursive: true })
  writeFileSync(join(dist, route, 'index.html'), applyMeta(homeHtml, meta))
}
writeFileSync(join(dist, '404.html'), applyMeta(homeHtml, {
  title: 'Page Not Found | LXY Studio',
  description: 'The requested page could not be found on the LXY Studio and Construction website in Ahmedabad.',
  path: '/404.html',
}))
if (!existsSync(join(dist, 'CNAME'))) copyFileSync('public/CNAME', join(dist, 'CNAME'))
writeFileSync(join(dist, '.nojekyll'), '')
console.log('Prepared GitHub Pages route fallbacks, SEO tags, CNAME and .nojekyll')
