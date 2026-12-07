import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('mobile-menu-btn')
  const menu = document.getElementById('mobile-menu')

  const closeMenu = () => {
    if (!btn || !menu) return
    menu.classList.add('hidden')
    btn.setAttribute('aria-expanded', 'false')
  }

  if (btn && menu) {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true'
      menu.classList.toggle('hidden', isOpen)
      btn.setAttribute('aria-expanded', String(!isOpen))
    })

    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu))

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu()
    })

    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !btn.contains(event.target)) closeMenu()
    })
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const targetId = anchor.getAttribute('href')
      if (!targetId || targetId === '#') return
      const target = document.querySelector(targetId)
      if (!target) return
      event.preventDefault()
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    })
  })

  const year = document.getElementById('current-year')
  if (year) year.textContent = new Date().getFullYear()

  const form = document.getElementById('contact-form')
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault()
      if (!form.reportValidity()) return

      const data = new FormData(form)
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
      )
      const status = document.getElementById('contact-form-status')
      if (status) status.textContent = 'Opening your email app to send this message…'
      window.location.href = `mailto:midmat4828@gmail.com?subject=${subject}&body=${body}`
    })
  }
})
