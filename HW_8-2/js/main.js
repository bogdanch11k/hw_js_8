const burger = document.getElementById('burger-icon');
const menu = document.querySelector('.menu');

burger.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('active');
});

document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && e.target !== burger) {
    menu.classList.remove('active');
  }
});
