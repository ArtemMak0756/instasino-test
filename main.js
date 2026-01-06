const header = document.getElementById('header')
const burger = document.getElementById('burger')
const mobileMenu = document.getElementById('mobileMenu')

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20)
})

burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active')
})

// ---------------------------
const counters = document.querySelectorAll('.hero-stat__value')

const runCounters = () => {
    counters.forEach(counter => {
        const target = +counter.dataset.count
        const duration = 2000
        const startTime = performance.now()

        const update = (currentTime) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const value = Math.floor(progress * target)

            counter.textContent = value + '%'

            if (progress < 1) {
                requestAnimationFrame(update)
            } else {
                counter.textContent = target + '%'
            }
        }

        requestAnimationFrame(update)
    })
}

window.addEventListener('load', runCounters)


// -------------------------
const filters = document.querySelectorAll('.formats__filter')
const cards = document.querySelectorAll('.format-card')

filters.forEach(filter => {
    filter.addEventListener('click', () => {
        filters.forEach(f => f.classList.remove('active'))
        filter.classList.add('active')

        const type = filter.dataset.filter

        cards.forEach(card => {
            const match = type === 'all' || card.dataset.type === type
            card.classList.toggle('hidden', !match)
        })
    })
})

// ------------------------
const marketCounters = document.querySelectorAll('.market-card__value')

const runMarketCounters = () => {
    marketCounters.forEach(counter => {
        const target = +counter.dataset.count
        const duration = 2200
        const startTime = performance.now()

        const update = (currentTime) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const value = Math.floor(progress * target)

            counter.textContent = value + '%'

            if (progress < 1) {
                requestAnimationFrame(update)
            } else {
                counter.textContent = target + '%'
            }
        }

        requestAnimationFrame(update)
    })
}

const marketObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runMarketCounters()
            marketObserver.disconnect()
        }
    })
}, { threshold: 0.35 })

marketObserver.observe(document.querySelector('.market'))

// -------------------------
const whyCards = document.querySelectorAll('.why-card')

const whyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = 'translateY(0)'
            entry.target.style.opacity = '1'
        }
    })
}, { threshold: 0.2 })

whyCards.forEach(card => {
    card.style.transform = 'translateY(24px)'
    card.style.opacity = '0'
    card.style.transition = 'all .6s ease'
    whyObserver.observe(card)
})

// ----------------------------
const responsibleCards = document.querySelectorAll('.responsible-card')

const responsibleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = 'translateY(0)'
            entry.target.style.opacity = '1'
        }
    })
}, { threshold: 0.2 })

responsibleCards.forEach(card => {
    card.style.transform = 'translateY(24px)'
    card.style.opacity = '0'
    card.style.transition = 'all .6s ease'
    responsibleObserver.observe(card)
})

// -----------------------------------
const faqItems = document.querySelectorAll('.faq-item')

faqItems.forEach(item => {
    const head = item.querySelector('.faq-item__head')
    const body = item.querySelector('.faq-item__body')

    head.addEventListener('click', () => {
        const isOpen = item.classList.contains('active')

        faqItems.forEach(i => {
            i.classList.remove('active')
            i.querySelector('.faq-item__body').style.maxHeight = null
        })

        if (!isOpen) {
            item.classList.add('active')
            body.style.maxHeight = body.scrollHeight + 'px'
        }
    })
})

