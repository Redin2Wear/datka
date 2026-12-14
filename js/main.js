const root = document.body.dataset.root || ''
const currentPage = document.body.dataset.page

const header = document.querySelector('.header')
const footer = document.querySelector('.footer')

const menuItems = [
    { page: 'home', text: 'Главная', href: 'index.html' },
    { page: 'about', text: 'О комплексе', href: 'pages/about.html' },
    { page: 'apartments', text: 'Квартиры', href: 'pages/apartments.html' },
    { page: 'contacts', text: 'Контакты', href: '#contacts' },
]

const generateHeader = () => {
    const links = menuItems
        .map((item) => {
            const active = item.page === currentPage ? ' class="nav__link--active"' : ''
            const href = item.href.startsWith('#') ? item.href : root + item.href
            return `<a href="${href}"${active}>${item.text}</a>`
        })
        .join('\n')

    header.innerHTML = `
        <div class="container header__inner">
            <a href="${root}index.html" class="logo">
                <img class="logo__img" src="${root}assets/icons/logo.svg" alt="" width="44" height="44">
                <span class="logo__text">ЖК «Датка»</span>
            </a>
            <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="site-menu">
                <span></span><span></span><span></span>
            </button>
            <div class="header__menu" id="site-menu">
                <nav class="nav" aria-label="Главное меню">
                    ${links}
                </nav>
                <a href="${root}index.html#request" class="btn btn--small">Оставить заявку</a>
            </div>
        </div>
    `
}

const toggleMenu = (isOpen) => {
    const burger = document.querySelector('.burger')
    header.classList.toggle('header--open', isOpen)
    burger.setAttribute('aria-expanded', isOpen)
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню')
}

const initBurger = () => {
    const burger = document.querySelector('.burger')
    const menuLinks = document.querySelectorAll('.header__menu a')

    burger.onclick = () => {
        toggleMenu(!header.classList.contains('header--open'))
    }

    menuLinks.forEach((link) => {
        link.onclick = () => toggleMenu(false)
    })

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') toggleMenu(false)
    })

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) toggleMenu(false)
    })
}

const generateFooter = () => {
    footer.innerHTML = `
        <div class="container footer__grid">
            <div>
                <a href="#top" class="logo logo--light">
                    <img class="logo__img" src="${root}assets/icons/logo.svg" alt="" width="44" height="44">
                    <span class="logo__text">ЖК «Датка»</span>
                </a>
                <p class="footer__about">Жилой комплекс в городе Ош от застройщика Datka Kurulus.</p>
            </div>
            <div>
                <h4>Адрес</h4>
                <p>г. Ош, ул. Курманжан Датка, 125</p>
                <p>Офис продаж на территории комплекса</p>
            </div>
            <div>
                <h4>Контакты</h4>
                <p><a href="tel:+996555000000">+996 555 00-00-00</a></p>
                <p><a href="mailto:info@datka-kurulus.kg">info@datka-kurulus.kg</a></p>
            </div>
            <div>
                <h4>Режим работы</h4>
                <p>Пн–Сб: 9:00 – 18:00</p>
                <p>Вс: выходной</p>
            </div>
        </div>
        <div class="container footer__bottom">
            <p>© 2026 Datka Kurulus. Все данные на странице приведены для примера.</p>
        </div>
    `
}

generateHeader()
initBurger()
generateFooter()
