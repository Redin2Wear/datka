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
                <button type="button" class="btn btn--small" data-modal-open>Оставить заявку</button>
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
    const menuLinks = document.querySelectorAll('.header__menu a, .header__menu button')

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

const generateModal = () => {
    document.body.insertAdjacentHTML('beforeend', `
        <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div class="modal__window">
                <button class="modal__close" type="button" aria-label="Закрыть окно"></button>
                <img class="modal__logo" src="${root}assets/icons/logo.svg" alt="" width="52" height="52">
                <p class="eyebrow">Заявка</p>
                <h2 class="modal__title" id="modal-title">Узнайте условия покупки</h2>
                <p class="modal__text">
                    Выберите квартиру и первоначальный взнос, оставьте номер телефона —
                    менеджер свяжется с вами.
                </p>
                <form class="form" id="modal-form" novalidate>
                    <div class="form__group">
                        <label for="modal-apartment">Квартира</label>
                        <select id="modal-apartment">
                            <option value="" disabled selected>Выберите квартиру</option>
                            <option value="1">1-комнатная · 41 м² · от 3 690 000 сом</option>
                            <option value="2">2-комнатная · 58 м² · от 5 220 000 сом</option>
                            <option value="3">3-комнатная · 79 м² · от 7 110 000 сом</option>
                            <option value="4">4-комнатная · 102 м² · от 9 180 000 сом</option>
                        </select>
                        <p class="form__error"></p>
                    </div>
                    <div class="form__group">
                        <label for="modal-deposit">Первоначальный взнос</label>
                        <select id="modal-deposit">
                            <option value="" disabled selected>Выберите процент</option>
                            <option value="20">20%</option>
                            <option value="30">30%</option>
                            <option value="40">40%</option>
                            <option value="50">50%</option>
                            <option value="60">60%</option>
                            <option value="70">70%</option>
                        </select>
                        <p class="form__error"></p>
                    </div>
                    <div class="form__group">
                        <label for="modal-phone">Номер телефона</label>
                        <input type="tel" id="modal-phone" placeholder="+996 555 00-00-00" inputmode="tel" autocomplete="tel">
                        <p class="form__error"></p>
                    </div>
                    <div class="form__group form__group--check">
                        <label class="form__check" for="modal-agree">
                            <input type="checkbox" id="modal-agree">
                            <span>Я согласен на обработку персональных данных</span>
                        </label>
                        <p class="form__error"></p>
                    </div>
                    <button type="submit" class="btn btn--block btn--accent">Отправить заявку</button>
                    <p class="form__success" hidden>Заявка отправлена! Менеджер свяжется с вами в ближайшее время.</p>
                </form>
            </div>
        </div>
    `)
}

const openModal = () => {
    document.querySelector('.modal').classList.add('modal--open')
    document.body.classList.add('no-scroll')
}

const closeModal = () => {
    document.querySelector('.modal').classList.remove('modal--open')
    document.body.classList.remove('no-scroll')
}

const initModal = () => {
    const modal = document.querySelector('.modal')
    const openButtons = document.querySelectorAll('[data-modal-open]')
    const closeButton = document.querySelector('.modal__close')

    openButtons.forEach((button) => {
        button.addEventListener('click', openModal)
    })

    closeButton.onclick = closeModal

    modal.onclick = (event) => {
        if (event.target === modal) closeModal()
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeModal()
    })
}

const showError = (field, message) => {
    const group = field.closest('.form__group')
    group.classList.add('form__group--invalid')
    group.classList.remove('form__group--valid')
    group.querySelector('.form__error').textContent = message
}

const showValid = (field) => {
    const group = field.closest('.form__group')
    group.classList.remove('form__group--invalid')
    group.classList.add('form__group--valid')
    group.querySelector('.form__error').textContent = ''
}

const resetField = (field) => {
    const group = field.closest('.form__group')
    group.classList.remove('form__group--invalid', 'form__group--valid')
    group.querySelector('.form__error').textContent = ''
}

const validateSelect = (select, message) => {
    if (select.value === '') {
        showError(select, message)
        return false
    }
    showValid(select)
    return true
}

const validatePhone = (input) => {
    const value = input.value.trim()
    const digits = value.replace(/\D/g, '')
    if (value === '') {
        showError(input, 'Введите номер телефона')
        return false
    }
    if (!/^[+\d\s()-]+$/.test(value)) {
        showError(input, 'Номер может содержать только цифры, +, пробелы и дефисы')
        return false
    }
    if (digits.length !== 12 || !digits.startsWith('996')) {
        showError(input, 'Введите номер в формате +996 555 00-00-00')
        return false
    }
    showValid(input)
    return true
}

const validateAgree = (checkbox) => {
    if (!checkbox.checked) {
        showError(checkbox, 'Необходимо ваше согласие')
        return false
    }
    showValid(checkbox)
    return true
}

const initForm = () => {
    const form = document.getElementById('modal-form')
    const apartment = document.getElementById('modal-apartment')
    const deposit = document.getElementById('modal-deposit')
    const phone = document.getElementById('modal-phone')
    const agree = document.getElementById('modal-agree')
    const success = form.querySelector('.form__success')

    const checks = [
        () => validateSelect(apartment, 'Выберите квартиру'),
        () => validateSelect(deposit, 'Выберите первоначальный взнос'),
        () => validatePhone(phone),
        () => validateAgree(agree)
    ]

    apartment.onchange = checks[0]
    deposit.onchange = checks[1]
    phone.oninput = () => {
        if (phone.closest('.form__group').classList.contains('form__group--invalid')) checks[2]()
    }
    phone.onblur = () => {
        if (phone.value.trim() !== '') checks[2]()
    }
    agree.onchange = checks[3]

    form.onsubmit = (event) => {
        event.preventDefault()
        success.hidden = true

        const results = checks.map((check) => check())
        const firstInvalid = form.querySelector('.form__group--invalid select, .form__group--invalid input')

        if (results.includes(false)) {
            firstInvalid.focus()
            return
        }

        form.reset()
        form.querySelectorAll('.form__group').forEach((group) => {
            resetField(group.querySelector('select, input'))
        })
        success.hidden = false
    }
}

generateHeader()
initBurger()
generateFooter()
generateModal()
initModal()
initForm()
