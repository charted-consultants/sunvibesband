import 'lucide'
import { createIcons, icons } from 'lucide'
import './i18n.js'

createIcons({ icons })

const toggle = document.querySelector('.nav-toggle')
const menu = document.querySelector('.mobile-menu')

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open')
    toggle.classList.toggle('open', isOpen)
    toggle.setAttribute('aria-expanded', String(isOpen))
  })

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open')
      toggle.classList.remove('open')
      toggle.setAttribute('aria-expanded', 'false')
    })
  })
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html'
document.querySelectorAll('[data-nav-link]').forEach((link) => {
  const href = link.getAttribute('href')
  if (href === currentPage) {
    link.classList.add('active')
  }
})

const bookingForm = document.querySelector('#booking-form')
if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const note = document.querySelector('#booking-form-note')
    if (note) {
      note.textContent = 'Đây là bản demo, form chưa kết nối gửi dữ liệu thật. Ở bản chính thức, yêu cầu của bạn sẽ được gửi thẳng đến nhóm quản lý lịch diễn.'
      note.classList.remove('hidden')
    }
  })
}
