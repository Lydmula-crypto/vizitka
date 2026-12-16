const header = document.querySelector('.header');
const menu = header.querySelector('.menu');
const navigation = header.querySelector('nav');
const smallScreen = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menu.hidden = false;
header.classList.add('enhanced');

menu.addEventListener('click', () => {
  const opening = !header.classList.contains('is-open');
  setMenu(opening);
  if (opening) navigation.querySelector('a').focus({preventScroll: true});
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('is-open')) {
    setMenu(false);
    menu.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
smallScreen.addEventListener('change', () => setMenu(false));
