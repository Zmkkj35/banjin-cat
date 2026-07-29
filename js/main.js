/**
 * 半斤 · 银渐层小猫 — 主页交互
 */

// ====== Scroll Reveal (Intersection Observer) ======
;(function () {
  'use strict'

  const revealElements = document.querySelectorAll('.reveal')

  if (!revealElements.length) return

  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (isReducedMotion) {
    revealElements.forEach(el => el.classList.add('visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  )

  revealElements.forEach(el => observer.observe(el))
})()

// ====== Hero Parallax (subtle) ======
;(function () {
  'use strict'

  const hero = document.querySelector('header')
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const heroImg = hero.querySelector('img')
  if (!heroImg) return

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset
    const heroHeight = hero.offsetHeight

    if (scrollY <= heroHeight) {
      const translateY = scrollY * 0.3
      heroImg.style.transform = `translateY(${translateY}px)`
    }
  }, { passive: true })
})()
