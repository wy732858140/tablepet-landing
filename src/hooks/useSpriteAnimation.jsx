import { useRef, useEffect, useCallback, useState } from 'react'

// Atlas layout: 1536x1872px, 8 columns x 9 rows, cell 192x208px
const ATLAS_W = 1536
const ATLAS_H = 1872
const COLS = 8
const ROWS = 9
const CELL_W = 192
const CELL_H = 208

// Animation definitions matching AnimationCatalog.ts exactly
// Each entry: { row, frames (column indices), durationsMs, loop }
const ANIMATIONS = {
  'idle': {
    row: 0,
    frames: [0, 1, 2, 3, 4, 5, 5, 5],
    durationsMs: [420, 170, 170, 210, 210, 220, 220, 220],
    loop: true
  },
  'running-right': {
    row: 1,
    frames: [0, 1, 2, 3, 4, 5, 6, 7],
    durationsMs: [160, 160, 160, 160, 160, 160, 160, 290],
    loop: true
  },
  'running-left': {
    row: 2,
    frames: [0, 1, 2, 3, 4, 5, 6, 7],
    durationsMs: [160, 160, 160, 160, 160, 160, 160, 290],
    loop: true
  },
  'waving': {
    row: 3,
    frames: [0, 1, 2, 3],
    durationsMs: [180, 180, 180, 360],
    loop: false
  },
  'jumping': {
    row: 4,
    frames: [0, 1, 2, 3, 4],
    durationsMs: [180, 180, 180, 180, 360],
    loop: false
  },
  'failed': {
    row: 5,
    frames: [0, 1, 2, 3, 4, 5, 6, 7],
    durationsMs: [180, 180, 180, 180, 180, 180, 180, 310],
    loop: true
  },
  'waiting': {
    row: 6,
    frames: [0, 1, 2, 3, 4, 5],
    durationsMs: [230, 230, 230, 230, 230, 390],
    loop: true
  },
  'running': {
    row: 7,
    frames: [0, 1, 2, 3, 4, 5],
    durationsMs: [160, 160, 160, 160, 160, 290],
    loop: true
  },
  'review': {
    row: 8,
    frames: [0, 1, 2, 3, 4, 5],
    durationsMs: [200, 200, 200, 200, 200, 360],
    loop: true
  }
}

/**
 * Compute background-position for a given row, column index and scale
 */
function getBackgroundPosition(row, col, scale = 1) {
  const x = -(col * CELL_W * scale)
  const y = -(row * CELL_H * scale)
  return `${x}px ${y}px`
}

/**
 * Hook that drives spritesheet animation via requestAnimationFrame.
 * Returns { backgroundPosition, style } for use on a div element.
 *
 * @param {string} spritesheetUrl - URL to the spritesheet.webp
 * @param {string} animationState - One of the ANIMATIONS keys
 * @param {object} options - { scale, onEnded, paused }
 */
export function useSpriteAnimation(spritesheetUrl, animationState, options = {}) {
  const { scale = 1, onEnded, paused = false } = options

  const frameIndexRef = useRef(0)
  const elapsedRef = useRef(0)
  const lastTimeRef = useRef(0)
  const rafRef = useRef(null)
  const endedDispatchedRef = useRef(false)
  const [bgPos, setBgPos] = useState(() => getBackgroundPosition(0, 0, scale))

  const anim = ANIMATIONS[animationState] || ANIMATIONS['idle']

  // Reset on state change
  useEffect(() => {
    frameIndexRef.current = 0
    elapsedRef.current = 0
    lastTimeRef.current = 0
    endedDispatchedRef.current = false
    setBgPos(getBackgroundPosition(anim.row, anim.frames[0], scale))
  }, [animationState])

  // Animation loop
  const tick = useCallback((time) => {
    if (paused) {
      rafRef.current = requestAnimationFrame(tick)
      return
    }

    if (lastTimeRef.current === 0) {
      lastTimeRef.current = time
      rafRef.current = requestAnimationFrame(tick)
      return
    }

    const delta = time - lastTimeRef.current
    lastTimeRef.current = time
    elapsedRef.current += delta

    const currentAnim = ANIMATIONS[animationState] || ANIMATIONS['idle']
    const { frames, durationsMs, loop, row } = currentAnim

    let fi = frameIndexRef.current
    const duration = durationsMs[fi] || 120

    if (elapsedRef.current >= duration) {
      elapsedRef.current -= duration
      fi += 1

      if (fi >= frames.length) {
        if (loop) {
          fi = 0
        } else {
          fi = frames.length - 1
          if (!endedDispatchedRef.current) {
            endedDispatchedRef.current = true
            if (onEnded) onEnded()
          }
        }
      }
      frameIndexRef.current = fi
      setBgPos(getBackgroundPosition(row, frames[fi], scale))
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [animationState, paused, onEnded, scale])

  useEffect(() => {
    if (!spritesheetUrl) return
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [tick, spritesheetUrl])

  const width = CELL_W * scale
  const height = CELL_H * scale

  const style = {
    width: `${width}px`,
    height: `${height}px`,
    backgroundImage: `url(${spritesheetUrl})`,
    backgroundSize: `${ATLAS_W * scale}px ${ATLAS_H * scale}px`,
    backgroundPosition: bgPos,
    backgroundRepeat: 'no-repeat',
    overflow: 'hidden',
    display: 'inline-block'
  }

  return { backgroundPosition: bgPos, style }
}

/**
 * SpritePet component - renders a pet with spritesheet animation
 */
export function SpritePet({ petId, animationState = 'idle', scale = 1, onEnded, paused = false, className = '', style: extraStyle = {}, ...qoderProps }) {
  const spritesheetUrl = `${import.meta.env.BASE_URL}pets/${petId}/spritesheet.webp`
  const { style } = useSpriteAnimation(spritesheetUrl, animationState, { scale, onEnded, paused })

  return (
    <div
      className={`sprite-pet ${className}`}
      style={{ ...style, ...extraStyle }}
      data-component="SpritePet"
      data-pet={petId}
      data-animation={animationState}
     data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}/>
  )
}

// Export animation definitions for other components
export { ANIMATIONS, CELL_W, CELL_H, ATLAS_W, ATLAS_H }
