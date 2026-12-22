document.documentElement.classList.add('js');
const menu = document.getElementById('menu');
const links = document.getElementById('links');
const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));
document.getElementById('year').textContent = new Date().getFullYear();
