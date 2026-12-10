const header = document.querySelector('header')

const isMainPage = window.location.pathname.includes('index')

const generateHeader = () => {
    header.innerHTML = `<div class="container header__inner">
            <a href="${isMainPage ? 'index.html':'../index.html'}" class="logo">
                <span class="logo__mark">Д</span>
                <span class="logo__text">ЖК «Датка»</span>
            </a>
            <nav class="nav" aria-label="Главное меню">
                <a href="${isMainPage ? 'index.html#about':'../index.html#about'}">О комплексе</a>
                <a href="${isMainPage ? 'pages/apartments.html':'../pages/apartments.html'}">Квартиры</a>
                <a href="${isMainPage ? 'index.html#layouts':'../index.html#layouts'}">Планировки</a>
                <a href="${isMainPage ? 'index.html#advantages':'../index.html#advantages'}">Преимущества</a>
                <a href="${isMainPage ? 'index.html#contacts':'../index.html#contacts'}">Контакты</a>
            </nav>
            <a href="${isMainPage ? 'index.html#request':'../index.html#request'}" class="btn btn--small">Оставить заявку</a>
        </div>`
}
generateHeader();
