/**
 * CT visuals - Photography Website JavaScript
 */

import './style.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// ========================================
// PORTFOLIO DATA
// ========================================
const portfolioData = [
  { id: 1, title: 'Golden Hour Portrait', category: 'portraits', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8b04?w=800&q=80' },
  { id: 2, title: 'Mountain Sunrise', category: 'landscapes', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
  { id: 3, title: 'Wedding Bliss', category: 'events', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80' },
  { id: 4, title: 'Product Elegance', category: 'commercial', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' },
  { id: 5, title: 'Urban Fashion', category: 'portraits', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80' },
  { id: 6, title: 'Ocean Serenity', category: 'landscapes', image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80' },
  { id: 7, title: 'Corporate Gala', category: 'events', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80' },
  { id: 8, title: 'Brand Campaign', category: 'commercial', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80' },
  { id: 9, title: 'Natural Light', category: 'portraits', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80' },
  { id: 10, title: 'Forest Path', category: 'landscapes', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80' },
  { id: 11, title: 'Birthday Celebration', category: 'events', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80' },
  { id: 12, title: 'Luxury Watch', category: 'commercial', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80' },
]

// ========================================
// CUSTOM CURSOR
// ========================================
const initCustomCursor = () => {
  const cursor = document.getElementById('cursor')
  const cursorFollower = document.getElementById('cursor-follower')

  if (!cursor || !cursorFollower) return
  if (window.matchMedia('(pointer: coarse)').matches) return

  let mouseX = 0
  let mouseY = 0
  let followerX = 0
  let followerY = 0

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
    cursor.style.left = mouseX + 'px'
    cursor.style.top = mouseY + 'px'
  })

  const animateFollower = () => {
    followerX += (mouseX - followerX) * 0.1
    followerY += (mouseY - followerY) * 0.1
    cursorFollower.style.left = followerX + 'px'
    cursorFollower.style.top = followerY + 'px'
    requestAnimationFrame(animateFollower)
  }
  animateFollower()

  const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, input, textarea, select')
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover')
      cursorFollower.classList.add('hover')
    })
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover')
      cursorFollower.classList.remove('hover')
    })
  })
}

// ========================================
// SCROLL PROGRESS
// ========================================
const initScrollProgress = () => {
  const progressBar = document.getElementById('scroll-progress')
  if (!progressBar) return

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const scrollPercent = (scrollTop / docHeight) * 100
    progressBar.style.width = scrollPercent + '%'
  })
}

// ========================================
// HEADER SCROLL EFFECT
// ========================================
const initHeaderScroll = () => {
  const header = document.getElementById('header')
  if (!header) return

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled')
    } else {
      header.classList.remove('scrolled')
    }
  })
}

// ========================================
// MOBILE NAVIGATION
// ========================================
const initMobileNav = () => {
  const menuToggle = document.getElementById('menu-toggle')
  const nav = document.getElementById('nav')
  const navLinks = document.querySelectorAll('.nav-link')

  if (!menuToggle || !nav) return

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active')
    nav.classList.toggle('active')
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : ''
  })

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active')
      nav.classList.remove('active')
      document.body.style.overflow = ''
    })
  })
}

// ========================================
// PORTFOLIO
// ========================================
let currentLightboxData = []
let currentLightboxIndex = 0

const initPortfolio = () => {
  const grid = document.getElementById('portfolio-grid')
  const filterBtns = document.querySelectorAll('.filter-btn')

  if (!grid) return

  const renderPortfolio = (filter = 'all') => {
    grid.innerHTML = ''

    const filteredData = filter === 'all'
      ? portfolioData
      : portfolioData.filter((item) => item.category === filter)

    filteredData.forEach((item, index) => {
      const portfolioItem = document.createElement('div')
      portfolioItem.className = 'portfolio-item'
      portfolioItem.dataset.category = item.category
      portfolioItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="portfolio-image" loading="lazy">
        <div class="portfolio-overlay">
          <h3 class="portfolio-title">${item.title}</h3>
          <span class="portfolio-category">${item.category}</span>
        </div>
      `
      portfolioItem.addEventListener('click', () => openLightbox(index, filteredData))
      grid.appendChild(portfolioItem)
    })

    gsap.fromTo('.portfolio-item',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
    )
  }

  renderPortfolio()

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')
      renderPortfolio(btn.dataset.filter)
    })
  })
}

// ========================================
// LIGHTBOX
// ========================================
const openLightbox = (index, data) => {
  currentLightboxData = data
  currentLightboxIndex = index

  const lightbox = document.getElementById('lightbox')
  const img = document.getElementById('lightbox-img')
  const title = document.getElementById('lightbox-title')
  const category = document.getElementById('lightbox-category')

  if (!lightbox || !img || !title || !category) return

  const item = data[index]
  img.src = item.image
  img.alt = item.title
  title.textContent = item.title
  category.textContent = item.category

  lightbox.classList.add('active')
  document.body.style.overflow = 'hidden'
}

const initLightbox = () => {
  const lightbox = document.getElementById('lightbox')
  const closeBtn = lightbox?.querySelector('.lightbox-close')
  const prevBtn = lightbox?.querySelector('.lightbox-prev')
  const nextBtn = lightbox?.querySelector('.lightbox-next')

  if (!lightbox) return

  const updateLightbox = () => {
    const item = currentLightboxData[currentLightboxIndex]
    const img = document.getElementById('lightbox-img')
    const title = document.getElementById('lightbox-title')
    const category = document.getElementById('lightbox-category')

    gsap.to(img, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        img.src = item.image
        img.alt = item.title
        title.textContent = item.title
        category.textContent = item.category
        gsap.to(img, { opacity: 1, duration: 0.2 })
      }
    })
  }

  closeBtn?.addEventListener('click', () => {
    lightbox.classList.remove('active')
    document.body.style.overflow = ''
  })

  prevBtn?.addEventListener('click', () => {
    currentLightboxIndex = currentLightboxIndex > 0 ? currentLightboxIndex - 1 : currentLightboxData.length - 1
    updateLightbox()
  })

  nextBtn?.addEventListener('click', () => {
    currentLightboxIndex = currentLightboxIndex < currentLightboxData.length - 1 ? currentLightboxIndex + 1 : 0
    updateLightbox()
  })

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return
    if (e.key === 'Escape') {
      lightbox.classList.remove('active')
      document.body.style.overflow = ''
    }
    if (e.key === 'ArrowLeft') {
      currentLightboxIndex = currentLightboxIndex > 0 ? currentLightboxIndex - 1 : currentLightboxData.length - 1
      updateLightbox()
    }
    if (e.key === 'ArrowRight') {
      currentLightboxIndex = currentLightboxIndex < currentLightboxData.length - 1 ? currentLightboxIndex + 1 : 0
      updateLightbox()
    }
  })

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active')
      document.body.style.overflow = ''
    }
  })
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
const initScrollAnimations = () => {
  // Hero animations
  gsap.from('.hero-title .title-line', {
    y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.3
  })
  gsap.from('.hero-subtitle', {
    y: 30, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 1
  })
  gsap.from('.hero-cta', {
    y: 30, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 1.2
  })

  // Section headers
  gsap.utils.toArray('.section-header').forEach((header) => {
    gsap.from(header, {
      scrollTrigger: { trigger: header, start: 'top 80%', toggleActions: 'play none none none' },
      y: 40, opacity: 0, duration: 0.8, ease: 'power2.out'
    })
  })

  // About section
  gsap.from('.about-image', {
    scrollTrigger: { trigger: '.about', start: 'top 70%', toggleActions: 'play none none none' },
    x: -50, opacity: 0, duration: 1, ease: 'power2.out'
  })
  gsap.from('.about-content', {
    scrollTrigger: { trigger: '.about', start: 'top 70%', toggleActions: 'play none none none' },
    x: 50, opacity: 0, duration: 1, ease: 'power2.out'
  })

  // Stats animation
  gsap.from('.stat', {
    scrollTrigger: { trigger: '.about-stats', start: 'top 80%', toggleActions: 'play none none none' },
    y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out'
  })

  // Service cards
  gsap.from('.service-card', {
    scrollTrigger: { trigger: '.services-grid', start: 'top 80%', toggleActions: 'play none none none' },
    y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out'
  })

  // Contact section
  gsap.from('.contact-info', {
    scrollTrigger: { trigger: '.contact', start: 'top 70%', toggleActions: 'play none none none' },
    x: -50, opacity: 0, duration: 0.8, ease: 'power2.out'
  })
  gsap.from('.contact-form-wrapper', {
    scrollTrigger: { trigger: '.contact', start: 'top 70%', toggleActions: 'play none none none' },
    x: 50, opacity: 0, duration: 0.8, ease: 'power2.out'
  })
}

// ========================================
// FORM HANDLING
// ========================================
const initContactForm = () => {
  const form = document.getElementById('contact-form')
  const status = document.getElementById('form-status')

  if (!form) return

  form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const submitBtn = form.querySelector('button[type="submit"]')
    const btnText = submitBtn.querySelector('.btn-text')
    const btnLoading = submitBtn.querySelector('.btn-loading')

    btnText.hidden = true
    btnLoading.hidden = false
    submitBtn.disabled = true

    await new Promise((resolve) => setTimeout(resolve, 1500))

    btnText.hidden = false
    btnLoading.hidden = true
    submitBtn.disabled = false

    status.textContent = 'Thank you! Your message has been sent successfully.'
    status.className = 'form-status success'
    form.reset()

    setTimeout(() => {
      status.textContent = ''
      status.className = 'form-status'
    }, 5000)
  })
}

// ========================================
// SCROLL TO TOP
// ========================================
const initScrollToTop = () => {
  const scrollTop = document.getElementById('scroll-top')
  if (!scrollTop) return

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTop.classList.add('visible')
    } else {
      scrollTop.classList.remove('visible')
    }
  })

  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
}

// ========================================
// NAVIGATION ACTIVE STATE
// ========================================
const initNavigationActive = () => {
  const sections = document.querySelectorAll('section[id]')
  const navLinks = document.querySelectorAll('.nav-link')

  window.addEventListener('scroll', () => {
    let current = ''
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100
      const sectionHeight = section.offsetHeight
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id')
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove('active')
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active')
      }
    })
  })
}

// ========================================
// INITIALIZE
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  initCustomCursor()
  initScrollProgress()
  initHeaderScroll()
  initMobileNav()
  initPortfolio()
  initLightbox()
  initContactForm()
  initScrollToTop()
  initNavigationActive()

  if (!prefersReducedMotion) {
    initScrollAnimations()
  }
})
