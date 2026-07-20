import { SpritePet } from '../hooks/useSpriteAnimation'

export default function HeroSection(qoderProps) {
  const pets = [
    { id: 'carrot-bouncer', delay: '0s' },
    { id: 'fubao', delay: '0.8s' },
    { id: 'kun-like', delay: '1.6s' },
  ]

  return (
    <section className={["section hero-section", qoderProps?.className].filter(Boolean).join(" ")} data-component="HeroSection" style={{ ...({ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }), ...(qoderProps?.style) }} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <div className="hero-wash"  data-qoder-id="qel-hero-wash-5cd003bc" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-hero-wash-5cd003bc&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;hero-wash&quot;,&quot;loc&quot;:{&quot;line&quot;:12,&quot;column&quot;:7}}"/>

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }} data-qoder-id="qel-container-94721184" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-container-94721184&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;container&quot;,&quot;loc&quot;:{&quot;line&quot;:14,&quot;column&quot;:7}}">
        {/* Floating animated pets — each shows ONE character playing idle animation */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 'clamp(32px, 6vw, 80px)', marginBottom: '48px' }} data-qoder-id="qel-div-b942d825" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-b942d825&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:16,&quot;column&quot;:9}}">
          {pets.map((pet, i) => (
            <div
              key={pet.id}
              className="reveal"
              style={{
                animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: pet.delay,
                overflow: 'hidden',
              }}
             data-qoder-id="qel-reveal-11c207b4" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-11c207b4&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:18,&quot;column&quot;:13}}">
              <SpritePet
                petId={pet.id}
                animationState="idle"
                scale={i === 1 ? 1.4 : 1.2}
               data-qoder-id="qel-spritepet-10946e57" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-spritepet-10946e57&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;spritepet&quot;,&quot;loc&quot;:{&quot;line&quot;:27,&quot;column&quot;:15}}"/>
            </div>
          ))}
        </div>

        {/* Brand title */}
        <h1 className="display reveal reveal-delay-1" style={{ marginBottom: '16px' }} data-qoder-id="qel-display-b382b88b" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-display-b382b88b&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;display&quot;,&quot;loc&quot;:{&quot;line&quot;:37,&quot;column&quot;:9}}">
          TablePet
        </h1>

        <p className="body-lg reveal reveal-delay-2" style={{ opacity: 0.55, marginBottom: '40px', fontWeight: 400, letterSpacing: '-0.01em' }} data-qoder-id="qel-body-lg-91a255b3" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-body-lg-91a255b3&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;body-lg&quot;,&quot;loc&quot;:{&quot;line&quot;:41,&quot;column&quot;:9}}">
          桌面上的小伙伴，陪你每一天
        </p>

        {/* CTA Buttons */}
        <div className="reveal reveal-delay-3" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }} data-qoder-id="qel-reveal-05c1f4d0" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-05c1f4d0&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:46,&quot;column&quot;:9}}">
          <a href="https://github.com/wy732858140/tablePet/releases/download/v0.1.3/TablePet-mac-arm64-0.1.3.dmg" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-qoder-id="qel-btn-4699cbff" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-btn-4699cbff&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;btn&quot;,&quot;loc&quot;:{&quot;line&quot;:47,&quot;column&quot;:11}}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-e61cfb29" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-e61cfb29&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:48,&quot;column&quot;:13}}">
              <path d="M12 2a8.5 8.5 0 0 0-2.4 6.6c.4-1.6 1.5-3 3-3.8 1 .6 1.7 1.6 2 2.8.4 1.4.2 3-.6 4.2L12 14l-2-2.2c-.8-1.2-1-2.8-.6-4.2"  data-qoder-id="qel-path-7a401062" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-7a401062&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:49,&quot;column&quot;:15}}"/>
              <path d="M18 16c-1 2-3.5 4-6 4s-5-2-6-4"  data-qoder-id="qel-path-7b4011f5" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-7b4011f5&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:50,&quot;column&quot;:15}}"/>
              <path d="M12 20v2"  data-qoder-id="qel-path-744006f0" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-744006f0&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:51,&quot;column&quot;:15}}"/>
            </svg>
            macOS 下载
          </a>
          <a href="https://github.com/wy732858140/tablePet/releases/download/v0.1.3/TablePet-windows-x64-0.1.3.exe" className="btn btn-ghost" target="_blank" rel="noopener noreferrer" data-qoder-id="qel-btn-4199c420" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-btn-4199c420&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;btn&quot;,&quot;loc&quot;:{&quot;line&quot;:55,&quot;column&quot;:11}}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-qoder-id="qel-svg-e71cfcbc" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-e71cfcbc&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:56,&quot;column&quot;:13}}">
              <rect x="3" y="3" width="18" height="18" rx="2"  data-qoder-id="qel-rect-1f5fb7ff" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-rect-1f5fb7ff&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;rect&quot;,&quot;loc&quot;:{&quot;line&quot;:57,&quot;column&quot;:15}}"/>
              <path d="M3 9h18"  data-qoder-id="qel-path-804019d4" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-804019d4&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:58,&quot;column&quot;:15}}"/>
              <path d="M9 21V9"  data-qoder-id="qel-path-81401b67" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-81401b67&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:59,&quot;column&quot;:15}}"/>
            </svg>
            Windows 下载
          </a>
        </div>

        {/* Scroll hint */}
        <div className="reveal reveal-delay-4" style={{ marginTop: '64px', opacity: 0.4 }} data-qoder-id="qel-reveal-726f8cc3" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-reveal-726f8cc3&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;reveal&quot;,&quot;loc&quot;:{&quot;line&quot;:66,&quot;column&quot;:9}}">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ animation: 'bounce-arrow 2s ease-in-out infinite', margin: '0 auto' }}
           data-qoder-id="qel-svg-fe1ae25a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-svg-fe1ae25a&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;svg&quot;,&quot;loc&quot;:{&quot;line&quot;:67,&quot;column&quot;:11}}">
            <path d="M12 5v14M5 12l7 7 7-7"  data-qoder-id="qel-path-0c47b1fd" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-path-0c47b1fd&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/HeroSection.jsx&quot;,&quot;componentName&quot;:&quot;HeroSection&quot;,&quot;elementRole&quot;:&quot;path&quot;,&quot;loc&quot;:{&quot;line&quot;:77,&quot;column&quot;:13}}"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
