import { useState, useEffect, useRef } from 'react'
import { SpritePet } from '../hooks/useSpriteAnimation'

// Dock actions with correct animation durations (ms) for one-shot return-to-idle
const DOCK_ACTIONS = [
  { id: 'wave', anim: 'waving', label: '挥手', desc: 'click → waving → idle', duration: 1100 },
  { id: 'jump', anim: 'jumping', label: '跳跃', desc: 'double-click → jumping → idle', duration: 1200 },
  { id: 'run', anim: 'running-right', label: '奔跑', desc: 'drag → running', duration: 0 },
  { id: 'wait', anim: 'waiting', label: '等待', desc: 'idle 30s → waiting', duration: 0 },
  { id: 'stun', anim: 'failed', label: '眩晕', desc: 'fast drag → failed → idle', duration: 1800 },
]

// SVG icons for each action
const ACTION_ICONS = {
  wave: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-7f581439" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-7f581439&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:16,&quot;column&quot;:5}}">
      <path d="M7 11l-2-2a1.4 1.4 0 0 1 2-2l1 1"  data-qoder-id="qel-path-9539953a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-9539953a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:17,&quot;column&quot;:7}}"/>
      <path d="M9 9V5.5a1.5 1.5 0 0 1 3 0V9"  data-qoder-id="qel-path-963996cd" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-963996cd&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:18,&quot;column&quot;:7}}"/>
      <path d="M12 9V4.5a1.5 1.5 0 0 1 3 0V9"  data-qoder-id="qel-path-8f398bc8" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-8f398bc8&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:19,&quot;column&quot;:7}}"/>
      <path d="M15 9V5.5a1.5 1.5 0 0 1 3 0v6"  data-qoder-id="qel-path-90398d5b" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-90398d5b&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:20,&quot;column&quot;:7}}"/>
      <path d="M18 11c0 4-3 7-7 7s-5-2-5-5"  data-qoder-id="qel-path-91398eee" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-91398eee&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:21,&quot;column&quot;:7}}"/>
    </svg>
  ),
  jump: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-8158175f" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-8158175f&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:25,&quot;column&quot;:5}}">
      <path d="M12 19V5"  data-qoder-id="qel-path-8b39857c" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-8b39857c&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:26,&quot;column&quot;:7}}"/>
      <path d="M5 12l7-7 7 7"  data-qoder-id="qel-path-8c39870f" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-8c39870f&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:27,&quot;column&quot;:7}}"/>
      <line x1="6" y1="19" x2="18" y2="19"  data-qoder-id="qel-line-7cc9ccdf" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-line-7cc9ccdf&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;line&quot;,&quot;loc&quot;:{&quot;line&quot;:28,&quot;column&quot;:7}}"/>
    </svg>
  ),
  run: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-7fa78898" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-7fa78898&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:32,&quot;column&quot;:5}}">
      <circle cx="14" cy="5" r="2"  data-qoder-id="qel-circle-b8ce28a9" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-circle-b8ce28a9&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;circle&quot;,&quot;loc&quot;:{&quot;line&quot;:33,&quot;column&quot;:7}}"/>
      <path d="M7 21l3-7"  data-qoder-id="qel-path-eaa351fc" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-eaa351fc&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:34,&quot;column&quot;:7}}"/>
      <path d="M10 14l2-2 4 1 2-5"  data-qoder-id="qel-path-e9a35069" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-e9a35069&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:35,&quot;column&quot;:7}}"/>
      <path d="M18 8l-2 5"  data-qoder-id="qel-path-e8a34ed6" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-e8a34ed6&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:36,&quot;column&quot;:7}}"/>
    </svg>
  ),
  wait: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-86a7939d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-86a7939d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:40,&quot;column&quot;:5}}">
      <circle cx="12" cy="12" r="9"  data-qoder-id="qel-circle-bbce2d62" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-circle-bbce2d62&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;circle&quot;,&quot;loc&quot;:{&quot;line&quot;:41,&quot;column&quot;:7}}"/>
      <path d="M12 7v5l3 3"  data-qoder-id="qel-path-f5a3634d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-f5a3634d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:42,&quot;column&quot;:7}}"/>
    </svg>
  ),
  stun: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-77a77c00" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-77a77c00&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:46,&quot;column&quot;:5}}">
      <path d="M12 2l2.4 4.8L19 8l-3.5 3.4.8 5L12 14l-4.3 2.4.8-5L5 8l4.6-1.2z"  data-qoder-id="qel-path-f3a59ebe" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-f3a59ebe&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;Unknown&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:47,&quot;column&quot;:7}}"/>
    </svg>
  ),
}

function DockItem({ action, isActive, onClick, ...qoderProps }) {
  return (
    <button
      onClick={() => onClick(action)}
      style={{ ...({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px 6px',
        fontFamily: 'inherit',
      }), ...(qoderProps?.style) }}
     className={qoderProps?.className} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          border: isActive ? '2px solid var(--primary)' : '2px solid rgba(0,0,0,0.06)',
          background: isActive ? 'var(--surface-mint)' : 'rgba(255,255,255,0.5)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s ease',
          color: isActive ? 'var(--primary)' : 'var(--fg)',
          transform: isActive ? 'scale(1.15)' : 'scale(1)',
        }}
       data-qoder-id="qel-div-0458b66c" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-0458b66c&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DockItem&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:68,&quot;column&quot;:7}}">
        {ACTION_ICONS[action.id]}
      </div>
      <span style={{
        fontSize: '11px',
        fontWeight: isActive ? 700 : 500,
        color: isActive ? 'var(--primary)' : 'var(--fg-60)',
        letterSpacing: '0.02em',
        transition: 'all 0.2s ease',
        lineHeight: 1,
      }} data-qoder-id="qel-span-698ae573" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-span-698ae573&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DockItem&quot;,&quot;elementRole&quot;:&quot;span&quot;,&quot;loc&quot;:{&quot;line&quot;:86,&quot;column&quot;:7}}">
        {action.label}
      </span>
    </button>
  )
}

export default function DesktopPlayground(qoderProps) {
  const [activeAction, setActiveAction] = useState(null)
  const [petState, setPetState] = useState('idle')
  const [isVisible, setIsVisible] = useState(false)
  const [label, setLabel] = useState('')
  const [userInteracted, setUserInteracted] = useState(false)
  const containerRef = useRef(null)
  const timeoutRef = useRef(null)
  const idleTimerRef = useRef(null)

  // Intersection observer
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Auto-cycle demo when no user interaction
  useEffect(() => {
    if (!isVisible || userInteracted) return

    let index = 0
    const cycle = () => {
      const action = DOCK_ACTIONS[index]
      setActiveAction(action.id)
      setPetState(action.anim)
      setLabel(action.desc)

      if (action.duration > 0) {
        timeoutRef.current = setTimeout(() => {
          setPetState('idle')
          timeoutRef.current = setTimeout(() => {
            index = (index + 1) % DOCK_ACTIONS.length
            cycle()
          }, 1500)
        }, action.duration)
      } else {
        timeoutRef.current = setTimeout(() => {
          setPetState('idle')
          timeoutRef.current = setTimeout(() => {
            index = (index + 1) % DOCK_ACTIONS.length
            cycle()
          }, 1000)
        }, 3000)
      }
    }

    timeoutRef.current = setTimeout(cycle, 1000)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [isVisible, userInteracted])

  // Handle dock icon click
  const handleDockClick = (action) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)

    // Stop auto-cycle, start user interaction mode
    setUserInteracted(true)
    setActiveAction(action.id)
    setPetState(action.anim)
    setLabel(action.desc)

    if (action.duration > 0) {
      timeoutRef.current = setTimeout(() => {
        setPetState('idle')
      }, action.duration)
    }

    // Resume auto-cycle after 8 seconds of no clicks
    idleTimerRef.current = setTimeout(() => {
      setUserInteracted(false)
    }, 8000)
  }

  const isFailed = petState === 'failed'

  return (
    <section className={["section", qoderProps?.className].filter(Boolean).join(" ")} data-component="DesktopPlayground" ref={containerRef} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="container" data-qoder-id="qel-container-cc9c8142" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-container-cc9c8142&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;container&quot;,&quot;loc&quot;:{&quot;line&quot;:177,&quot;column&quot;:7}}">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '48px' }} data-qoder-id="qel-reveal-0d3aecc1" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-0d3aecc1&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:178,&quot;column&quot;:9}}">
          <p className="label" style={{ color: 'var(--primary)', marginBottom: '12px' }} data-qoder-id="qel-label-4b69660a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-4b69660a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:179,&quot;column&quot;:11}}">交互体验</p>
          <h2 className="heading-xl" data-qoder-id="qel-heading-xl-a26666e4" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-heading-xl-a26666e4&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;heading-xl&quot;,&quot;loc&quot;:{&quot;line&quot;:180,&quot;column&quot;:11}}">它在你的桌面上活着</h2>
        </div>

        <div className="reveal reveal-delay-1" data-qoder-id="qel-reveal-063ae1bc" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-063ae1bc&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:183,&quot;column&quot;:9}}">
          <div className="desktop-frame" style={{ maxWidth: '720px', margin: '0 auto', padding: 0 }} data-qoder-id="qel-desktop-frame-974a5af1" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-frame-974a5af1&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;desktop-frame&quot;,&quot;loc&quot;:{&quot;line&quot;:184,&quot;column&quot;:11}}">
            {/* macOS menu bar */}
            <div className="desktop-menubar" data-qoder-id="qel-desktop-menubar-6d5e344d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-menubar-6d5e344d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;desktop-menubar&quot;,&quot;loc&quot;:{&quot;line&quot;:186,&quot;column&quot;:13}}">
              <div style={{ display: 'flex', gap: '5px' }} data-qoder-id="qel-div-49c2d5d2" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-49c2d5d2&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:187,&quot;column&quot;:15}}">
                <div className="desktop-menubar-dot traffic-red"  data-qoder-id="qel-desktop-menubar-dot-719b7ab9" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-menubar-dot-719b7ab9&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;desktop-menubar-dot&quot;,&quot;loc&quot;:{&quot;line&quot;:188,&quot;column&quot;:17}}"/>
                <div className="desktop-menubar-dot traffic-yellow"  data-qoder-id="qel-desktop-menubar-dot-729b7c4c" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-menubar-dot-729b7c4c&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;desktop-menubar-dot&quot;,&quot;loc&quot;:{&quot;line&quot;:189,&quot;column&quot;:17}}"/>
                <div className="desktop-menubar-dot traffic-green"  data-qoder-id="qel-desktop-menubar-dot-739b7ddf" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-menubar-dot-739b7ddf&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;desktop-menubar-dot&quot;,&quot;loc&quot;:{&quot;line&quot;:190,&quot;column&quot;:17}}"/>
              </div>
              <span style={{ marginLeft: '8px', fontSize: '12px', opacity: 0.7 }} data-qoder-id="qel-span-879c1daa" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-span-879c1daa&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;span&quot;,&quot;loc&quot;:{&quot;line&quot;:192,&quot;column&quot;:15}}">Finder</span>
              <span style={{ fontSize: '12px', opacity: 0.5, marginLeft: 'auto' }} data-qoder-id="qel-span-889c1f3d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-span-889c1f3d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;span&quot;,&quot;loc&quot;:{&quot;line&quot;:193,&quot;column&quot;:15}}">10:24</span>
            </div>

            {/* Desktop content area */}
            <div style={{ position: 'relative', height: 'calc(100% - 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} data-qoder-id="qel-div-4fc2df44" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-4fc2df44&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:197,&quot;column&quot;:13}}">
              {/* Pet window */}
              <div className="pet-window" style={{ position: 'relative' }} data-qoder-id="qel-pet-window-8e4db262" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-pet-window-8e4db262&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;pet-window&quot;,&quot;loc&quot;:{&quot;line&quot;:199,&quot;column&quot;:15}}">
                <div className="pet-window-bar" data-qoder-id="qel-pet-window-bar-be6b253a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-pet-window-bar-be6b253a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;pet-window-bar&quot;,&quot;loc&quot;:{&quot;line&quot;:200,&quot;column&quot;:17}}">
                  <div className="traffic-light traffic-red"  data-qoder-id="qel-traffic-light-b5cf91fd" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-traffic-light-b5cf91fd&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;traffic-light&quot;,&quot;loc&quot;:{&quot;line&quot;:201,&quot;column&quot;:19}}"/>
                  <div className="traffic-light traffic-yellow"  data-qoder-id="qel-traffic-light-b2cf8d44" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-traffic-light-b2cf8d44&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;traffic-light&quot;,&quot;loc&quot;:{&quot;line&quot;:202,&quot;column&quot;:19}}"/>
                  <div className="traffic-light traffic-green"  data-qoder-id="qel-traffic-light-b3cf8ed7" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-traffic-light-b3cf8ed7&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;traffic-light&quot;,&quot;loc&quot;:{&quot;line&quot;:203,&quot;column&quot;:19}}"/>
                </div>
                <div style={{
                  animation: isFailed ? 'stun-shake 0.3s ease infinite' : 'none',
                }} data-qoder-id="qel-div-45c090ef" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-45c090ef&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:205,&quot;column&quot;:17}}">
                  <SpritePet
                    petId="carrot-bouncer"
                    animationState={petState}
                    scale={1.4}
                    paused={!isVisible}
                   data-qoder-id="qel-spritepet-0fe92cc4" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-0fe92cc4&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:208,&quot;column&quot;:19}}"/>
                </div>

                {/* Interaction label */}
                <div className={`interaction-label ${label ? 'visible' : ''}`} data-qoder-id="qel-div-47c09415" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-47c09415&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:217,&quot;column&quot;:17}}">
                  {label}
                </div>
              </div>
            </div>
          </div>

          {/* Dock: moved outside desktop-frame to not block pet animation */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', justifyContent: 'center', marginTop: '16px' }} data-qoder-id="qel-desktop-dock-a55f919b" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktop-dock-a55f919b&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:225,&quot;column&quot;:11}}">
            {DOCK_ACTIONS.map((action) => (
              <DockItem
                key={action.id}
                action={action}
                isActive={activeAction === action.id}
                onClick={handleDockClick}
               data-qoder-id="qel-dockitem-46fccd73" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-dockitem-46fccd73&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/DesktopPlayground.jsx&quot;,&quot;componentName&quot;:&quot;DesktopPlayground&quot;,&quot;elementRole&quot;:&quot;dockitem&quot;,&quot;loc&quot;:{&quot;line&quot;:227,&quot;column&quot;:15}}"/>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
