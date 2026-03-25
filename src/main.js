// Scroll reveal observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
)

document.querySelectorAll('[data-reveal]').forEach((el) => {
  revealObserver.observe(el)
})

// Navbar scroll effect
const nav = document.getElementById('nav')
let lastScroll = 0

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY
  nav.classList.toggle('nav--scrolled', currentScroll > 50)
  lastScroll = currentScroll
})

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav__link')

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          )
        })
      }
    })
  },
  { threshold: 0.3 }
)

sections.forEach((section) => sectionObserver.observe(section))

// Mobile menu
const burger = document.getElementById('burger')
const mobileMenu = document.getElementById('mobileMenu')

burger.addEventListener('click', () => {
  burger.classList.toggle('active')
  mobileMenu.classList.toggle('active')
  document.body.style.overflow = mobileMenu.classList.contains('active')
    ? 'hidden'
    : ''
})

mobileMenu.querySelectorAll('.mobile-menu__link').forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('active')
    mobileMenu.classList.remove('active')
    document.body.style.overflow = ''
  })
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault()
    const target = document.querySelector(anchor.getAttribute('href'))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})
