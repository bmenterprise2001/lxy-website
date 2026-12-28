import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { ONGOING_RENDERS } from '../data/site'

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI']

const GOLD = '#D4AF78'
const GOLD_BRIGHT = '#E6C589'
const OBSIDIAN = '#0B0A08'
const PAGE_COUNT = ONGOING_RENDERS.length
const BASE_SPEED = 0.38
const RADIUS = 4.15
const PAGE_W = 2.08
const PAGE_H = 5.05
const CURVE_R = 5.4
const FAN = 0.52

export type GrimoireSceneHandle = {
  dispose: () => void
  setPaused: (paused: boolean) => void
  jumpToPlate: (index: number) => void
  highlightChapter: (matcher: ((index: number) => boolean) | null) => void
  resize: () => void
}

type SceneOptions = {
  onActivePlate: (index: number) => void
  onPlateClick: (index: number) => void
  onReady: () => void
  onError: () => void
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load ${src}`))
    img.src = src
  })
}

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D unavailable')
  return { canvas, ctx }
}

function canvasTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / img.width, h / img.height)
  const dw = img.width * scale
  const dh = img.height * scale
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
}

function drawCornerBrackets(ctx: CanvasRenderingContext2D, w: number, h: number, inset: number, len: number) {
  ctx.strokeStyle = GOLD_BRIGHT
  ctx.lineWidth = 3
  const corners: [number, number, number, number][] = [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1],
  ]
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath()
    ctx.moveTo(x, y + sy * len)
    ctx.lineTo(x, y)
    ctx.lineTo(x + sx * len, y)
    ctx.stroke()
  }
}

function makeInnerTexture(img: HTMLImageElement) {
  const w = 1024
  const h = 1408
  const { canvas, ctx } = makeCanvas(w, h)
  ctx.fillStyle = '#1a140c'
  ctx.fillRect(0, 0, w, h)
  const border = 28
  ctx.save()
  ctx.beginPath()
  ctx.rect(border, border, w - border * 2, h - border * 2)
  ctx.clip()
  drawCover(ctx, img, border, border, w - border * 2, h - border * 2)
  ctx.restore()

  const gold = ctx.createLinearGradient(0, 0, w, h)
  gold.addColorStop(0, '#F3E0B5')
  gold.addColorStop(0.45, GOLD)
  gold.addColorStop(1, '#B58E52')
  ctx.strokeStyle = gold
  ctx.lineWidth = 18
  ctx.strokeRect(10, 10, w - 20, h - 20)
  ctx.lineWidth = 3
  ctx.strokeStyle = '#F6E7C4'
  ctx.strokeRect(24, 24, w - 48, h - 48)
  ctx.strokeStyle = 'rgba(230, 197, 137, 0.85)'
  ctx.lineWidth = 2
  ctx.strokeRect(border - 2, border - 2, w - (border - 2) * 2, h - (border - 2) * 2)
  return canvasTexture(canvas)
}

function makeOuterTexture(logo: HTMLImageElement, index: number) {
  const w = 1024
  const h = 1408
  const { canvas, ctx } = makeCanvas(w, h)

  const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.5, h * 0.72)
  bg.addColorStop(0, '#1C1812')
  bg.addColorStop(0.55, '#100E0B')
  bg.addColorStop(1, OBSIDIAN)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = GOLD
  ctx.lineWidth = 10
  ctx.strokeRect(28, 28, w - 56, h - 56)
  ctx.lineWidth = 2.5
  ctx.strokeStyle = GOLD_BRIGHT
  ctx.strokeRect(48, 48, w - 96, h - 96)
  ctx.lineWidth = 1.4
  ctx.strokeStyle = 'rgba(212, 175, 120, 0.55)'
  ctx.strokeRect(64, 64, w - 128, h - 128)
  drawCornerBrackets(ctx, w, h, 78, 54)

  ctx.fillStyle = GOLD_BRIGHT
  ctx.font = '500 42px "Cormorant Garamond", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(ROMAN[index], w / 2, 150)

  const logoW = 520
  const logoH = (logo.height / logo.width) * logoW
  ctx.drawImage(logo, (w - logoW) / 2, h * 0.34 - logoH / 2, logoW, logoH)

  ctx.fillStyle = GOLD_BRIGHT
  ctx.font = '600 46px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('LXY STUDIO', w / 2, h * 0.62)
  ctx.font = '500 28px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = GOLD
  ctx.fillText('&  CONSTRUCTION', w / 2, h * 0.62 + 46)

  ctx.strokeStyle = 'rgba(212, 175, 120, 0.7)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(w * 0.28, h * 0.7)
  ctx.lineTo(w * 0.72, h * 0.7)
  ctx.stroke()

  ctx.fillStyle = 'rgba(230, 197, 137, 0.88)'
  ctx.font = '500 22px "JetBrains Mono", monospace'
  ctx.fillText('PLAN  ·  DESIGN  ·  BUILD  ·  TRANSFORM', w / 2, h * 0.76)
  ctx.font = '500 20px "JetBrains Mono", monospace'
  ctx.fillStyle = 'rgba(212, 175, 120, 0.7)'
  ctx.fillText(`PLATE  ${ROMAN[index]}   ·   SIGNATURE RESIDENCE`, w / 2, h - 118)

  return canvasTexture(canvas)
}

function makeSpriteTexture() {
  const { canvas, ctx } = makeCanvas(64, 64)
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255, 244, 214, 1)')
  g.addColorStop(0.28, 'rgba(230, 197, 137, 0.85)')
  g.addColorStop(0.62, 'rgba(212, 175, 120, 0.22)')
  g.addColorStop(1, 'rgba(212, 175, 120, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function makeGlowTexture() {
  const { canvas, ctx } = makeCanvas(512, 512)
  const g = ctx.createRadialGradient(256, 256, 10, 256, 256, 250)
  g.addColorStop(0, 'rgba(255, 230, 179, 0.72)')
  g.addColorStop(0.35, 'rgba(235, 195, 120, 0.28)')
  g.addColorStop(1, 'rgba(11, 10, 8, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 512)
  return canvasTexture(canvas)
}

function makeHaloTexture() {
  const { canvas, ctx } = makeCanvas(512, 512)
  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 250)
  g.addColorStop(0, 'rgba(255, 236, 190, 0.9)')
  g.addColorStop(0.22, 'rgba(235, 195, 120, 0.4)')
  g.addColorStop(0.55, 'rgba(176, 124, 58, 0.14)')
  g.addColorStop(1, 'rgba(11, 10, 8, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 512)
  return canvasTexture(canvas)
}

function makeCompassTexture(kind: 'inner' | 'outer') {
  const size = 2048
  const { canvas, ctx } = makeCanvas(size, size)
  ctx.clearRect(0, 0, size, size)
  const cx = size / 2
  const cy = size / 2
  ctx.translate(cx, cy)
  ctx.strokeStyle = GOLD
  ctx.fillStyle = GOLD_BRIGHT

  if (kind === 'inner') {
    ctx.lineWidth = 6
    ctx.globalAlpha = 0.85
    ctx.beginPath()
    ctx.arc(0, 0, 760, 0, Math.PI * 2)
    ctx.stroke()
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(0, 0, 690, 0, Math.PI * 2)
    ctx.stroke()
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2
      const major = i % 6 === 0
      const inner = major ? 700 : 728
      ctx.globalAlpha = major ? 0.9 : 0.4
      ctx.lineWidth = major ? 4 : 2
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner)
      ctx.lineTo(Math.cos(a) * 760, Math.sin(a) * 760)
      ctx.stroke()
    }
    ctx.globalAlpha = 0.35
    ctx.lineWidth = 2
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * 180, Math.sin(a) * 180)
      ctx.lineTo(Math.cos(a) * 680, Math.sin(a) * 680)
      ctx.stroke()
    }
    ctx.globalAlpha = 0.55
    ctx.beginPath()
    ctx.arc(0, 0, 220, 0, Math.PI * 2)
    ctx.stroke()
  } else {
    ctx.lineWidth = 5
    ctx.globalAlpha = 0.8
    ctx.beginPath()
    ctx.arc(0, 0, 940, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([10, 16])
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(0, 0, 880, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.font = '600 54px "JetBrains Mono", monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const label = 'LXY  •  PLAN  •  DESIGN  •  BUILD  •  TRANSFORM  •  '
    const chars = label.split('')
    const radius = 910
    const step = (Math.PI * 2) / chars.length
    chars.forEach((ch, i) => {
      const a = i * step - Math.PI / 2
      ctx.save()
      ctx.rotate(a)
      ctx.translate(0, -radius)
      ctx.globalAlpha = 0.92
      ctx.fillText(ch, 0, 0)
      ctx.restore()
    })
  }

  const texture = canvasTexture(canvas)
  texture.premultiplyAlpha = false
  texture.flipY = true
  return texture
}

function createCurvedFolio() {
  const geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 36, 1)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const theta = x / CURVE_R
    pos.setX(i, Math.sin(theta) * CURVE_R)
    pos.setZ(i, (Math.cos(theta) - 1) * CURVE_R)
  }
  geo.computeVertexNormals()
  return geo
}

function wrapAngle(a: number) {
  const tau = Math.PI * 2
  return ((a % tau) + tau) % tau
}

export function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export async function createGrimoireScene(canvas: HTMLCanvasElement, options: SceneOptions): Promise<GrimoireSceneHandle> {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x0b0a08, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.16
  renderer.shadowMap.enabled = false

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x0b0a08, 0.02)

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80)
  camera.position.set(0, 0.42, 9.2)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env

  const hemi = new THREE.HemisphereLight(0xfff1d6, 0x2a2218, 0.92)
  scene.add(hemi)
  const ambient = new THREE.AmbientLight(0xfff4e4, 0.48)
  scene.add(ambient)

  const RING_RADIUS = 7.4
  const RING_HEIGHT = 1.15
  const ringLights: THREE.PointLight[] = []
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2
    const light = new THREE.PointLight(0xe8c47e, 34, 26, 1.22)
    light.position.set(Math.cos(angle) * RING_RADIUS, RING_HEIGHT, Math.sin(angle) * RING_RADIUS)
    scene.add(light)
    ringLights.push(light)
  }
  const topBounce = new THREE.PointLight(0xfff1d6, 18, 22, 1.38)
  topBounce.position.set(0, 6.4, 0)
  scene.add(topBounce)
  const bottomBounce = new THREE.PointLight(0xd4af78, 12, 18, 1.5)
  bottomBounce.position.set(0, -4.4, 0)
  scene.add(bottomBounce)
  const coreLight = new THREE.PointLight(0xffd89a, 11, 8.5, 1.75)
  coreLight.position.set(0, 0.2, 0)
  scene.add(coreLight)

  const [logo, ...renders] = await Promise.all([
    loadImage('/images/lxy-logo-mark.png'),
    ...ONGOING_RENDERS.map((r) => loadImage(r.image)),
  ])

  const book = new THREE.Group()
  book.rotation.x = THREE.MathUtils.degToRad(12)
  scene.add(book)

  const folioGeo = createCurvedFolio()
  const pages: THREE.Group[] = []
  const frontMeshes: THREE.Mesh[] = []
  const outerMats: THREE.MeshStandardMaterial[] = []
  const innerMats: THREE.MeshStandardMaterial[] = []
  const disposables: THREE.Texture[] = []

  const spine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, PAGE_H * 1.08, 24),
    new THREE.MeshStandardMaterial({
      color: 0xe6c589,
      metalness: 0.86,
      roughness: 0.22,
      emissive: 0xb58e52,
      emissiveIntensity: 0.72,
    })
  )
  book.add(spine)
  const spineGlow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, PAGE_H * 1.12, 20),
    new THREE.MeshBasicMaterial({
      color: 0xe6c589,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  )
  book.add(spineGlow)

  for (let i = 0; i < PAGE_COUNT; i++) {
    const innerMap = makeInnerTexture(renders[i])
    const outerMap = makeOuterTexture(logo, i)
    disposables.push(innerMap, outerMap)

    const innerMat = new THREE.MeshStandardMaterial({
      map: innerMap,
      emissiveMap: innerMap,
      emissive: new THREE.Color('#FFF6E8'),
      emissiveIntensity: 0.44,
      metalness: 0.06,
      roughness: 0.58,
      envMapIntensity: 0.55,
    })
    const outerMat = new THREE.MeshStandardMaterial({
      map: outerMap,
      metalness: 0.65,
      roughness: 0.28,
      envMapIntensity: 1.55,
      emissive: new THREE.Color('#E8C47E'),
      emissiveMap: outerMap,
      emissiveIntensity: 0.28,
    })
    innerMats.push(innerMat)
    outerMats.push(outerMat)

    const page = new THREE.Group()
    const front = new THREE.Mesh(folioGeo, innerMat)
    front.position.z = 0.014
    front.userData.plate = i
    const back = new THREE.Mesh(folioGeo, outerMat)
    back.rotation.y = Math.PI
    back.position.z = -0.014
    back.userData.plate = i

    const edge = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, PAGE_H * 0.985, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0xe6c589,
        metalness: 0.8,
        roughness: 0.24,
        emissive: 0xc9a05a,
        emissiveIntensity: 0.38,
      })
    )
    edge.position.x = PAGE_W * 0.5

    page.add(front, back, edge)
    const angle = (i / PAGE_COUNT) * Math.PI * 2
    const spiral = (i / PAGE_COUNT - 0.5) * 0.42
    page.position.set(Math.sin(angle) * RADIUS, spiral, Math.cos(angle) * RADIUS)
    page.rotation.y = angle + FAN
    page.userData.plate = i
    page.userData.baseY = spiral
    book.add(page)
    pages.push(page)
    frontMeshes.push(front)
  }

  const ringInnerTex = makeCompassTexture('inner')
  const ringOuterTex = makeCompassTexture('outer')
  const glowTex = makeGlowTexture()
  const haloTex = makeHaloTexture()
  const spriteTex = makeSpriteTexture()
  disposables.push(ringInnerTex, ringOuterTex, glowTex, haloTex, spriteTex)

  const rings = new THREE.Group()
  rings.position.set(0, -0.15, -2.55)
  scene.add(rings)
  const ringInner = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 9.6),
    new THREE.MeshBasicMaterial({
      map: ringInnerTex,
      transparent: true,
      depthWrite: false,
      opacity: 1,
      blending: THREE.AdditiveBlending,
    })
  )
  const ringOuter = new THREE.Mesh(
    new THREE.PlaneGeometry(11.8, 11.8),
    new THREE.MeshBasicMaterial({
      map: ringOuterTex,
      transparent: true,
      depthWrite: false,
      opacity: 1,
      blending: THREE.AdditiveBlending,
    })
  )
  rings.add(ringInner, ringOuter)

  const haloMat = new THREE.MeshBasicMaterial({
    map: haloTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 10.5), haloMat)
  halo.position.set(0, 0.1, -1.6)
  scene.add(halo)

  const floorGlow = new THREE.Mesh(
    new THREE.CircleGeometry(5.4, 64),
    new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 1,
    })
  )
  floorGlow.rotation.x = -Math.PI / 2
  floorGlow.position.y = -2.35
  scene.add(floorGlow)

  const moteCount = 120
  const motePos = new Float32Array(moteCount * 3)
  const moteSpeed = new Float32Array(moteCount)
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 10
    motePos[i * 3 + 1] = (Math.random() - 0.5) * 8
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 8
    moteSpeed[i] = 0.18 + Math.random() * 0.28
  }
  const moteGeo = new THREE.BufferGeometry()
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      map: spriteTex,
      color: 0xe6c589,
      size: 0.13,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  )
  scene.add(motes)

  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  let lastTick = performance.now()
  let frame = 0
  let disposed = false
  let paused = false
  let dragging = false
  let lastX = 0
  let downX = 0
  let downY = 0
  let moved = false
  let velocity = 0
  let seek: number | null = null
  let active = 0
  let highlight: ((index: number) => boolean) | null = null
  let pointerId = -1
  let lastPointerTime = performance.now()

  const fitCamera = () => {
    const parent = canvas.parentElement
    const w = parent?.clientWidth || canvas.clientWidth || window.innerWidth
    const h = parent?.clientHeight || canvas.clientHeight || window.innerHeight
    const aspect = w / Math.max(h, 1)
    camera.aspect = aspect
    const mobile = w < 768
    camera.fov = mobile ? 42 : 36
    const fillW = mobile ? 0.92 : 0.8
    const fillH = mobile ? 0.7 : 0.82
    const bookH = PAGE_H * 1.22
    const bookW = (RADIUS + PAGE_W * 0.42) * 2.18
    const vFov = THREE.MathUtils.degToRad(camera.fov)
    const distH = bookH / fillH / (2 * Math.tan(vFov / 2))
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)
    const distW = bookW / fillW / (2 * Math.tan(hFov / 2))
    const dist = Math.max(distH, distW) * (mobile ? 0.78 : 0.98)
    camera.position.set(0, mobile ? 0.28 : 0.38, dist)
    camera.lookAt(0, 0.04, 0)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(w, h, false)
    canvas.style.width = '100%'
    canvas.style.height = '100%'
  }

  const setActiveFromRotation = () => {
    let best = 0
    let bestZ = -Infinity
    const world = new THREE.Vector3()
    for (let i = 0; i < pages.length; i++) {
      pages[i].getWorldPosition(world)
      if (world.z > bestZ) {
        bestZ = world.z
        best = i
      }
    }
    if (best !== active) {
      active = best
      options.onActivePlate(active)
    }
    canvas.dataset.rotation = String(wrapAngle(book.rotation.y))
    canvas.dataset.active = String(active)
  }

  const applyHighlight = () => {
    for (let i = 0; i < PAGE_COUNT; i++) {
      const match = !highlight || highlight(i)
      innerMats[i].color.set(match ? 0xffffff : 0x8a8074)
      outerMats[i].color.set(match ? 0xffffff : 0x9a8b72)
      pages[i].scale.setScalar(match ? 1 : 0.94)
    }
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    dragging = true
    moved = false
    lastX = e.clientX
    downX = e.clientX
    downY = e.clientY
    pointerId = e.pointerId
    velocity = 0
    seek = null
    canvas.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - lastX
    lastX = e.clientX
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 7) moved = true
    const width = canvas.clientWidth || 1
    const delta = (dx / width) * Math.PI * 1.35
    book.rotation.y += delta
    const now = performance.now()
    const pdt = Math.max((now - lastPointerTime) / 1000, 0.008)
    lastPointerTime = now
    velocity = delta / pdt
  }

  const onPointerUp = (e: PointerEvent) => {
    if (!dragging) return
    dragging = false
    if (canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId)
    if (!moved) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(book.children, true)
      const hit = hits.find((h) => typeof h.object.userData.plate === 'number')
      if (hit) options.onPlateClick(hit.object.userData.plate as number)
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointercancel', onPointerUp)

  const tick = () => {
    if (disposed) return
    frame = requestAnimationFrame(tick)
    const now = performance.now()
    const dt = Math.min((now - lastTick) / 1000, 0.25)
    lastTick = now
    const t = now / 1000

    if (!paused && !dragging) {
      if (seek !== null) {
        const current = book.rotation.y
        let diff = seek - current
        while (diff > Math.PI) diff -= Math.PI * 2
        while (diff < -Math.PI) diff += Math.PI * 2
        book.rotation.y += diff * Math.min(1, dt * 3.4)
        if (Math.abs(diff) < 0.01) {
          book.rotation.y = seek
          seek = null
        }
      } else {
        const cruise = BASE_SPEED
        velocity += (cruise - velocity) * Math.min(1, dt * 1.8)
        book.rotation.y += velocity * dt
      }
    }

    book.position.y = Math.sin(t * 0.85) * 0.12
    for (let i = 0; i < pages.length; i++) {
      const wave = Math.sin(t * 1.15 + i * 0.55) * 0.035
      pages[i].position.y = (pages[i].userData.baseY as number) + wave
      pages[i].rotation.z = Math.sin(t * 0.7 + i * 0.4) * 0.025
    }

    ringInner.rotation.z += dt * 0.12
    ringOuter.rotation.z -= dt * 0.08
    rings.rotation.x = THREE.MathUtils.degToRad(8)
    haloMat.opacity = 0.92 + Math.sin(t * 1.1) * 0.08

    for (let i = 0; i < ringLights.length; i++) {
      const angle = (i / 4) * Math.PI * 2
      ringLights[i].position.set(
        Math.cos(angle) * RING_RADIUS,
        RING_HEIGHT + Math.sin(t * 0.7 + i) * 0.12,
        Math.sin(angle) * RING_RADIUS
      )
    }

    const positions = moteGeo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < moteCount; i++) {
      let y = positions.getY(i) + moteSpeed[i] * dt
      if (y > 4.2) y = -4.2
      positions.setY(i, y)
      positions.setX(i, positions.getX(i) + Math.sin(t + i) * 0.002)
    }
    positions.needsUpdate = true

    setActiveFromRotation()
    renderer.render(scene, camera)
  }

  const resize = () => fitCamera()
  fitCamera()
  applyHighlight()
  options.onActivePlate(0)
  options.onReady()
  tick()

  return {
    dispose: () => {
      disposed = true
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      folioGeo.dispose()
      spine.geometry.dispose()
      spineGlow.geometry.dispose()
      ringInner.geometry.dispose()
      ringOuter.geometry.dispose()
      halo.geometry.dispose()
      floorGlow.geometry.dispose()
      moteGeo.dispose()
      innerMats.forEach((m) => m.dispose())
      outerMats.forEach((m) => m.dispose())
      disposables.forEach((tex) => tex.dispose())
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
    setPaused: (value: boolean) => {
      paused = value
    },
    jumpToPlate: (index: number) => {
      const wrapped = ((index % PAGE_COUNT) + PAGE_COUNT) % PAGE_COUNT
      const pageAngle = (wrapped / PAGE_COUNT) * Math.PI * 2
      const current = book.rotation.y
      let target = -pageAngle
      while (target - current > Math.PI) target -= Math.PI * 2
      while (target - current < -Math.PI) target += Math.PI * 2
      seek = target
    },
    highlightChapter: (matcher) => {
      highlight = matcher
      applyHighlight()
    },
    resize,
  }
}
