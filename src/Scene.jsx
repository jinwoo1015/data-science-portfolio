import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LAYERS, spread, activeLayer, ramp, mix } from './story.js'

// Blueprint: the same stack and choreography as the Apple scene, drawn as linework.
// Unlit plates are wireframe outlines; the lit plate fills in solid, like a drawing becoming a part.
const W = 3.2, H = 0.16
const LINE = '#9cc3ff', INK = '#e6efff', FILL = '#2f66b3', SIGNAL = '#ff8a3d'
const FONT = '"Archivo", "Helvetica Neue", sans-serif'

const tex = (draw, S = 1024) => {
  const c = document.createElement('canvas')
  c.width = c.height = S
  draw(c.getContext('2d'), S)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

// Plate markings: a dashed inset border, a drawing of what the layer does, and its name.
function marking(key, word) {
  return tex((g, S) => {
    g.strokeStyle = g.fillStyle = INK
    g.lineWidth = 3; g.globalAlpha = 0.45; g.setLineDash([18, 14])
    g.strokeRect(70, 70, S - 140, S - 140)
    g.setLineDash([]); g.lineWidth = 5
    if (key === 'ingest') {
      for (let y = 0; y < 12; y++) for (let x = 0; x < 14; x++) {
        const mess = Math.max(0, 1 - x / 9) * 26
        g.globalAlpha = 0.3 + 0.6 * (x / 13)
        g.beginPath(); g.arc(170 + x * 52 + Math.sin(x * 12.9 + y * 78.2) * mess, 170 + y * 46 + Math.cos(x * 39.3 + y * 11.7) * mess, 7, 0, 7); g.fill()
      }
    } else if (key === 'model') {
      const pts = [[4, 220], [6, 512], [3, 804]].map(([n, x]) => Array.from({ length: n }, (_, i) => [x, 170 + (i + 0.5) * (540 / n)]))
      g.globalAlpha = 0.3
      for (let k = 0; k < 2; k++) for (const a of pts[k]) for (const b of pts[k + 1]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke() }
      g.globalAlpha = 0.9
      for (const col of pts) for (const [x, y] of col) { g.beginPath(); g.arc(x, y, 17, 0, 7); g.stroke() }
    } else if (key === 'ship') {
      const xs = [190, 318, 446, 574, 702, 830]
      g.globalAlpha = 0.7
      g.beginPath(); g.moveTo(xs[0], 440); g.lineTo(xs[5], 440); g.stroke()
      xs.forEach((x) => { g.clearRect(x - 38, 402, 76, 76); g.strokeRect(x - 38, 402, 76, 76) })
    } else if (key === 'explain') {
      g.globalAlpha = 0.9
      ;[120, 190, 160, 260, 310, 290, 420].forEach((h, i) => g.strokeRect(180 + i * 100, 690 - h, 60, h))
      g.globalAlpha = 0.4; g.beginPath(); g.moveTo(150, 700); g.lineTo(880, 700); g.stroke()
    } else {
      // The lid: a drawing's title block.
      g.globalAlpha = 1; g.textAlign = 'center'
      g.font = `800 expanded 300px ${FONT}`; g.fillText('JC', S / 2, 560)
      g.font = `700 expanded 58px ${FONT}`; g.fillText('JINWOO CHOI', S / 2, 700)
      g.globalAlpha = 0.65; g.font = `500 expanded 34px ${FONT}`; g.fillText('DATA SCIENCE', S / 2, 770)
      g.lineWidth = 3; g.globalAlpha = 0.5
      for (const [x, y] of [[140, 140], [884, 140], [140, 884], [884, 884]]) {
        g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x + 30, y); g.moveTo(x, y - 30); g.lineTo(x, y + 30); g.stroke()
      }
    }
    if (word) {
      g.globalAlpha = 1; g.fillStyle = INK; g.textAlign = 'left'
      g.font = `700 expanded 80px ${FONT}`; g.fillText(word.toUpperCase(), 130, S - 130)
    }
  })
}

// Soft signal-orange rim around the lit plate.
const glowTex = () => tex((g, S) => {
  g.strokeStyle = SIGNAL; g.shadowColor = SIGNAL
  for (const [w, b, a] of [[12, 50, 0.45], [5, 18, 0.9], [2, 0, 1]]) {
    g.lineWidth = w; g.shadowBlur = b; g.globalAlpha = a
    g.strokeRect(S * 0.11, S * 0.11, S * 0.78, S * 0.78)
  }
}, 512)

// The drafting grid the part sits on, fading out at the edges.
const gridTex = () => tex((g, S) => {
  g.strokeStyle = LINE
  for (let i = 0; i <= S; i += S / 32) {
    const major = Math.round(i / (S / 32)) % 4 === 0
    g.globalAlpha = major ? 0.5 : 0.18; g.lineWidth = major ? 2 : 1
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, S); g.moveTo(0, i); g.lineTo(S, i); g.stroke()
  }
  g.globalCompositeOperation = 'destination-in'
  const r = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,0.5)'); r.addColorStop(1, 'rgba(0,0,0,0)')
  g.globalAlpha = 1; g.fillStyle = r; g.fillRect(0, 0, S, S)
})

export default function Scene({ progress, mobile }) {
  const group = useRef(), grid = useRef(), parts = useRef([]), born = useRef(null)
  const box = useMemo(() => new THREE.BoxGeometry(W, H, W), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(box), [box])
  const plane = useMemo(() => new THREE.PlaneGeometry(W - 0.2, W - 0.2), [])
  const halo = useMemo(() => new THREE.PlaneGeometry(W * 1.28, W * 1.28), [])
  const floor = useMemo(() => new THREE.PlaneGeometry(10, 10), [])
  const gridMat = useMemo(() => new THREE.MeshBasicMaterial({ map: gridTex(), transparent: true, depthWrite: false, toneMapped: false }), [])
  const glowMap = useMemo(glowTex, [])
  const layers = useMemo(() => [...LAYERS, { key: 'lid' }].map((l) => ({
    ...l,
    fill: new THREE.MeshStandardMaterial({ color: l.key === 'lid' ? '#24508f' : FILL, roughness: 0.55, metalness: 0.15, transparent: true, opacity: 0 }),
    line: new THREE.LineBasicMaterial({ color: LINE, transparent: true, opacity: 0 }),
    face: new THREE.MeshBasicMaterial({ map: marking(l.key, l.word), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
    glow: new THREE.MeshBasicMaterial({ map: glowMap, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    solid: 0,
  })), [glowMap])
  const k = mobile ? 0.6 : 0.95

  useFrame(({ clock }, dt) => {
    const p = progress.current, t = clock.elapsedTime
    if (born.current === null) born.current = t
    const draw = ramp(0, 0.7, t - born.current), set = ramp(0.6, 1.8, t - born.current)
    const s = spread(p), lid = ramp(0.08, 0.24, p) * (1 - ramp(0.86, 0.95, p)), act = activeLayer(p)
    const gap = mix(0.2, 0.85, s)
    const top = 4 * gap + lid * 0.7
    const e = 1 - Math.exp(-6 * dt)
    parts.current.forEach((m, i) => {
      if (!m) return
      const y = (i < 4 ? i * gap : top) + (i === act ? 0.22 : 0) - top / 2
      m.position.y += (y - m.position.y) * e
      const L = layers[i]
      // Assembled: every plate solid. During the steps only the lit plate stays solid; the rest go back to linework.
      L.solid += ((act < 0 || i === act ? 1 : 0) - L.solid) * e
      const sol = L.solid * set
      L.fill.opacity = sol
      L.fill.depthWrite = sol > 0.5
      L.line.opacity = draw * mix(i === 4 && act >= 0 ? 0.3 : 0.6, 0.95, sol)
      L.line.color.set(sol > 0.5 ? INK : LINE)
      L.face.opacity = draw * mix(i === 4 && act >= 0 ? 0.15 : 0.45, 1, sol)
      L.glow.opacity += ((i === act ? 0.85 : 0) - L.glow.opacity) * e
    })
    const g = group.current
    const side = ramp(0.12, 0.28, p) * (1 - ramp(0.84, 0.93, p))
    g.scale.setScalar(k * mix(0.94, 1, draw))
    g.position.x = mobile ? 0 : 2.1 * side
    g.position.y = (mobile ? mix(-1.2, 1.15, side) : mix(-1.55, 0, side) + Math.sin(t * 0.8) * 0.04) - (1 - draw) * 0.4
    g.rotation.x = mix(0.62, 0.42, s)
    g.rotation.y = -0.75 + p * 1.3 + t * 0.04
    grid.current.position.y = -top / 2 - 0.45
    gridMat.opacity = draw * mix(1, 0.6, s)
  })

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[-4, 6, 5]} intensity={1.5} />
      <directionalLight position={[4, -2, -4]} intensity={0.4} color={LINE} />
      <group ref={group} scale={k}>
        <mesh ref={grid} geometry={floor} material={gridMat} rotation={[-Math.PI / 2, 0, 0]} />
        {layers.map((l, i) => (
          <group key={l.key} ref={(m) => (parts.current[i] = m)} position={[0, i * 0.2 - 0.4, 0]}>
            <mesh geometry={box} material={l.fill} />
            <lineSegments geometry={edges} material={l.line} />
            <mesh geometry={plane} material={l.face} position={[0, H / 2 + 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} />
            <mesh geometry={halo} material={l.glow} rotation={[-Math.PI / 2, 0, 0]} />
          </group>
        ))}
      </group>
    </>
  )
}
