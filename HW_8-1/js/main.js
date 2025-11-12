document.querySelectorAll('.block').forEach(block => {
  const btn = document.createElement('button');
  btn.textContent = '×';
  btn.addEventListener('click', () => block.remove());
  block.appendChild(btn);
});
