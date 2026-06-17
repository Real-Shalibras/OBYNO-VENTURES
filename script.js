const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
        observer.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12 },
)

document.querySelectorAll('.reveal').forEach((item) => {
  observer.observe(item)
})

function setupActiveItems(selector) {
  const items = document.querySelectorAll(selector)

  items.forEach((item) => {
    item.addEventListener('click', () => {
      items.forEach((menuItem) => menuItem.classList.remove('is-active'))
      item.classList.add('is-active')
    })
  })
}

setupActiveItems('.category-tab')
setupActiveItems('.mobile-nav-link')

// Product filtering
const productCards = document.querySelectorAll('.product-card')
const emptyCategory = document.querySelector('#emptyCategory')

function filterProducts(category) {
  let shown = 0
  productCards.forEach((card) => {
    const cardCat = card.dataset.category
    if (category === 'all' || cardCat === category) {
      card.classList.remove('hidden')
      card.style.display = ''
      shown++
    } else {
      card.classList.add('hidden')
      card.style.display = 'none'
    }
  })

  if (!emptyCategory) return
  if (shown === 0) {
    emptyCategory.classList.remove('hidden')
  } else {
    emptyCategory.classList.add('hidden')
  }
}

document.querySelectorAll('.category-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category || 'all'
    filterProducts(category)
  })
})

// initialize
filterProducts('all')

// Make site logo scroll to #home and update mobile nav active state
const siteLogo = document.querySelector('.site-logo')
if (siteLogo) {
  siteLogo.addEventListener('click', (e) => {
    e.preventDefault()
    const home = document.querySelector('#home')
    if (home) home.scrollIntoView({ behavior: 'smooth' })

    // update mobile nav active link
    document
      .querySelectorAll('.mobile-nav-link')
      .forEach((link) => link.classList.remove('is-active'))
    const homeMobile = document.querySelector('a.mobile-nav-link[href="#home"]')
    if (homeMobile) homeMobile.classList.add('is-active')
  })
}

const modal = document.querySelector('#productModal')
const modalImage = document.querySelector('#modalImage')
const modalTitle = document.querySelector('#modalTitle')
const modalPrice = document.querySelector('#modalPrice')
const modalTag = document.querySelector('#modalTag')
const modalSummary = document.querySelector('#modalSummary')
const modalSpecs = document.querySelector('#modalSpecs')
const modalWarranty = document.querySelector('#modalWarranty')
const modalWhatsApp = document.querySelector('#modalWhatsApp')
const closeButtons = [
  document.querySelector('#modalClose'),
  document.querySelector('#modalSecondaryClose'),
]

const whatsappNumber = '2348112130256'
let lastFocusedElement = null

function openProductModal(card) {
  const details = card.dataset
  const specs = details.specs.split('|')
  const message = `Hello OBYNO VENTURES, I want to buy ${details.name} (${details.price}). Please send real photos and availability.`

  lastFocusedElement = document.activeElement
  modalImage.src = details.image
  modalImage.alt = details.name
  modalTitle.textContent = details.name
  modalPrice.innerHTML = details.price
  modalTag.textContent = details.tag
  modalSummary.textContent = details.summary
  modalWarranty.textContent = details.warranty
  modalSpecs.innerHTML = specs
    .map((spec) => `<span class="detail-chip">${spec}</span>`)
    .join('')
  modalWhatsApp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
  document.querySelector('#modalClose').focus()
}

function closeProductModal() {
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')

  if (lastFocusedElement) {
    lastFocusedElement.focus()
  }
}

document.querySelectorAll('.product-card').forEach((card) => {
  card.addEventListener('click', () => openProductModal(card))
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openProductModal(card)
    }
  })
})

closeButtons.forEach((button) => {
  button.addEventListener('click', closeProductModal)
})

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeProductModal()
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeProductModal()
  }
})
