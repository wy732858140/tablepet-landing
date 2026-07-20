import { useEffect } from 'react'
import HeroSection from './components/HeroSection'
import DesktopPlayground from './components/DesktopPlayground'
import PetGallery from './components/PetGallery'
import InteractionShowcase from './components/InteractionShowcase'
import CTAFooter from './components/CTAFooter'

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

export default function App(qoderProps) {
  useScrollReveal()

  return (
    <main data-component="TablePetLanding" data-theme="light" data-style="modern" style={qoderProps?.style} className={qoderProps?.className} data-qoder-id={qoderProps?.["data-qoder-id"]} data-qoder-source={qoderProps?.["data-qoder-source"]}>
      <HeroSection  data-qoder-id="qel-herosection-3d77a5fe" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-herosection-3d77a5fe&quot;,&quot;filePath&quot;:&quot;react-vite/src/App.jsx&quot;,&quot;componentName&quot;:&quot;App&quot;,&quot;elementRole&quot;:&quot;herosection&quot;,&quot;loc&quot;:{&quot;line&quot;:37,&quot;column&quot;:7}}"/>
      <DesktopPlayground  data-qoder-id="qel-desktopplayground-f66cb70d" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-desktopplayground-f66cb70d&quot;,&quot;filePath&quot;:&quot;react-vite/src/App.jsx&quot;,&quot;componentName&quot;:&quot;App&quot;,&quot;elementRole&quot;:&quot;desktopplayground&quot;,&quot;loc&quot;:{&quot;line&quot;:38,&quot;column&quot;:7}}"/>
      <PetGallery  data-qoder-id="qel-petgallery-2c7b6a42" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-petgallery-2c7b6a42&quot;,&quot;filePath&quot;:&quot;react-vite/src/App.jsx&quot;,&quot;componentName&quot;:&quot;App&quot;,&quot;elementRole&quot;:&quot;petgallery&quot;,&quot;loc&quot;:{&quot;line&quot;:39,&quot;column&quot;:7}}"/>
      <InteractionShowcase  data-qoder-id="qel-interactionshowcase-4d1ebf4f" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-interactionshowcase-4d1ebf4f&quot;,&quot;filePath&quot;:&quot;react-vite/src/App.jsx&quot;,&quot;componentName&quot;:&quot;App&quot;,&quot;elementRole&quot;:&quot;interactionshowcase&quot;,&quot;loc&quot;:{&quot;line&quot;:40,&quot;column&quot;:7}}"/>
      <CTAFooter  data-qoder-id="qel-ctafooter-1bd6e14a" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-ctafooter-1bd6e14a&quot;,&quot;filePath&quot;:&quot;react-vite/src/App.jsx&quot;,&quot;componentName&quot;:&quot;App&quot;,&quot;elementRole&quot;:&quot;ctafooter&quot;,&quot;loc&quot;:{&quot;line&quot;:41,&quot;column&quot;:7}}"/>
    </main>
  )
}
