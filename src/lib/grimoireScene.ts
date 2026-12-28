import * as THREE from 'three'
import { ONGOING_RENDERS } from '../data/site'
import { ROMAN } from './roman'

export { ROMAN }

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
  onSummonHud?: () => void
  onSummonComplete?: () => void
}

const SUMMON_END = 2.75
const SUMMON_HUD = 1.9
const SUMMON_SPIN = 1.42

function easeOutQuart(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return 1 - Math.pow(1 - x, 4)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function lerpAngle(a: number, b: number, t: number) {
  let diff = b - a
  while (diff > Math.PI) diff -= Math.PI * 2
  while (diff < -Math.PI) diff += Math.PI * 2
  return a + diff * t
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

function canvasTexture(canvas: HTMLCanvasElement, anisotropy: number) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  texture.generateMipmaps = true
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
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

function textureFromImage(img: HTMLImageElement, anisotropy: number) {
  const texture = new THREE.Texture(img)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  texture.generateMipmaps = true
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

function makeSharedOuterTexture(logo: HTMLImageElement, anisotropy: number) {
  const w = 512
  const h = 704
  const { canvas, ctx } = makeCanvas(w, h)

  const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.5, h * 0.72)
  bg.addColorStop(0, '#2A2318')
  bg.addColorStop(0.42, '#16130E')
  bg.addColorStop(1, OBSIDIAN)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const sheen = ctx.createLinearGradient(0, 0, w, h)
  sheen.addColorStop(0, 'rgba(255, 236, 196, 0.22)')
  sheen.addColorStop(0.28, 'rgba(230, 197, 137, 0.08)')
  sheen.addColorStop(0.55, 'rgba(11, 10, 8, 0)')
  sheen.addColorStop(1, 'rgba(181, 142, 82, 0.16)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, w, h)

  const vignette = ctx.createRadialGradient(w * 0.5, h * 0.48, h * 0.18, w * 0.5, h * 0.5, h * 0.72)
  vignette.addColorStop(0, 'rgba(11, 10, 8, 0)')
  vignette.addColorStop(1, 'rgba(11, 10, 8, 0.42)')
  ctx.fillStyle = vignette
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
  ctx.textAlign = 'center'

  const logoW = 260
  const logoH = (logo.height / logo.width) * logoW
  ctx.drawImage(logo, (w - logoW) / 2, h * 0.34 - logoH / 2, logoW, logoH)

  ctx.fillStyle = GOLD_BRIGHT
  ctx.font = '600 28px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('LXY STUDIO', w / 2, h * 0.62)
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif'
  ctx.fillStyle = GOLD
  ctx.fillText('&  CONSTRUCTION', w / 2, h * 0.62 + 28)

  ctx.strokeStyle = 'rgba(212, 175, 120, 0.7)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(w * 0.28, h * 0.7)
  ctx.lineTo(w * 0.72, h * 0.7)
  ctx.stroke()

  ctx.fillStyle = 'rgba(230, 197, 137, 0.88)'
  ctx.font = '500 13px "JetBrains Mono", monospace'
  ctx.fillText('PLAN  ·  DESIGN  ·  BUILD  ·  TRANSFORM', w / 2, h * 0.76)
  ctx.font = '500 12px "JetBrains Mono", monospace'
  ctx.fillStyle = 'rgba(212, 175, 120, 0.7)'
  ctx.fillText('SIGNATURE RESIDENCE', w / 2, h - 64)

  return canvasTexture(canvas, anisotropy)
}

function makeSpriteTexture() {
  const { canvas, ctx } = makeCanvas(32, 32)
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
  g.addColorStop(0, 'rgba(255, 244, 214, 1)')
  g.addColorStop(0.35, 'rgba(230, 197, 137, 0.7)')
  g.addColorStop(1, 'rgba(212, 175, 120, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 32, 32)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function makeCompassTexture(kind: 'inner' | 'outer', anisotropy: number) {
  const size = 512
  const { canvas, ctx } = makeCanvas(size, size)
  ctx.clearRect(0, 0, size, size)
  const cx = size / 2
  const cy = size / 2
  ctx.translate(cx, cy)
  ctx.scale(size / 2048, size / 2048)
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

  const texture = canvasTexture(canvas, anisotropy)
  texture.premultiplyAlpha = false
  texture.flipY = true
  return texture
}

function createCurvedFolio() {
  const geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 6, 1)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const theta = x / CURVE_R
    pos.setX(i, Math.sin(theta) * CURVE_R)
    pos.setZ(i, (Math.cos(theta) - 1) * CURVE_R)
  }
  pos.needsUpdate = true
  return geo
}

function wrapAngle(a: number) {
  const tau = Math.PI * 2
  return ((a % tau) + tau) % tau
}

export async function createGrimoireScene(canvas: HTMLCanvasElement, options: SceneOptions): Promise<GrimoireSceneHandle> {
  const parentWidth = canvas.parentElement?.clientWidth || window.innerWidth
  const isMobile = parentWidth < 768 || window.matchMedia('(max-width: 767px)').matches
  const anisotropy = isMobile ? 1 : 4

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    powerPreference: 'high-performance',
    stencil: false,
    preserveDrawingBuffer: false,
    depth: true,
  })
  renderer.setClearColor(0x0b0a08, 1)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.enabled = false

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x0b0a08, 0.018)

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80)
  camera.position.set(0, 0.42, 9.2)

  const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  const folioSrc = (index: number) => `/grimoire-thumbs/folio-${String(index).padStart(3, '0')}.webp`
  const logo = await loadImage('/images/lxy-logo-mark.png')
  const folioImages: HTMLImageElement[] = []
  for (let i = 0; i < PAGE_COUNT; i += 4) {
    const batch = await Promise.all(
      Array.from({ length: Math.min(4, PAGE_COUNT - i) }, (_, offset) => loadImage(folioSrc(i + offset)))
    )
    folioImages.push(...batch)
    await nextFrame()
  }

  const book = new THREE.Group()
  book.rotation.x = THREE.MathUtils.degToRad(12)
  scene.add(book)

  const folioGeo = createCurvedFolio()
  const edgeGeo = new THREE.BoxGeometry(0.035, PAGE_H * 0.985, 0.04)
  const pages: THREE.Group[] = []
  const innerMats: THREE.MeshBasicMaterial[] = []
  const disposables: THREE.Texture[] = []
  const extraGeometries: THREE.BufferGeometry[] = []

  const goldMat = new THREE.MeshBasicMaterial({ color: 0xe6c589 })
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, PAGE_H * 1.08, 12), goldMat)
  book.add(spine)
  const spineGlowMat = new THREE.MeshBasicMaterial({
    color: 0xe6c589,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  })
  const spineGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, PAGE_H * 1.12, 10), spineGlowMat)
  book.add(spineGlow)

  const sharedOuterMap = makeSharedOuterTexture(logo, anisotropy)
  disposables.push(sharedOuterMap)
  const sharedOuterMat = new THREE.MeshBasicMaterial({
    map: sharedOuterMap,
    color: 0xffffff,
  })

  for (let i = 0; i < PAGE_COUNT; i++) {
    const innerMap = textureFromImage(folioImages[i], anisotropy)
    disposables.push(innerMap)

    const innerMat = new THREE.MeshBasicMaterial({
      map: innerMap,
      color: 0xffffff,
    })
    innerMats.push(innerMat)

    const page = new THREE.Group()
    const front = new THREE.Mesh(folioGeo, innerMat)
    front.position.z = 0.014
    front.userData.plate = i
    const back = new THREE.Mesh(folioGeo, sharedOuterMat)
    back.rotation.y = Math.PI
    back.position.z = -0.014
    back.userData.plate = i

    const edge = new THREE.Mesh(edgeGeo, goldMat)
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
  }

  const ringInnerTex = makeCompassTexture('inner', anisotropy)
  const ringOuterTex = makeCompassTexture('outer', anisotropy)
  const spriteTex = makeSpriteTexture()
  disposables.push(ringInnerTex, ringOuterTex, spriteTex)

  const rings = new THREE.Group()
  rings.position.set(0, -0.15, -2.55)
  scene.add(rings)
  const ringInnerMat = new THREE.MeshBasicMaterial({
    map: ringInnerTex,
    transparent: true,
    depthWrite: false,
    opacity: 1,
    alphaTest: 0.08,
  })
  const ringOuterMat = new THREE.MeshBasicMaterial({
    map: ringOuterTex,
    transparent: true,
    depthWrite: false,
    opacity: 1,
    alphaTest: 0.08,
  })
  const ringInner = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 9.6), ringInnerMat)
  const ringOuter = new THREE.Mesh(new THREE.PlaneGeometry(11.8, 11.8), ringOuterMat)
  rings.add(ringInner, ringOuter)

  const moteCount = isMobile ? 12 : 24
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
  const moteMat = new THREE.PointsMaterial({
    map: spriteTex,
    color: 0xe6c589,
    size: isMobile ? 0.1 : 0.12,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    sizeAttenuation: true,
  })
  const motes = new THREE.Points(moteGeo, moteMat)
  scene.add(motes)

  const emberCount = isMobile ? 12 : 24
  const emberPos = new Float32Array(emberCount * 3)
  const emberSpeed = new Float32Array(emberCount)
  const emberPhase = new Float32Array(emberCount)
  for (let i = 0; i < emberCount; i++) {
    const a = Math.random() * Math.PI * 2
    const r = 0.12 + Math.random() * 0.55
    emberPos[i * 3] = Math.cos(a) * r
    emberPos[i * 3 + 1] = -2.4 + Math.random() * 1.2
    emberPos[i * 3 + 2] = Math.sin(a) * r
    emberSpeed[i] = 1.15 + Math.random() * 1.35
    emberPhase[i] = Math.random() * Math.PI * 2
  }
  const emberGeo = new THREE.BufferGeometry()
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3))
  const emberMat = new THREE.PointsMaterial({
    map: spriteTex,
    color: 0xffe2a8,
    size: 0.13,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true,
  })
  const embers = new THREE.Points(emberGeo, emberMat)
  scene.add(embers)

  const sparkMat = new THREE.MeshBasicMaterial({
    color: 0xfff1c8,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  })
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), sparkMat)
  spark.position.set(0, 0.08, 0)
  scene.add(spark)

  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xe6c589,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const shockwave = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.98, 32), shockMat)
  shockwave.rotation.x = Math.PI / 2
  shockwave.position.y = -0.08
  scene.add(shockwave)
  const shockHaloMat = new THREE.MeshBasicMaterial({
    color: 0xe6c589,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const shockHalo = new THREE.Mesh(new THREE.RingGeometry(0.42, 1.35, 32), shockHaloMat)
  shockHalo.rotation.x = Math.PI / 2.15
  shockHalo.position.y = 0.02
  scene.add(shockHalo)

  extraGeometries.push(
    spine.geometry,
    spineGlow.geometry,
    edgeGeo,
    ringInner.geometry,
    ringOuter.geometry,
    spark.geometry,
    shockwave.geometry,
    shockHalo.geometry
  )

  type PageHome = { angle: number; x: number; y: number; z: number; rotY: number }
  type PageScatter = {
    radius: number
    angle: number
    y: number
    rotX: number
    rotY: number
    rotZ: number
    delay: number
    duration: number
  }
  const homes: PageHome[] = []
  const scatters: PageScatter[] = []
  for (let i = 0; i < PAGE_COUNT; i++) {
    const angle = (i / PAGE_COUNT) * Math.PI * 2
    const spiral = (i / PAGE_COUNT - 0.5) * 0.42
    homes.push({
      angle,
      x: Math.sin(angle) * RADIUS,
      y: spiral,
      z: Math.cos(angle) * RADIUS,
      rotY: angle + FAN,
    })
    const scatterMul = 2.6 + ((i * 7) % 11) / 10
    const delay = 0.35 + (i / Math.max(PAGE_COUNT - 1, 1)) * 0.7
    scatters.push({
      radius: RADIUS * scatterMul,
      angle: angle + (i % 2 === 0 ? 0.92 : -0.78) + i * 0.09,
      y: (i % 2 === 0 ? 1 : -1) * (1.55 + (i % 5) * 0.42),
      rotX: ((i % 3) - 1) * 0.95 + (i % 2) * 0.38,
      rotY: angle + FAN + (i % 2 === 0 ? 1.15 : -1.05),
      rotZ: (i % 2 === 0 ? 1 : -1) * (0.72 + (i % 4) * 0.2),
      delay,
      duration: Math.max(0.72, 2.2 - delay),
    })
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let summonT = reducedMotion ? SUMMON_END : 0
  let summonRate = 1
  let hudNotified = reducedMotion
  let completeNotified = reducedMotion
  let fittedDist = 9.2
  let fittedY = 0.38
  let bookLift = 0
  let ringsLift = 0

  const assembled = () => summonT >= SUMMON_END - 0.001

  const applyAssembledPose = (i: number, wave: number, tilt: number) => {
    const home = homes[i]
    pages[i].position.set(home.x, home.y + wave, home.z)
    pages[i].rotation.set(0, home.rotY, tilt)
  }

  const applySummonPose = (i: number) => {
    const home = homes[i]
    const scatter = scatters[i]
    const local = (summonT - scatter.delay) / scatter.duration
    const e = easeOutQuart(local)
    const twist = (1 - e) * (1.35 + (i % 3) * 0.28)
    const angle = lerpAngle(scatter.angle, home.angle, e) + twist
    const radius = lerp(scatter.radius, RADIUS, e)
    pages[i].position.set(Math.sin(angle) * radius, lerp(scatter.y, home.y, e), Math.cos(angle) * radius)
    pages[i].rotation.set(lerp(scatter.rotX, 0, e), lerpAngle(scatter.rotY, home.rotY, e), lerp(scatter.rotZ, 0, e))
  }

  const accelerateSummon = () => {
    if (!assembled()) summonRate = Math.max(summonRate, 3.4)
  }

  if (reducedMotion) {
    rings.scale.setScalar(1)
    spark.visible = false
    for (let i = 0; i < PAGE_COUNT; i++) applyAssembledPose(i, 0, 0)
  } else {
    rings.scale.setScalar(0.15)
    ringInnerMat.opacity = 0.2
    ringOuterMat.opacity = 0.15
    for (let i = 0; i < PAGE_COUNT; i++) applySummonPose(i)
  }

  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  const world = new THREE.Vector3()
  let lastTick = performance.now()
  let frame = 0
  let disposed = false
  let paused = false
  let dragging = false
  let lastX = 0
  let downX = 0
  let downY = 0
  let moved = false
  let velocity = reducedMotion ? BASE_SPEED : SUMMON_SPIN
  let seek: number | null = null
  let active = 0
  let highlight: ((index: number) => boolean) | null = null
  let pointerId = -1
  let lastPointerTime = performance.now()
  let resizeTimer = 0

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
    if (mobile) {
      fittedDist = dist
      fittedY = 0.28
      bookLift = 0
      ringsLift = 0
    } else {
      const shortDesktop = h <= 820
      fittedDist = dist * (shortDesktop ? 1.44 : 1.28)
      fittedY = 0.38
      bookLift = shortDesktop ? 0.18 : 0.16
      ringsLift = shortDesktop ? 0.34 : 0.2
    }
    rings.position.y = -0.15 + ringsLift
    const pull = assembled() ? 0 : 1 - easeOutQuart(Math.min(1, summonT / 2.35))
    camera.position.set(0, fittedY, fittedDist * (1 + 0.58 * pull))
    camera.lookAt(0, 0.04, 0)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5))
    renderer.setSize(w, h, false)
    canvas.style.width = '100%'
    canvas.style.height = '100%'
  }

  const setActiveFromRotation = () => {
    let best = 0
    let bestZ = -Infinity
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
      pages[i].scale.setScalar(match ? 1 : 0.94)
    }
    sharedOuterMat.color.set(highlight ? 0xd8c7a4 : 0xffffff)
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    accelerateSummon()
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
    if (!moved && assembled()) {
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

  let looping = false
  let onScreen = true

  const stopLoop = () => {
    looping = false
    cancelAnimationFrame(frame)
  }

  const startLoop = () => {
    if (disposed || looping || document.hidden || !onScreen) return
    looping = true
    lastTick = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const tick = () => {
    if (disposed || !looping) return
    frame = requestAnimationFrame(tick)
    const now = performance.now()
    const dt = Math.min((now - lastTick) / 1000, 0.05)
    lastTick = now
    const t = now / 1000

    if (!reducedMotion && summonT < SUMMON_END) {
      summonT = Math.min(SUMMON_END, summonT + dt * summonRate)
    }
    const summoning = summonT < SUMMON_END
    canvas.dataset.summon = summoning ? 'summoning' : 'assembled'
    canvas.dataset.summonT = summonT.toFixed(2)

    if (!hudNotified && summonT >= SUMMON_HUD) {
      hudNotified = true
      options.onSummonHud?.()
    }
    if (!completeNotified && !summoning) {
      completeNotified = true
      options.onSummonComplete?.()
    }

    if (!paused && !dragging) {
      if (seek !== null && !summoning) {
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
        const cruise = summoning
          ? lerp(SUMMON_SPIN, BASE_SPEED, easeOutQuart(summonT / SUMMON_END))
          : BASE_SPEED
        velocity += (cruise - velocity) * Math.min(1, dt * (summoning ? 3.2 : 1.8))
        book.rotation.y += velocity * dt
      }
    }

    const pull = summoning ? 1 - easeOutQuart(Math.min(1, summonT / 2.35)) : 0
    camera.position.set(0, fittedY, fittedDist * (1 + 0.58 * pull))
    camera.lookAt(0, 0.04, 0)

    book.position.y = bookLift + Math.sin(t * 0.85) * 0.12
    for (let i = 0; i < pages.length; i++) {
      const wave = Math.sin(t * 1.15 + i * 0.55) * 0.035
      const tilt = Math.sin(t * 0.7 + i * 0.4) * 0.025
      if (summoning) {
        applySummonPose(i)
        const settle = easeOutQuart((summonT - 1.85) / 0.9)
        pages[i].position.y += wave * settle
        pages[i].rotation.z += tilt * settle
      } else {
        applyAssembledPose(i, wave, tilt)
      }
    }

    const seal = reducedMotion ? 1 : easeOutQuart(Math.min(1, summonT / 0.55))
    rings.scale.setScalar(0.15 + 0.85 * seal)
    ringInnerMat.opacity = 0.2 + 0.8 * seal
    ringOuterMat.opacity = 0.15 + 0.85 * seal
    const igniteSpin = summoning ? (1 - seal) * 2.8 + 0.4 : 0
    ringInner.rotation.z += dt * (0.12 + igniteSpin)
    ringOuter.rotation.z -= dt * (0.08 + igniteSpin * 0.72)
    rings.rotation.x = THREE.MathUtils.degToRad(8)

    const shockActive = summonT >= 2.1
    const shockT = shockActive ? Math.min(1, (summonT - 2.1) / 0.65) : 0
    const shockEase = easeOutQuart(shockT)
    const flare = shockActive ? Math.sin(Math.min(1, shockT) * Math.PI) : 0
    spark.scale.setScalar(0.55 + seal * 1.35 + flare * 0.8)
    sparkMat.opacity = summoning ? 0.35 + (1 - seal) * 0.6 + flare * 0.4 : 0
    spark.visible = summoning || flare > 0.02
    spineGlowMat.opacity = 0.22 + flare * 0.28
    goldMat.color.setHex(flare > 0.2 ? 0xf0d7a0 : 0xe6c589)

    shockwave.visible = shockActive && shockT < 1
    shockHalo.visible = shockwave.visible
    if (shockActive) {
      const radius = 0.7 + shockEase * 7.4
      shockwave.scale.setScalar(radius)
      shockHalo.scale.setScalar(radius * 0.92)
      shockMat.opacity = (1 - shockEase) * 0.85
      shockHaloMat.opacity = (1 - shockEase) * 0.42
    }

    const positions = moteGeo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < moteCount; i++) {
      let y = positions.getY(i) + moteSpeed[i] * dt
      if (y > 4.2) y = -4.2
      positions.setY(i, y)
    }
    positions.needsUpdate = true

    const emberPositions = emberGeo.attributes.position as THREE.BufferAttribute
    const emberLife = summoning ? Math.max(0, 1 - Math.max(0, summonT - 1.7) / 1.05) : 0
    emberMat.opacity = emberLife * (0.35 + seal * 0.65)
    embers.visible = emberLife > 0.02
    if (embers.visible) {
      for (let i = 0; i < emberCount; i++) {
        let y = emberPositions.getY(i) + emberSpeed[i] * dt * 1.35
        if (y > 3.6) y = -2.6
        emberPositions.setY(i, y)
        emberPositions.setX(i, emberPositions.getX(i) + Math.sin(t * 1.4 + emberPhase[i]) * 0.004)
      }
      emberPositions.needsUpdate = true
    }

    setActiveFromRotation()
    renderer.render(scene, camera)
  }

  const resize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => fitCamera(), 80)
  }
  fitCamera()
  applyHighlight()
  options.onActivePlate(0)
  options.onReady()
  if (reducedMotion) {
    options.onSummonHud?.()
    options.onSummonComplete?.()
  }

  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      onScreen = !!entry?.isIntersecting
      if (onScreen) startLoop()
      else stopLoop()
    },
    { threshold: 0.05 }
  )
  visibilityObserver.observe(canvas)

  const onVisibility = () => {
    if (document.hidden) stopLoop()
    else startLoop()
  }
  document.addEventListener('visibilitychange', onVisibility)
  startLoop()

  return {
    dispose: () => {
      disposed = true
      stopLoop()
      window.clearTimeout(resizeTimer)
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      folioGeo.dispose()
      moteGeo.dispose()
      emberGeo.dispose()
      extraGeometries.forEach((geo) => geo.dispose())
      innerMats.forEach((m) => m.dispose())
      sharedOuterMat.dispose()
      goldMat.dispose()
      spineGlowMat.dispose()
      ringInnerMat.dispose()
      ringOuterMat.dispose()
      sparkMat.dispose()
      shockMat.dispose()
      shockHaloMat.dispose()
      moteMat.dispose()
      emberMat.dispose()
      disposables.forEach((tex) => tex.dispose())
      renderer.dispose()
    },
    setPaused: (value: boolean) => {
      paused = value
      if (paused) stopLoop()
      else startLoop()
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
