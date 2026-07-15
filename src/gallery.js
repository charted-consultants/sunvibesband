import { GALLERY, CATEGORY_LABELS } from './gallery-data.js'

const filtersEl = document.querySelector('#gallery-filters')
const gridEl = document.querySelector('#gallery-grid')
const lightbox = document.querySelector('#gallery-lightbox')
const lightboxImg = document.querySelector('#gallery-lightbox-img')
const lightboxClose = document.querySelector('#gallery-lightbox-close')

if (filtersEl && gridEl) {
  const counts = GALLERY.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  let activeCategory = 'all'

  function renderFilters() {
    filtersEl.innerHTML = Object.entries(CATEGORY_LABELS)
      .filter(([key]) => key === 'all' || counts[key])
      .map(([key, label]) => {
        const isActive = key === activeCategory
        const base = 'rounded-full px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all duration-300 border hover:scale-105 active:scale-95'
        const active = 'bg-ink text-cream border-ink'
        const inactive = 'bg-transparent text-ink/70 border-ink/15 hover:border-ink/40'
        return `<button data-category="${key}" class="${base} ${isActive ? active : inactive}">${label}</button>`
      })
      .join('')
  }

  function renderGrid() {
    const items = activeCategory === 'all'
      ? GALLERY
      : GALLERY.filter((item) => item.category === activeCategory)

    gridEl.innerHTML = items
      .map(
        (item) => `
        <button data-src="/gallery/${item.file}" class="gallery-tile group relative aspect-square overflow-hidden rounded-2xl bg-ink/5 transition-shadow duration-300 hover:shadow-xl">
          <img src="/gallery/${item.file}" alt="SunVibes Band" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" />
        </button>`
      )
      .join('')
  }

  filtersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-category]')
    if (!btn) return
    activeCategory = btn.dataset.category
    renderFilters()
    renderGrid()
  })

  gridEl.addEventListener('click', (event) => {
    const tile = event.target.closest('button[data-src]')
    if (!tile || !lightbox || !lightboxImg) return
    lightboxImg.src = tile.dataset.src
    lightbox.classList.remove('hidden')
    lightbox.classList.add('flex')
  })

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return
    lightbox.classList.add('hidden')
    lightbox.classList.remove('flex')
    lightboxImg.src = ''
  }

  lightboxClose?.addEventListener('click', closeLightbox)
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox()
  })

  renderFilters()
  renderGrid()
}
