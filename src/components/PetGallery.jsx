import { useState, useRef, useEffect } from 'react'
import { SpritePet } from '../hooks/useSpriteAnimation'

const PETS = [
  { id: 'bobo', name: '卜卜', desc: '柔软的胡萝卜伙伴' },
  { id: 'carrot-bouncer', name: '卜卜V2', desc: '弹跳圆萝卜' },
  { id: 'doge', name: 'Doge', desc: '经典柴犬小伙伴' },
  { id: 'fubao', name: '福宝', desc: '温暖的金色小猫' },
  { id: 'kun-like', name: 'Kun Like', desc: '像素风篮球鸡' },
]

function GalleryCard({ pet, index, ...qoderProps }) {
  const [isHovered, setIsHovered] = useState(false)
  const [animState, setAnimState] = useState('idle')
  const timeoutRef = useRef(null)

  const handleEnter = () => {
    setIsHovered(true)
    setAnimState('jumping')
    timeoutRef.current = setTimeout(() => {
      setAnimState('idle')
    }, 1080) // jumping one-shot total: 180*4+360 = 1080ms
  }

  const handleLeave = () => {
    setIsHovered(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setAnimState('idle')
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <div
      className={[(`glass-card gallery-card reveal reveal-delay-${index + 1}`), qoderProps?.className].filter(Boolean).join(" ")}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onTouchStart={handleEnter}
      onTouchEnd={handleLeave}
      style={{ ...({
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-8px) scale(1.03)' : undefined,
      }), ...(qoderProps?.style) }}
     data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <SpritePet
        petId={pet.id}
        animationState={animState}
        scale={0.55}
       data-qoder-id="qel-spritepet-eff91fce" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-eff91fce&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;GalleryCard&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:49,&quot;column&quot;:7}}"/>
      <div data-qoder-id="qel-div-6d822369" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-6d822369&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;GalleryCard&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:54,&quot;column&quot;:7}}">
        <div className="gallery-card-name" data-qoder-id="qel-gallery-card-name-0afffe5e" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-gallery-card-name-0afffe5e&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;GalleryCard&quot;,&quot;elementRole&quot;:&quot;gallery-card-name&quot;,&quot;loc&quot;:{&quot;line&quot;:55,&quot;column&quot;:9}}">{pet.name}</div>
        <div className="gallery-card-desc" data-qoder-id="qel-gallery-card-desc-21472d43" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-gallery-card-desc-21472d43&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;GalleryCard&quot;,&quot;elementRole&quot;:&quot;gallery-card-desc&quot;,&quot;loc&quot;:{&quot;line&quot;:56,&quot;column&quot;:9}}">{pet.desc}</div>
      </div>
    </div>
  )
}

export default function PetGallery(qoderProps) {
  return (
    <section className={["section", qoderProps?.className].filter(Boolean).join(" ")} data-component="PetGallery" style={qoderProps?.style} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="container" data-qoder-id="qel-container-abb32b34" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-container-abb32b34&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;container&quot;,&quot;loc&quot;:{&quot;line&quot;:65,&quot;column&quot;:7}}">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '48px' }} data-qoder-id="qel-reveal-236fb717" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-236fb717&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:66,&quot;column&quot;:9}}">
          <p className="label" style={{ color: 'var(--primary)', marginBottom: '12px' }} data-qoder-id="qel-label-2c0ae6b0" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-label-2c0ae6b0&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;label&quot;,&quot;loc&quot;:{&quot;line&quot;:67,&quot;column&quot;:11}}">宠物家族</p>
          <h2 className="heading-xl" data-qoder-id="qel-heading-xl-7317ae8f" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-heading-xl-7317ae8f&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;heading-xl&quot;,&quot;loc&quot;:{&quot;line&quot;:68,&quot;column&quot;:11}}">选择你的小伙伴</h2>
        </div>

        <div className="gallery-scroll" data-qoder-id="qel-gallery-scroll-91165bac" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-gallery-scroll-91165bac&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;gallery-scroll&quot;,&quot;loc&quot;:{&quot;line&quot;:71,&quot;column&quot;:9}}">
          {PETS.map((pet, i) => (
            <GalleryCard key={pet.id} pet={pet} index={i}  data-qoder-id="qel-gallerycard-a48322bc" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-gallerycard-a48322bc&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/PetGallery.jsx&quot;,&quot;componentName&quot;:&quot;PetGallery&quot;,&quot;elementRole&quot;:&quot;gallerycard&quot;,&quot;loc&quot;:{&quot;line&quot;:73,&quot;column&quot;:13}}"/>
          ))}
        </div>
      </div>
    </section>
  )
}
