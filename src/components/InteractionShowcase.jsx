import { useState, useEffect, useRef, useCallback } from 'react'
import { SpritePet } from '../hooks/useSpriteAnimation'

function PanelClickWave({ isVisible, ...qoderProps }) {
  const [animState, setAnimState] = useState('idle')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isVisible) {
      setAnimState('idle')
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    const cycle = () => {
      setAnimState('waving')
      setTimeout(() => setAnimState('idle'), 900) // waving one-shot ~900ms
    }

    cycle()
    intervalRef.current = setInterval(cycle, 3000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isVisible])

  return (
    <div className={["showcase-panel reveal reveal-delay-1", qoderProps?.className].filter(Boolean).join(" ")} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="showcase-panel-header" data-qoder-id="qel-showcase-panel-header-2fa21c92" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-header-2fa21c92&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;showcase-panel-header&quot;,&quot;loc&quot;:{&quot;line&quot;:29,&quot;column&quot;:7}}">
        <p className="label" style={{ color: 'var(--accent)', marginBottom: '4px' }} data-qoder-id="qel-label-a2e04034" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-a2e04034&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:30,&quot;column&quot;:9}}">CLICK</p>
        <p className="caption" style={{ opacity: 0.5 }} data-qoder-id="qel-caption-8b5a4a09" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-8b5a4a09&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:31,&quot;column&quot;:9}}">idle → waving → idle</p>
      </div>
      <div className="showcase-panel-stage" data-qoder-id="qel-showcase-panel-stage-d53be842" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-stage-d53be842&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;showcase-panel-stage&quot;,&quot;loc&quot;:{&quot;line&quot;:33,&quot;column&quot;:7}}">
        <div style={{ position: 'relative' }} data-qoder-id="qel-div-0260e695" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-0260e695&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:34,&quot;column&quot;:9}}">
          <SpritePet petId="fubao" animationState={animState} scale={0.85} paused={!isVisible}  data-qoder-id="qel-spritepet-07a07e5a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-07a07e5a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:35,&quot;column&quot;:11}}"/>
          {/* Simulated cursor click indicator */}
          {animState === 'waving' && (
            <div style={{
              position: 'absolute',
              top: '-10px',
              right: '-15px',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '2px solid var(--accent)',
              animation: 'fade-in-up 0.3s ease',
              opacity: 0.6,
            }}  data-qoder-id="qel-div-0460e9bb" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-0460e9bb&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:38,&quot;column&quot;:13}}"/>
          )}
        </div>
      </div>
      <p className="caption" style={{ fontWeight: 500 }} data-qoder-id="qel-caption-965a5b5a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-965a5b5a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelClickWave&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:52,&quot;column&quot;:7}}">点击打招呼</p>
    </div>
  )
}

function PanelDragRun({ isVisible, ...qoderProps }) {
  const [animState, setAnimState] = useState('idle')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isVisible) {
      setAnimState('idle')
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    const cycle = () => {
      setAnimState('running-right')
      setTimeout(() => {
        setAnimState('running-left')
        setTimeout(() => setAnimState('idle'), 1500)
      }, 1500)
    }

    cycle()
    intervalRef.current = setInterval(cycle, 4500)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isVisible])

  return (
    <div className={["showcase-panel reveal reveal-delay-2", qoderProps?.className].filter(Boolean).join(" ")} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="showcase-panel-header" data-qoder-id="qel-showcase-panel-header-94e13f4c" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-header-94e13f4c&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;showcase-panel-header&quot;,&quot;loc&quot;:{&quot;line&quot;:85,&quot;column&quot;:7}}">
        <p className="label" style={{ color: 'var(--primary)', marginBottom: '4px' }} data-qoder-id="qel-label-485f070a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-485f070a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:86,&quot;column&quot;:9}}">DRAG</p>
        <p className="caption" style={{ opacity: 0.5 }} data-qoder-id="qel-caption-c40c9925" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-c40c9925&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:87,&quot;column&quot;:9}}">drag → running → idle</p>
      </div>
      <div className="showcase-panel-stage" data-qoder-id="qel-showcase-panel-stage-ff5700d0" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-stage-ff5700d0&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;showcase-panel-stage&quot;,&quot;loc&quot;:{&quot;line&quot;:89,&quot;column&quot;:7}}">
        <SpritePet petId="kun-like" animationState={animState} scale={0.85} paused={!isVisible}  data-qoder-id="qel-spritepet-f241c829" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-f241c829&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:90,&quot;column&quot;:9}}"/>
      </div>
      <p className="caption" style={{ fontWeight: 500 }} data-qoder-id="qel-caption-bf0c9146" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-bf0c9146&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelDragRun&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:92,&quot;column&quot;:7}}">拖拽自由移动</p>
    </div>
  )
}

function PanelFastDrag({ isVisible, ...qoderProps }) {
  const [animState, setAnimState] = useState('idle')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isVisible) {
      setAnimState('idle')
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    const cycle = () => {
      setAnimState('running-right')
      setTimeout(() => {
        setAnimState('failed')
        setTimeout(() => setAnimState('idle'), 1600) // fastDragStunMs = 1600
      }, 800)
    }

    cycle()
    intervalRef.current = setInterval(cycle, 4500)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isVisible])

  return (
    <div className={["showcase-panel reveal reveal-delay-3", qoderProps?.className].filter(Boolean).join(" ")} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="showcase-panel-header" data-qoder-id="qel-showcase-panel-header-94b68872" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-header-94b68872&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;showcase-panel-header&quot;,&quot;loc&quot;:{&quot;line&quot;:125,&quot;column&quot;:7}}">
        <p className="label" style={{ color: 'var(--accent)', marginBottom: '4px' }} data-qoder-id="qel-label-c7b2a726" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-c7b2a726&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:126,&quot;column&quot;:9}}">FAST DRAG</p>
        <p className="caption" style={{ opacity: 0.5 }} data-qoder-id="qel-caption-6191a9ee" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-6191a9ee&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:127,&quot;column&quot;:9}}">fast drag → failed → idle</p>
      </div>
      <div className="showcase-panel-stage" data-qoder-id="qel-showcase-panel-stage-10712227" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-stage-10712227&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;showcase-panel-stage&quot;,&quot;loc&quot;:{&quot;line&quot;:129,&quot;column&quot;:7}}">
        <div style={{ animation: animState === 'failed' ? 'stun-shake 0.3s ease infinite' : 'none' }} data-qoder-id="qel-div-37eec93a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-37eec93a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:130,&quot;column&quot;:9}}">
          <SpritePet petId="carrot-bouncer" animationState={animState} scale={0.85} paused={!isVisible}  data-qoder-id="qel-spritepet-8a473465" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-8a473465&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:131,&quot;column&quot;:11}}"/>
        </div>
      </div>
      <p className="caption" style={{ fontWeight: 500 }} data-qoder-id="qel-caption-6591b03a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-6591b03a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelFastDrag&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:134,&quot;column&quot;:7}}">甩飞会晕哦</p>
    </div>
  )
}

function PanelIdleWait({ isVisible, ...qoderProps }) {
  const [animState, setAnimState] = useState('idle')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isVisible) {
      setAnimState('idle')
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    const cycle = () => {
      // Accelerated: idle 5s → waiting
      setTimeout(() => {
        setAnimState('waiting')
        setTimeout(() => setAnimState('idle'), 5000)
      }, 5000)
    }

    cycle()
    intervalRef.current = setInterval(cycle, 11000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isVisible])

  return (
    <div className={["showcase-panel reveal reveal-delay-4", qoderProps?.className].filter(Boolean).join(" ")} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="showcase-panel-header" data-qoder-id="qel-showcase-panel-header-84b989ca" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-header-84b989ca&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;showcase-panel-header&quot;,&quot;loc&quot;:{&quot;line&quot;:167,&quot;column&quot;:7}}">
        <p className="label" style={{ color: 'var(--primary)', marginBottom: '4px' }} data-qoder-id="qel-label-af039aa2" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-af039aa2&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:168,&quot;column&quot;:9}}">IDLE</p>
        <p className="caption" style={{ opacity: 0.5 }} data-qoder-id="qel-caption-eda0a9e3" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-eda0a9e3&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:169,&quot;column&quot;:9}}">idle → waiting</p>
      </div>
      <div className="showcase-panel-stage" data-qoder-id="qel-showcase-panel-stage-19fa5938" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-showcase-panel-stage-19fa5938&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;showcase-panel-stage&quot;,&quot;loc&quot;:{&quot;line&quot;:171,&quot;column&quot;:7}}">
        <SpritePet petId="fubao" animationState={animState} scale={0.85} paused={!isVisible}  data-qoder-id="qel-spritepet-aa90c46c" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-aa90c46c&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:172,&quot;column&quot;:9}}"/>
      </div>
      <p className="caption" style={{ fontWeight: 500 }} data-qoder-id="qel-caption-709da685" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-caption-709da685&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;PanelIdleWait&quot;,&quot;elementRole&quot;:&quot;caption&quot;,&quot;loc&quot;:{&quot;line&quot;:174,&quot;column&quot;:7}}">它会等你回来</p>
    </div>
  )
}

function usePanelVisibility() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return { ref, isVisible }
}

export default function InteractionShowcase(qoderProps) {
  const { ref, isVisible } = usePanelVisibility()

  return (
    <section className={["section", qoderProps?.className].filter(Boolean).join(" ")} data-component="InteractionShowcase" ref={ref} style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="container" data-qoder-id="qel-container-9202e95d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-container-9202e95d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;container&quot;,&quot;loc&quot;:{&quot;line&quot;:202,&quot;column&quot;:7}}">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '48px' }} data-qoder-id="qel-reveal-aa6fe8b6" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-aa6fe8b6&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:203,&quot;column&quot;:9}}">
          <p className="label" style={{ color: 'var(--primary)', marginBottom: '12px' }} data-qoder-id="qel-label-045a41d5" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-045a41d5&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:204,&quot;column&quot;:11}}">核心玩法</p>
          <h2 className="heading-xl" data-qoder-id="qel-heading-xl-c8b7ebf7" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-heading-xl-c8b7ebf7&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;heading-xl&quot;,&quot;loc&quot;:{&quot;line&quot;:205,&quot;column&quot;:11}}">每一次互动都有回应</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
        }} data-qoder-id="qel-div-5d9b566d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-5d9b566d&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:208,&quot;column&quot;:9}}">
          <PanelClickWave isVisible={isVisible}  data-qoder-id="qel-panelclickwave-7dce0516" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-panelclickwave-7dce0516&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;panelclickwave&quot;,&quot;loc&quot;:{&quot;line&quot;:213,&quot;column&quot;:11}}"/>
          <PanelDragRun isVisible={isVisible}  data-qoder-id="qel-paneldragrun-94ebbcd9" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-paneldragrun-94ebbcd9&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;paneldragrun&quot;,&quot;loc&quot;:{&quot;line&quot;:214,&quot;column&quot;:11}}"/>
          <PanelFastDrag isVisible={isVisible}  data-qoder-id="qel-panelfastdrag-d309413b" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-panelfastdrag-d309413b&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;panelfastdrag&quot;,&quot;loc&quot;:{&quot;line&quot;:215,&quot;column&quot;:11}}"/>
          <PanelIdleWait isVisible={isVisible}  data-qoder-id="qel-panelidlewait-3febef74" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-panelidlewait-3febef74&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/InteractionShowcase.jsx&quot;,&quot;componentName&quot;:&quot;InteractionShowcase&quot;,&quot;elementRole&quot;:&quot;panelidlewait&quot;,&quot;loc&quot;:{&quot;line&quot;:216,&quot;column&quot;:11}}"/>
        </div>
      </div>
    </section>
  )
}
