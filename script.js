const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');

const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

document.getElementById('year').textContent = new Date().getFullYear();

const box = document.querySelector('.lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.gallery button').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  boxImg.src = img.src; boxImg.alt = img.alt; box.hidden = false;
}));
box.addEventListener('click', () => box.hidden = true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });
