import { useEffect, useRef } from 'react'
import {
  CanvasTexture,
  CircleGeometry,
  Color,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'
import type { Texture } from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const TEXT = 'বাংলাদেশ থেকে বিশ্বে'
const FONT_SIZE = 220
const FONT = `750 ${FONT_SIZE}px 'Anek Bangla Variable', 'Anek Bangla', sans-serif`
/** How many thin copies of the letters are stacked to give them depth. */
const LAYERS = 26
const PLANE_WIDTH = 10
const DEPTH = 0.42

/* Bangladesh flag colours, plus darker greens for the sides of the letters. */
const FLAG_GREEN = '#006a4e'
const FLAG_RED = '#f42a41'

/**
 * Draws the sentence into a canvas, so the browser lays out the Bangla script properly.
 * three.js's own 3D text can't join Bangla letters or put vowel signs in the right place.
 */
function drawText(rim: boolean): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) throw new Error('No 2D canvas')
  context.font = FONT
  const width = Math.ceil(context.measureText(TEXT).width + FONT_SIZE * 0.5)
  canvas.width = width
  canvas.height = Math.ceil(FONT_SIZE * 1.6)
  context.font = FONT
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = '#fff'
  context.strokeStyle = '#fff'
  context.lineJoin = 'round'
  const x = canvas.width / 2
  const y = canvas.height * 0.54
  if (rim) {
    context.lineWidth = FONT_SIZE * 0.045
    context.strokeText(TEXT, x, y)
  }
  context.fillText(TEXT, x, y)
  return canvas
}

const toTexture = (canvas: HTMLCanvasElement): Texture => {
  const texture = new CanvasTexture(canvas)
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.anisotropy = 8
  return texture
}

/** The same wave moves every layer, so the letters ripple like a flag and keep their depth. */
const waveVertex = /* glsl */ `
  uniform float uTime;
  uniform float uZ;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    vec3 p = position;
    float phase = p.x * 0.75 - uTime * 1.5;
    p.z += uZ + sin(phase) * 0.22 + sin(p.y * 1.4 + uTime) * 0.05;
    p.y += sin(phase * 0.5) * 0.04;
    vShade = cos(phase);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const letterFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uFace;
  uniform float uTime;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    float alpha = smoothstep(0.35, 0.65, texture2D(uMap, vUv).a);
    if (alpha < 0.01) discard;
    vec3 color = mix(uColorB, uColorA, vUv.y);
    // The front face catches the light as it ripples, and a sheen sweeps across it.
    float band = abs(fract(vUv.x * 0.7 - vUv.y * 0.25 - uTime * 0.08) - 0.5);
    float sheen = smoothstep(0.06, 0.0, band) * uFace;
    color *= 0.86 + vShade * (0.14 + 0.08 * uFace);
    color += sheen * 0.55;
    gl_FragColor = vec4(color, alpha);
  }
`

const sunFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    float d = distance(vUv, vec2(0.5));
    float disc = smoothstep(0.36, 0.35, d);
    float glow = smoothstep(0.5, 0.33, d) * (0.35 + 0.08 * sin(uTime * 1.2));
    vec3 color = uColor * (0.85 + vShade * 0.15 + (0.36 - d) * 0.6);
    float alpha = max(disc, glow);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(color, alpha);
  }
`

/** The Bangla closing line as waving 3D letters in the colours of the Bangladesh flag. */
export default function ClosingLine3D({ onFail }: { onFail: () => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const host = stage.current
    if (!host) return
    let disposed = false
    let cleanup = () => {}

    void document.fonts.load(FONT, TEXT).then(() => {
      if (disposed) return
      try {
        cleanup = buildScene(host, reduced)
      } catch {
        onFail()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [reduced, onFail])

  return <div ref={stage} className="closing-3d" aria-hidden="true" />
}

function buildScene(host: HTMLDivElement, reduced: boolean): () => void {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  host.append(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.1, 100)
  const group = new Group()
  scene.add(group)

  const fillCanvas = drawText(false)
  const fill = toTexture(fillCanvas)
  const rim = toTexture(drawText(true))
  const height = PLANE_WIDTH * (fillCanvas.height / fillCanvas.width)
  const geometry = new PlaneGeometry(PLANE_WIDTH, height, 120, 12)
  const time = { value: 0 }
  const materials: ShaderMaterial[] = []

  const addLayer = (map: Texture, z: number, a: string, b: string, face: number) => {
    const material = new ShaderMaterial({
      vertexShader: waveVertex,
      fragmentShader: letterFragment,
      uniforms: {
        uTime: time,
        uZ: { value: z },
        uMap: { value: map },
        uColorA: { value: new Color(a) },
        uColorB: { value: new Color(b) },
        uFace: { value: face },
      },
      transparent: true,
      alphaToCoverage: true,
    })
    materials.push(material)
    group.add(new Mesh(geometry, material))
  }

  // The red sun from the flag, sitting behind the letters a little towards the left.
  const sunSize = height * 2
  const sunMaterial = new ShaderMaterial({
    vertexShader: waveVertex,
    fragmentShader: sunFragment,
    uniforms: { uTime: time, uZ: { value: -DEPTH - 0.5 }, uColor: { value: new Color(FLAG_RED) } },
    transparent: true,
    depthWrite: false,
  })
  materials.push(sunMaterial)
  const sunGeometry = new CircleGeometry(sunSize / 2, 64)
  const sun = new Mesh(sunGeometry, sunMaterial)
  sun.position.set(-PLANE_WIDTH * 0.06, 0, 0)
  group.add(sun)

  // Back to front: dark green sides, a red rim from the flag, then the lit green face.
  for (let i = LAYERS; i >= 2; i--) {
    const t = i / LAYERS
    const side = new Color(FLAG_GREEN).lerp(new Color('#01140d'), t).getStyle()
    addLayer(fill, -t * DEPTH, side, side, 0)
  }
  addLayer(rim, -DEPTH / LAYERS, '#ff4d61', FLAG_RED, 0)
  addLayer(fill, 0, '#6ff0b0', '#05a86e', 1)

  const resize = () => {
    const width = host.clientWidth
    const h = host.clientHeight
    renderer.setSize(width, h, false)
    camera.aspect = width / h
    // Fit the whole line across the width, with a little room at the sides.
    const fitWidth = PLANE_WIDTH * 1.08
    const fitHeight = sunSize * 0.95
    const halfFov = (camera.fov * Math.PI) / 360
    const distance = Math.max(
      fitWidth / 2 / (Math.tan(halfFov) * camera.aspect),
      fitHeight / 2 / Math.tan(halfFov),
    )
    camera.position.set(0, 0, distance + DEPTH)
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  }

  const pointer = { x: 0, y: 0 }
  const onPointer = (event: PointerEvent) => {
    const box = host.getBoundingClientRect()
    pointer.x = ((event.clientX - box.left) / box.width - 0.5) * 2
    pointer.y = ((event.clientY - box.top) / box.height - 0.5) * 2
  }
  const onLeave = () => {
    pointer.x = 0
    pointer.y = 0
  }

  let frame = 0
  let visible = false
  let last = performance.now()
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    time.value += delta
    group.rotation.y += (pointer.x * 0.28 - group.rotation.y) * 0.06
    group.rotation.x += (-0.12 + pointer.y * 0.16 - group.rotation.x) * 0.06
    renderer.render(scene, camera)
  }
  const start = () => {
    if (frame || reduced || !visible) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }

  group.rotation.x = -0.12
  time.value = 1.2
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting === true
    if (visible) start()
    else stop()
  })
  viewObserver.observe(host)
  if (!reduced) {
    host.addEventListener('pointermove', onPointer)
    host.addEventListener('pointerleave', onLeave)
  }

  return () => {
    stop()
    observer.disconnect()
    viewObserver.disconnect()
    host.removeEventListener('pointermove', onPointer)
    host.removeEventListener('pointerleave', onLeave)
    materials.forEach((material) => material.dispose())
    geometry.dispose()
    sunGeometry.dispose()
    fill.dispose()
    rim.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
