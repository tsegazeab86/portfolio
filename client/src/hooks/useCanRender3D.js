import { useReducedMotion } from 'framer-motion'

let capable
function detectCapability() {
  if (capable !== undefined) return capable
  const cores = navigator.hardwareConcurrency || 4
  const saveData = navigator.connection?.saveData
  let webgl = false
  try {
    const c = document.createElement('canvas')
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    webgl = false
  }
  capable = webgl && cores >= 4 && !saveData
  return capable
}

// Only enable WebGL on capable devices with motion allowed.
export default function useCanRender3D() {
  const reduce = useReducedMotion()
  return !reduce && detectCapability()
}
