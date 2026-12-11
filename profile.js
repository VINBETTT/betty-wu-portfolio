const menu = document.querySelector('.toggle')
const navigation = document.querySelector('nav')
const links = Array.from(navigation.querySelectorAll('a'))
const sections = links.map(link => document.querySelector(link.hash))
const mobile = matchMedia('(max-width: 50rem)')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  navigation.hidden = mobile.matches && !open
}

function updateMenu() {
  menu.hidden = !mobile.matches
  setMenu(false)
}

menu.addEventListener('click', () => {
  const opening = navigation.hidden
  setMenu(opening)
  if (opening) links[0].focus({ preventScroll: true })
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})
mobile.addEventListener('change', updateMenu)
updateMenu()

let active = 0
function updateSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
  const next = bottom ? links.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= Math.max(110, window.innerHeight * 0.27))
  if (next === active || next < 0) return
  links[active].removeAttribute('aria-current')
  links[next].setAttribute('aria-current', 'location')
  active = next
}

window.addEventListener('scroll', updateSection, { passive: true })
window.addEventListener('resize', updateSection)
window.addEventListener('pageshow', updateSection)
document.querySelectorAll('details').forEach(topic => topic.addEventListener('toggle', updateSection))
