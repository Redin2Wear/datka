const tabsNav = document.querySelector('.tabs__nav')
const tabButtons = document.querySelectorAll('.tabs__btn')
const tabPanels = document.querySelectorAll('.tabs__panel')

const moveIndicator = (button) => {
    tabsNav.style.setProperty('--tab-x', `${button.offsetLeft}px`)
    tabsNav.style.setProperty('--tab-width', `${button.offsetWidth}px`)
}

const hide = () => {
    tabButtons.forEach((button) => {
        button.classList.remove('tabs__btn--active')
        button.setAttribute('aria-selected', 'false')
    })
    tabPanels.forEach((panel) => {
        panel.classList.remove('tabs__panel--active')
    })
}


const show = (i) => {
    tabButtons[i].classList.add('tabs__btn--active')
    tabButtons[i].setAttribute('aria-selected', 'true')
    tabPanels[i].classList.add('tabs__panel--active')
    moveIndicator(tabButtons[i])
}


hide()
show(0)


tabButtons.forEach((button, index) => {
    button.onclick = () => {
        hide()
        show(index)
    }
})

window.onresize = () => {
    moveIndicator(document.querySelector('.tabs__btn--active'))
}