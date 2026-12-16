// The shared motion engine. Every concept uses it, so the scroll and camera behave the same everywhere;
// only the world, layout and type change per concept.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { STOPS } from './stops.js'

export const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const mobile = window.innerWidth < 768
export const ext = { target: '_blank', rel: 'noopener' }

// Stations sit on one winding path down -z, alternating sides: x = -6cos(πz/GAP) passes through every station.
export const GAP = 11
export const pathX = (z) => -6 * Math.cos((Math.PI * z) / GAP)
export const STATION_XZ = STOPS.map((_, i) => [pathX(-GAP * i), -GAP * i])
export const END_Z = -GAP * (STOPS.length - 1)
export const SECTIONS = STOPS.length + 2 // hero + stops + contact

// Scroll position as a float section index over every `.sec` (0 = hero, 1..n = stops, n + 1 = contact).
export function useScrollProgress() {
  const progress = useRef(0)
  useEffect(() => {
    const secs = [...document.querySelectorAll('.sec')]
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35
      let i = 0
      while (i < secs.length - 1 && secs[i + 1].offsetTop <= y) i++
      const top = secs[i].offsetTop, h = secs[i].offsetHeight
      progress.current = Math.min(Math.max(i + (y - top) / h - 0.5, 0), secs.length - 1)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return progress
}

// Canvas text is drawn once, so the 3D waits until these fonts are loaded.
// With `href`, the stylesheet is added first and the fonts are requested once it has loaded.
export function useFonts(specs, href) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const load = () => Promise.all(specs.map((f) => document.fonts.load(f))).finally(() => setReady(true))
    if (!href) { load(); return }
    const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href, onload: load, onerror: () => setReady(true) })
    document.head.appendChild(l)
  }, []) // eslint-disable-line
  return ready
}

// Eases the camera along keyframes (one per section) with the same smootherstep + damping in every concept.
export function CameraRig({ progress, keys }) {
  const aim = useMemo(() => new THREE.Vector3(...keys[0].look), [keys])
  const a1 = useMemo(() => new THREE.Vector3(), [])
  const a2 = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera }, dt) => {
    const s = progress.current
    const a = Math.min(Math.floor(s), keys.length - 1)
    const b = Math.min(a + 1, keys.length - 1)
    const f = THREE.MathUtils.smootherstep(s - a, 0, 1)
    const k = 1 - Math.exp(-5 * dt)
    camera.position.lerp(a1.fromArray(keys[a].pos).lerp(a2.fromArray(keys[b].pos), f), k)
    aim.lerp(a1.fromArray(keys[a].look).lerp(a2.fromArray(keys[b].look), f), k)
    camera.lookAt(aim)
  })
  return null
}

// Frame-synced DOM updates without React renders (HUD readouts, rails).
export function useTicker(fn) {
  useEffect(() => {
    let id
    const loop = () => { fn(); id = requestAnimationFrame(loop) }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, []) // eslint-disable-line
}
