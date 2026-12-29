import { useEffect } from 'react'
import { Header } from './components/Header'
import { Hero, Marquee } from './components/Hero'
import { Welcome } from './components/Welcome'
import { Programs } from './components/Programs'
import { DayRhythm } from './components/DayRhythm'
import { Gallery } from './components/Gallery'
import { About } from './components/About'
import { EnrollSteps } from './components/EnrollSteps'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { MobileCta } from './components/MobileCta'

function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Welcome />
        <Programs />
        <DayRhythm />
        <Gallery />
        <About />
        <EnrollSteps />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
