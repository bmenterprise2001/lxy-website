import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const SITE = 'https://lxyconstruction.in'
const routes = {
  services: {
    title: 'Architecture, Interior Design & Civil Services in Ahmedabad — LXY STUDIO & CONSTRUCTION',
    description:
      'Eight services under one roof in Ahmedabad: Architectural Design, Interior Design, 3D Visualization, Space Planning, Construction, Renovation, Project Management and Turnkey Solutions.',
    path: '/services/',
  },
  projects: {
    title: 'Signature Residence Project — Interior Architecture in Ahmedabad — LXY STUDIO & CONSTRUCTION',
    description:
      'Walk the Signature Residence ongoing project by LXY Studio: a 16-plate architectural grimoire, room gallery and blueprint-to-interior comparison in Ahmedabad.',
    path: '/projects/',
  },
  studio: {
    title: 'The Studio — Architecture & Interiors in Satellite, Ahmedabad — LXY STUDIO & CONSTRUCTION',
    description:
      'LXY Studio & Construction is an architecture, interior and civil atelier at 53/N, Nandanvan-5, Satellite, Ahmedabad, serving Gandhinagar and Bhavnagar.',
    path: '/studio/',
  },
  estimator: {
    title: 'Interior & Turnkey Construction Cost Estimator — Ahmedabad — LXY STUDIO & CONSTRUCTION',
    description:
      'Estimate an indicative investment range for architecture, interiors or turnkey construction in Ahmedabad, Gandhinagar and Bhavnagar with LXY Studio & Construction.',
    path: '/estimator/',
  },
  contact: {
    title: 'Book a Studio Consultation in Ahmedabad — LXY STUDIO & CONSTRUCTION',
    description:
      'Private consultation with LXY Studio & Construction at 53/N, Nandanvan-5, Satellite, Jodhpur Gam, Ahmedabad. Studio line +91 90677 00301.',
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
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${meta.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${meta.description}" />`)
}

const homeHtml = readFileSync(join(dist, 'index.html'), 'utf8')
for (const [route, meta] of Object.entries(routes)) {
  mkdirSync(join(dist, route), { recursive: true })
  writeFileSync(join(dist, route, 'index.html'), applyMeta(homeHtml, meta))
}
writeFileSync(join(dist, '404.html'), homeHtml)
if (!existsSync(join(dist, 'CNAME'))) copyFileSync('public/CNAME', join(dist, 'CNAME'))
writeFileSync(join(dist, '.nojekyll'), '')
console.log('Prepared GitHub Pages route fallbacks, SEO tags, CNAME and .nojekyll')
